// Opt-in feature stats: POST /api/features, revocation, admin totals, dashboard.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { features, featureSummary, dayAccepted, MIN_INSTALLS } from './features.mjs';
import { cleanSummary, ALLOWED, PRO_ALLOWED, MAX_COUNT, MAX_PAIRS } from './feature-stats.mjs';
import { usageRevocationHash } from './measurements.mjs';
import { featuresMarkup, usersHeroMarkup } from './feature-dashboard.mjs';
import { fakeEnv, allStoredText } from './d1-fake.mjs';
import worker from './report-worker.js';

const NOW = new Date('2026-12-27T15:00:00Z');
const ID = '123e4567-e89b-42d3-a456-426614174000';
const admin = { authorization: 'Bearer admin' };
const uuid = n => '00000000-0000-4000-8000-' + String(n).padStart(12, '0');
const summary = (extra = {}) => ({ day: '2026-12-27', host: 'premiere', counts: [['action', 'generate', 3], ['setting:preset', 'Karaoke', 2], ['changed', 'stroke', 1]], ...extra });

function setup() {
  const fake = fakeEnv();
  const optIn = id => fake.kv.set('u:' + id, '{}');
  const post = (body, now = NOW) => {
    const request = new Request('https://api.captionsgen.com/api/features', { method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body) });
    return features(request, fake.env, new URL(request.url), now);
  };
  const rows = table => fake.sqlite.prepare(`SELECT * FROM ${table}`).all();
  return { ...fake, optIn, post, rows };
}

test('the Worker allow-list is the V1 engine list plus the Pro values', async t => {
  // Kris's engine checkout sits next to this repository; elsewhere this is skipped.
  const engine = new URL('../../Captions Easy/out/v1-1.1.22-2026-12-26/source/src/feature-stats.mjs', import.meta.url);
  try { readFileSync(engine); } catch { t.skip('engine source not on this machine'); return; }
  const v1 = await import(engine);
  assert.deepEqual(ALLOWED, { ...v1.ALLOWED, ...PRO_ALLOWED, action: [...v1.ALLOWED.action, ...PRO_ALLOWED.action] });
  assert.deepEqual([MAX_COUNT, MAX_PAIRS], [v1.MAX_COUNT, v1.MAX_PAIRS]);
});

test('version 2.0 Pro values are stored; words, names and unknown values are dropped', async () => {
  const { post, optIn, rows, sqlite } = setup();
  optIn(ID);
  const pro = Object.entries(PRO_ALLOWED).flatMap(([key, values]) => values.map(value => [key, value, 1]));
  const bad = [['action', 'emoji_edit: party', 1], ['setting:translate_to', 'xx', 1], ['setting:profile', 'Client Acme', 1], ['setting:pro_status', 'KEY-1234', 1]];
  assert.equal((await post({ id: ID, test: false, summary: summary({ counts: [...pro, ...bad] }) })).status, 200);
  const sorted = list => list.map(pair => pair.join('=')).sort();
  assert.deepEqual(sorted(rows('feature_counts').map(row => [row.key, row.value])), sorted(pro.map(([key, value]) => [key, value])));
  for (const secret of ['party', 'Client Acme', 'KEY-1234']) assert.equal(allStoredText(sqlite).includes(secret), false, secret);
});

test('an opted-in summary is stored by hashed id with day, host, uses and test flag', async () => {
  const { post, optIn, rows, sqlite } = setup();
  optIn(ID);
  const response = await post({ id: ID, test: false, summary: summary() });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, duplicate: false });
  const hash = await usageRevocationHash(ID);
  const counts = rows('feature_counts');
  assert.equal(counts.length, 3);
  assert.ok(counts.every(row => row.subject_hash === hash && row.date === '2026-12-27' && row.host === 'premiere' && row.test === 0));
  assert.equal(counts.find(row => row.key === 'action').uses, 3);
  assert.equal(counts[0].expires_at, Math.floor(Date.parse('2026-12-27T00:00:00Z') / 1000) + 400 * 86400, 'same retention as opt-in sessions');
  assert.equal(rows('feature_reports').length, 1);
  assert.equal(allStoredText(sqlite).includes(ID), false, 'the raw usage ID is never stored');
});

