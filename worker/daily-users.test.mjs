// Anonymous daily user count: GET /api/update/version (x-captions-check: daily).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { updateVersion, VERSION_URL, dailyUsersSummary } from './daily-users.mjs';
import { fakeEnv, allStoredText } from './d1-fake.mjs';
import worker from './report-worker.js';

const NOW = new Date('2026-12-27T15:00:00Z');
const FEED = '{\n  "version": "1.1.22",\n  "url": "https://captionsgen.com/update/CaptionsGen-Update-1.1.22.exe",\n  "sha256": "abc"\n}\n';
const IP = '203.0.113.77', UA = 'CaptionsGen-Engine/1.1.22 (Windows NT 10.0)';

function setup({ upstream = FEED, status = 200, fail = false } = {}) {
  const fake = fakeEnv();
  const fetched = [];
  const fetchImpl = async (url, options) => {
    fetched.push({ url, options });
    if (fail) throw new Error('network down');
    return new Response(upstream, { status, headers: { 'content-type': 'application/json' } });
  };
  const call = (path = '/api/update/version', { method = 'GET', headers = { 'x-captions-check': 'daily' }, body, now = NOW } = {}) => {
    const request = new Request('https://api.captionsgen.com' + path, { method, headers: { 'cf-connecting-ip': IP, 'user-agent': UA, ...headers }, body });
    return updateVersion(request, fake.env, new URL(request.url), now, fetchImpl);
  };
  const count = (date = '2026-12-27') => fake.sqlite.prepare('SELECT checks FROM daily_users WHERE date=?').get(date)?.checks ?? 0;
  return { ...fake, call, count, fetched };
}

test('a daily check returns the exact upstream text and counts once for today', async () => {
  const { call, count, fetched } = setup();
  const response = await call();
  assert.equal(response.status, 200);
  assert.equal(await response.text(), FEED, 'byte-for-byte the upstream file');
  assert.equal(response.headers.get('content-type'), 'application/json');
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.equal(count(), 1);
  assert.equal(fetched[0].url, VERSION_URL);
  assert.ok(fetched[0].options.cf.cacheTtl >= 60 && fetched[0].options.cf.cacheTtl <= 300, 'short edge cache');
  assert.ok(fetched[0].options.signal instanceof AbortSignal, '5 s timeout signal');
  await call();
  assert.equal(count(), 2, 'one per request with the header');
  await call(undefined, { now: new Date('2026-12-28T00:00:01Z') });
  assert.equal(count('2026-12-28'), 1, 'a new UTC day starts a new total');
  assert.equal(count(), 2);
});

test('no header, a query, a body, POST or a wrong header value is never counted', async () => {
  const { call, count } = setup();
  const plain = await call(undefined, { headers: {} });
  assert.equal(plain.status, 200, 'without the header the file is still served');
  assert.equal(await plain.text(), FEED);
  assert.equal((await call('/api/update/version?x=1')).status, 400);
  assert.equal((await call('/api/update/version?')).status, 200, 'an empty query string is no query');
  assert.equal(count(), 1);
  assert.equal((await call(undefined, { headers: { 'x-captions-check': 'daily', 'content-length': '5' } })).status, 400);
  assert.equal((await call(undefined, { method: 'POST', body: '{}' })).status, 405);
  assert.equal((await call(undefined, { method: 'HEAD' })).status, 405);
  assert.equal((await call(undefined, { headers: { 'x-captions-check': 'hourly' } })).status, 400);
  assert.equal(count(), 1, 'only the one valid daily check counted');
});

test('an upstream failure returns 502 and is not counted', async () => {
  for (const options of [{ fail: true }, { status: 404 }, { upstream: 'not json' }, { upstream: '["1.1.22"]' }, { upstream: '{"version":122}' }, { upstream: 'null' }]) {
    const { call, count } = setup(options);
    const response = await call();
    assert.equal(response.status, 502, JSON.stringify(options));
    assert.equal(count(), 0);
  }
});

