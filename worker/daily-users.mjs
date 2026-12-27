// Anonymous daily user count (Captions Gen 1.1.22+).
//   GET /api/update/version   header x-captions-check: daily, no body, no query
// Returns the site's update/version.json unchanged and, only when that file was
// served, adds 1 to today's UTC total in D1 (daily_users). Nothing about the
// caller is stored: no IP address, user agent, cookie or ID. The engine sends
// the header at most once per UTC day per computer, so the total reads as
// "computers on 1.1.22+ that opened the panel that day".
// Updating never depends on this route: on any non-200 the engine falls back to
// https://captionsgen.com/update/version.json itself.
//
// D1 write budget: 1 row written per counted check (WITHOUT ROWID upsert on an
// unindexed counter; the measurement_meta INSERT OR IGNORE writes 0 rows after
// the first day). 100 computers/day = 100 rows/day; 1,000 = 1,000 rows/day.
// No KV is used.
export const VERSION_URL = 'https://captionsgen.com/update/version.json';
const DAY = 86400000;
const MAX_VERSION_BYTES = 64000;
const UPSERT = `INSERT INTO daily_users(date,checks,expires_at) VALUES(?,1,?)
  ON CONFLICT(date) DO UPDATE SET checks=checks+1`;
const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
});

// Same retention as measurement_daily: 400 days after the day, in unix seconds.
export const dailyExpiry = date => Math.floor((Date.parse(date + 'T00:00:00Z') + 400 * DAY) / 1000);

function hasBody(request) {
  const length = request.headers.get('content-length');
  return request.body !== null || (length !== null && length !== '0') || request.headers.has('transfer-encoding');
}

async function upstreamVersion(fetchImpl) {
  const response = await fetchImpl(VERSION_URL, {
    headers: { accept: 'application/json' },
    // A short edge cache keeps a burst of daily checks off GitHub Pages while a
    // new release still reaches engines within a couple of minutes.
    cf: { cacheTtl: 120, cacheEverything: true },
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error('upstream ' + response.status);
  const text = await response.text();
  if (text.length > MAX_VERSION_BYTES) throw new Error('upstream too large');
  const data = JSON.parse(text);
  if (!data || typeof data !== 'object' || Array.isArray(data) || typeof data.version !== 'string') throw new Error('upstream invalid');
  return text;
}

export async function countDailyUser(env, now = new Date()) {
  const date = now.toISOString().slice(0, 10);
  const db = env.METRICS;
  await db.batch([
    db.prepare(UPSERT).bind(date, dailyExpiry(date)),
    db.prepare('INSERT OR IGNORE INTO measurement_meta(name,started_at) VALUES(?,?)').bind('dailyUsersSince', now.toISOString()),
  ]);
}

export async function updateVersion(request, env, url, now = new Date(), fetchImpl = fetch) {
  if (url.pathname !== '/api/update/version') return null;
  if (request.method !== 'GET') return json({ ok: false, error: 'method not allowed' }, 405);
  const check = request.headers.get('x-captions-check');
  if (url.search || hasBody(request) || (check !== null && check !== 'daily')) return json({ ok: false, error: 'invalid request' }, 400);
  let text;
  try { text = await upstreamVersion(fetchImpl); }
  catch { return json({ ok: false, error: 'version unavailable' }, 502); }
  // Counted only when the file was served, so a broken feed cannot inflate it.
  if (check === 'daily' && env.METRICS) {
    try { await countDailyUser(env, now); } catch { /* A counter outage never blocks the update check. */ }
  }
  return new Response(text, { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
}

// Admin summary block: today (partial), yesterday and the average of the last
// 7 completed UTC days that fall inside the recording period.
export async function dailyUsersSummary(db, now = new Date()) {
  const seconds = Math.floor(now.getTime() / 1000);
  await db.prepare('DELETE FROM daily_users WHERE expires_at <= ?').bind(seconds).run();
  const [rows, meta] = await db.batch([
    db.prepare('SELECT date,checks FROM daily_users WHERE expires_at > ? ORDER BY date').bind(seconds),
    db.prepare("SELECT started_at FROM measurement_meta WHERE name='dailyUsersSince'"),
  ]);
  const since = meta.results[0]?.started_at || null;
  const daily = rows.results.map(row => ({ date: row.date, users: row.checks }));
  const byDate = new Map(daily.map(row => [row.date, row.users]));
  const today = now.toISOString().slice(0, 10);
  const midnight = Date.parse(today + 'T00:00:00Z');
  const iso = offset => new Date(midnight + offset * DAY).toISOString().slice(0, 10);
  // The deployment's first day is partial, so complete days start the day after.
  const sinceMs = since ? Date.parse(since) : NaN;
  const completeSince = Number.isFinite(sinceMs) ? new Date(Math.ceil(sinceMs / DAY) * DAY).toISOString().slice(0, 10) : null;
  const known = day => completeSince !== null && day >= completeSince;
  const yesterday = iso(-1);
  const week = Array.from({ length: 7 }, (_, index) => iso(-1 - index)).filter(known);
  const average7 = week.length ? Math.round(week.reduce((sum, day) => sum + (byDate.get(day) || 0), 0) / week.length * 10) / 10 : null;
  return {
    since,
    today: since ? byDate.get(today) || 0 : null,
    // Yesterday is shown even when it was the partial first day, marked as such.
    yesterday: since && yesterday >= since.slice(0, 10) ? byDate.get(yesterday) || 0 : null,
    yesterdayPartial: !!since && yesterday >= since.slice(0, 10) && !known(yesterday),
    average7, average7Days: week.length,
    daily,
  };
}