test('the allow-list drops unknown keys and values, caps counts; own presets, fonts and free text are never stored', async () => {
  const { post, optIn, sqlite, rows } = setup();
  optIn(ID);
  const counts = [
    ['setting:preset', 'My Secret Client Preset', 4], ['setting:font', 'ComicSansCustom', 2], ['note', 'call mum at 5', 1],
    ['action', 'generate<script>', 1], ['action', 'generate', 9999], ['action', 'generate', 10], ['setting:font', 'other', 1],
    ['setting:preset', 'own', 2], ['edit', 'split', -3], ['edit', 'merge', 'lots'], ['edit', 'text', 2.9], ['fail', 'transcribe'],
    'free text', { key: 'action' }, ['setting:model', 'turbo', 1, 'extra'],
  ];
  const response = await post({ id: ID, test: false, summary: { ...summary({ counts }), title: 'Interview with Jane Doe.mp4' } });
  assert.equal(response.status, 200);
  const stored = rows('feature_counts').map(row => [row.key, row.value, row.uses]).sort();
  assert.deepEqual(stored, [['action', 'generate', MAX_COUNT], ['edit', 'text', 2], ['setting:font', 'other', 1], ['setting:preset', 'own', 2]]);
  const text = allStoredText(sqlite);
  for (const secret of ['My Secret Client Preset', 'ComicSansCustom', 'call mum', 'Jane Doe', '<script>']) assert.equal(text.includes(secret), false, secret);
  // Same function as the engine, re-applied: caps the number of pairs too.
  const many = Object.entries(ALLOWED).flatMap(([key, values]) => values.map(value => [key, value, 1]));
  assert.ok(many.length < MAX_PAIRS * 2);
  assert.equal(cleanSummary({ day: '2026-12-27', host: 'premiere', counts: many }).counts.length, Math.min(MAX_PAIRS, many.length));
});

test('invalid ids, bodies and empty cleaned summaries are rejected with 400 and store nothing', async () => {
  const { post, optIn, rows } = setup();
  optIn(ID);
  for (const body of [
    'not json', null, [], { id: 'nope', test: false, summary: summary() }, { id: ID, summary: summary() },
    { id: ID, test: 'yes', summary: summary() }, { id: ID, test: false }, { id: ID, test: false, summary: summary({ counts: [['x', 'y', 1]] }) },
    { id: ID, test: false, summary: summary({ host: 'davinci' }) }, { id: ID, test: false, summary: summary({ counts: [] }) },
  ]) assert.equal((await post(body)).status, 400, JSON.stringify(body));
  assert.equal((await post({ id: ID, test: false, summary: summary(), pad: 'x'.repeat(9000) })).status, 413);
  assert.equal(rows('feature_counts').length, 0);
  const notOptedIn = await post({ id: uuid(9), test: false, summary: summary() });
  assert.equal(notOptedIn.status, 403, 'only ids that said yes to usage stats');
  assert.equal((await worker.fetch(new Request('https://api.captionsgen.com/api/features'), {})).status, 405);
});

test('the day must be today or one of the two UTC days before it, never in the future', async () => {
  assert.equal(dayAccepted('2026-12-27', NOW), true);
  assert.equal(dayAccepted('2026-12-25', NOW), true);
  assert.equal(dayAccepted('2026-12-24', NOW), false);
  assert.equal(dayAccepted('2026-12-28', NOW), false);
  assert.equal(dayAccepted('2026-02-30', new Date('2026-03-01T10:00:00Z')), false);
  const { post, optIn, rows } = setup();
  optIn(ID);
  assert.equal((await post({ id: ID, test: false, summary: summary({ day: '2026-12-28' }) })).status, 400);
  assert.equal((await post({ id: ID, test: false, summary: summary({ day: '2026-12-24' }) })).status, 400);
  assert.equal((await post({ id: ID, test: false, summary: summary({ day: '2026-12-25' }) })).status, 200);
  assert.equal(rows('feature_reports')[0].date, '2026-12-25');
});