test('a counter outage still serves the update file', async () => {
  const { call, env } = setup();
  env.METRICS = { prepare: () => ({ bind() { return this; } }), batch: async () => { throw new Error('D1 down'); } };
  const response = await call();
  assert.equal(response.status, 200);
  assert.equal(await response.text(), FEED);
  env.METRICS = undefined;
  assert.equal((await call()).status, 200);
});

test('parallel checks use one atomic upsert and lose no counts', async () => {
  const { call, count, queries } = setup();
  const responses = await Promise.all(Array.from({ length: 60 }, () => call()));
  assert.ok(responses.every(response => response.status === 200));
  assert.equal(count(), 60);
  const writes = queries.filter(query => /daily_users/.test(query.sql));
  assert.ok(writes.every(query => /ON CONFLICT\(date\) DO UPDATE SET checks=checks\+1/.test(query.sql)), 'no read-modify-write');
  assert.equal(writes.some(query => /^\s*SELECT/i.test(query.sql)), false);
});

test('no IP address, user agent or ID is stored', async () => {
  const { call, sqlite } = setup();
  await call(undefined, { headers: { 'x-captions-check': 'daily', 'x-captions-id': '123e4567-e89b-42d3-a456-426614174000' } });
  const stored = allStoredText(sqlite);
  for (const secret of [IP, UA, 'Windows', '123e4567']) assert.equal(stored.includes(secret), false, secret);
  assert.deepEqual(Object.keys(sqlite.prepare('SELECT * FROM daily_users').get()), ['date', 'checks', 'expires_at']);
});

test('daily totals keep the download-total retention and feed the admin summary', async () => {
  const { call, env, sqlite } = setup();
  await call(undefined, { now: new Date('2026-12-25T08:00:00Z') });
  for (let i = 0; i < 3; i++) await call(undefined, { now: new Date('2026-12-26T08:00:00Z') });
  for (let i = 0; i < 2; i++) await call();
  const row = sqlite.prepare("SELECT expires_at FROM daily_users WHERE date='2026-12-26'").get();
  assert.equal(row.expires_at, Math.floor(Date.parse('2026-12-26T00:00:00Z') / 1000) + 400 * 86400, 'same as measurement_daily');
  const summary = await dailyUsersSummary(env.METRICS, NOW);
  assert.equal(summary.today, 2);
  assert.equal(summary.yesterday, 3);
  assert.equal(summary.average7, 3, 'the partial first day (25 Dec) is left out of the average');
  assert.equal(summary.average7Days, 1);
  const response = await worker.fetch(new Request('https://api.captionsgen.com/api/measurements', { headers: { authorization: 'Bearer admin' } }), env);
  const data = await response.json();
  assert.equal(data.dailyUsers.daily.length, 3);
  assert.ok(data.coverage.dailyUsersSince);
  assert.equal(data.daily.find(day => day.date === '2026-12-26').dailyUsers, 3);
  assert.equal((await worker.fetch(new Request('https://api.captionsgen.com/api/measurements'), env)).status, 401, 'admin token still required');
  const expired = await dailyUsersSummary(env.METRICS, new Date(Date.parse('2026-12-27T00:00:00Z') + 401 * 86400000));
  assert.equal(expired.daily.length, 0);
});

test('the Worker routes the update check and the summary survives missing 1.1.22 tables', async () => {
  const { env, sqlite } = setup();
  const original = globalThis.fetch;
  globalThis.fetch = async url => { assert.equal(url, VERSION_URL); return new Response(FEED); };
  try {
    const response = await worker.fetch(new Request('https://api.captionsgen.com/api/update/version', { headers: { 'x-captions-check': 'daily' } }), env);
    assert.equal(await response.text(), FEED);
  } finally { globalThis.fetch = original; }
  sqlite.exec('DROP TABLE daily_users; DROP TABLE feature_counts; DROP TABLE feature_reports;');
  const summary = await worker.fetch(new Request('https://api.captionsgen.com/api/measurements', { headers: { authorization: 'Bearer admin' } }), env);
  assert.equal(summary.status, 200, 'existing measurements load before the new migrations are applied');
  const data = await summary.json();
  assert.equal(data.dailyUsers, null);
  assert.equal(data.features, null);
});