test('a second summary for the same id and day is ignored, even in parallel', async () => {
  const { post, optIn, rows } = setup();
  optIn(ID);
  assert.equal((await (await post({ id: ID, test: false, summary: summary() })).json()).duplicate, false);
  const again = await post({ id: ID, test: false, summary: summary({ counts: [['action', 'generate', 50], ['edit', 'split', 1]] }) });
  assert.equal(again.status, 200);
  assert.equal((await again.json()).duplicate, true);
  assert.equal(rows('feature_counts').length, 3);
  assert.equal(rows('feature_counts').find(row => row.key === 'action').uses, 3, 'not stored twice');
  const other = uuid(2);
  optIn(other);
  const results = await Promise.all(Array.from({ length: 5 }, () => post({ id: other, test: false, summary: summary() })));
  assert.equal(results.filter(response => response.status === 200).length, 5);
  assert.equal(rows('feature_reports').length, 2);
  assert.equal(rows('feature_counts').length, 6);
  assert.equal((await post({ id: ID, test: false, summary: summary({ day: '2026-12-26' }) })).status, 200, 'the next day is a new summary');
});

test('a revoked id gets 403 and stores nothing; DELETE /api/usage/<id> removes its feature rows', async () => {
  const { post, optIn, rows, env, kv } = setup();
  optIn(ID);
  const other = uuid(3);
  optIn(other);
  await post({ id: ID, test: false, summary: summary() });
  await post({ id: ID, test: true, summary: summary({ day: '2026-12-26' }) });
  await post({ id: other, test: false, summary: summary() });
  const deletion = await worker.fetch(new Request('https://api.captionsgen.com/api/usage/' + ID, { method: 'DELETE' }), env);
  assert.equal(deletion.status, 200);
  const hash = await usageRevocationHash(ID);
  assert.equal(rows('feature_counts').filter(row => row.subject_hash === hash).length, 0);
  assert.equal(rows('feature_reports').filter(row => row.subject_hash === hash).length, 0);
  assert.equal(rows('feature_reports').length, 1, 'other installs are untouched');
  kv.set('u:' + ID, '{}'); // a stale KV opt-in record must not matter
  const late = await post({ id: ID, test: false, summary: summary({ day: '2026-12-25' }) });
  assert.equal(late.status, 403);
  assert.equal(rows('feature_counts').filter(row => row.subject_hash === hash).length, 0);
});

test('a revocation that commits while a summary is in flight leaves no rows', async () => {
  const { post, optIn, rows, env } = setup();
  optIn(ID);
  const batch = env.METRICS.batch.bind(env.METRICS);
  let revokeFirst = true;
  env.METRICS.batch = async statements => {
    if (revokeFirst) {
      revokeFirst = false;
      await worker.fetch(new Request('https://api.captionsgen.com/api/usage/' + ID, { method: 'DELETE' }), { ...env, METRICS: { ...env.METRICS, batch } });
    }
    return batch(statements);
  };
  const response = await post({ id: ID, test: false, summary: summary() });
  assert.equal(response.status, 403);
  assert.equal(rows('feature_counts').length, 0);
  assert.equal(rows('feature_reports').length, 0);
});

test('totals count distinct installs over 7 and 30 days, exclude test rows and withhold shares below 20 installs', async () => {
  const { post, optIn, env } = setup();
  // 25 installs report within 30 days; 12 of them in the last 7 days.
  for (let i = 1; i <= 25; i++) {
    optIn(uuid(i));
    const day = i <= 12 ? '2026-12-26' : '2026-12-10';
    const counts = [['action', 'generate', 2]];
    if (i <= 5) counts.push(['changed', 'stroke', 1]);
    await post({ id: uuid(i), test: false, summary: summary({ day, counts }) }, new Date(day + 'T12:00:00Z'));
  }
  // Dev builds: many uses of srt_export, none of it in the real totals.
  for (let i = 100; i < 103; i++) {
    optIn(uuid(i));
    await post({ id: uuid(i), test: true, summary: summary({ counts: [['action', 'srt_export', 40], ['action', 'generate', 1]] }) });
  }
  const data = await featureSummary(env.METRICS, NOW);
  assert.equal(data.minInstalls, MIN_INSTALLS);
  assert.equal(data.windows[7].installs, 12);
  assert.equal(data.windows[30].installs, 25);
  const action = data.groups.find(group => group.key === 'action').values;
  const generate = action.find(item => item.value === 'generate');
  assert.deepEqual([generate.installs7, generate.installs30, generate.uses30], [12, 25, 50]);
  assert.equal(generate.share7, null, '12 reporting installs is not enough data');
  assert.equal(generate.share30, 100);
  assert.equal(action.find(item => item.value === 'srt_export').installs30, 0, 'test rows excluded');
  assert.equal(action[0].installs30, 0, 'least used first');
  assert.equal(action[action.length - 1].value, 'generate');
  const changed = data.groups.find(group => group.key === 'changed').values.find(item => item.value === 'stroke');
  assert.equal(changed.share30, 20, 'share of installs that changed that default');
  assert.equal(data.test.windows[30].installs, 3);
  assert.equal(data.test.groups.find(group => group.key === 'action').values.find(item => item.value === 'srt_export').uses30, 120);
  // Every allowed value is listed, used or not, so unused features stand out.
  assert.equal(data.groups.reduce((n, group) => n + group.values.length, 0), Object.values(ALLOWED).flat().length);
  const old = await featureSummary(env.METRICS, new Date('2027-02-01T12:00:00Z'));
  assert.equal(old.windows[30].installs, 0, 'windows move with the date');
});

test('dashboard JSON carries dailyUsers and features; the page labels opt-in figures and withholds thin shares', async () => {
  const { post, optIn, env } = setup();
  for (let i = 1; i <= 3; i++) { optIn(uuid(i)); await post({ id: uuid(i), test: false, summary: summary() }); }
  const data = await (await worker.fetch(new Request('https://api.captionsgen.com/api/measurements', { headers: admin }), env)).json();
  assert.ok(Object.hasOwn(data, 'dailyUsers'));
  assert.equal(data.features.windows[7].installs, 3);
  assert.equal(JSON.stringify(data).includes(ID), false);
  const html = featuresMarkup(data.features);
  assert.match(html, /not enough data/);
  assert.doesNotMatch(html, /\d%<\/b>/);
  assert.match(html, /not enough data<\/span> <small>3 of 3<\/small>/, 'the number of people behind each figure');
  assert.match(html, /Changed it · 30 d/);
  const page = await (await worker.fetch(new Request('https://api.captionsgen.com/funnel'), {})).text();
  assert.match(page, /Times opened \(opt-in only\)/);
  assert.match(page, /People who opted in/);
  assert.match(page, /Test data \(dev builds\)/);
  assert.match(page, /<option value="dailyUsers" selected>Daily users<\/option>/);
  const hero = usersHeroMarkup({ asOf: NOW.toISOString(), coverage: { sessionsSince: '2026-11-01T00:00:00Z' }, daily: [], monthly: [{ month: '2026-12', activeDevices: 7 }],
    dailyUsers: { since: '2026-12-20T10:00:00Z', today: 31, yesterday: 40, yesterdayPartial: false, average7: 38.4, average7Days: 6, daily: [] } });
  assert.match(hero, /Users today<\/p><strong class="users-value">31</);
  assert.match(hero, /People who opted in<\/p><strong class="users-value users-value-small">7</);
  assert.match(hero, /38\.4 \(6 d\)/);
  assert.match(hero, /Computers on Captions Gen 1\.1\.22 or newer that opened the panel that day\. Starts low and grows as people update\. No ID is stored\./);
  const enough = featuresMarkup({ ...data.features, minInstalls: 2, windows: { 7: { installs: 3 }, 30: { installs: 3 } },
    groups: [{ key: 'action', values: [{ value: 'generate', installs7: 3, installs30: 3, uses7: 9, uses30: 9, share7: 100, share30: 100 }] }] });
  assert.match(enough, /100%<\/b><small>3 of 3/);
});
