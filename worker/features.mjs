// Opt-in feature stats (Captions Gen 1.1.22+).
//   POST /api/features  {id, test, summary:{day, host, counts:[[key,value,n],...]}}
// Sent only by installs that said yes to usage stats, at most once per UTC day.
// Every summary is re-checked with cleanSummary (the same allow-list the engine
// uses), so own preset names, font names, file names and any free text are
// dropped before storage. Rows are keyed by usageRevocationHash(id), never the
// raw ID, and expire 400 days after their day like opt-in sessions. Turning
// stats off (DELETE /api/usage/<id>, measurements.mjs) deletes them.
//
// D1 write budget per accepted summary with P allowed pairs (D1 counts every
// index entry as a written row; both tables are WITHOUT ROWID with one index):
//   feature_reports 1 row + 1 index = 2, feature_counts P rows + P index = 2P
//   => 2 + 2P rows. Typical P ~= 40 -> 82 rows; the allow-list has 152 values,
//   so a summary can never exceed 2 + 2*152 = 306 rows (MAX_PAIRS caps at 200).
//   A duplicate day writes 0 rows (every insert is gated and ignored).
//   100 opted-in installs/day: ~8,200 rows/day typical, 30,600 at most; after
//   400 days pruning deletes about as many rows as are added, so at most ~2x
//   (16,400 typical, 61,200 worst). Free plan: 100,000 rows written/day.
//   KV: 1 read (consent check), 0 writes.
import { cleanSummary, ALLOWED } from './feature-stats.mjs';
import { usageRevocationHash } from './measurements.mjs';

const DAY = 86400000;
const MAX_BODY = 8192;
const RETENTION_DAYS = 400;
export const MIN_INSTALLS = 20;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
// D1 allows 100 bound parameters per statement: 9 fixed + 3 per pair.
const CHUNK = 25;
const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
});

const isoDay = ms => new Date(ms).toISOString().slice(0, 10);
const realDay = day => Number.isFinite(Date.parse(day + 'T00:00:00Z')) && isoDay(Date.parse(day + 'T00:00:00Z')) === day;

// Today and the two UTC days before it; never a future day.
export function dayAccepted(day, now = new Date()) {
  if (typeof day !== 'string' || !realDay(day)) return false;
  const today = now.toISOString().slice(0, 10);
  return day <= today && day >= isoDay(Date.parse(today + 'T00:00:00Z') - 2 * DAY);
}

export async function pruneFeatures(db, now = new Date()) {
  const cutoff = isoDay(Date.parse(now.toISOString().slice(0, 10) + 'T00:00:00Z') - RETENTION_DAYS * DAY);
  await db.batch([
    db.prepare('DELETE FROM feature_counts WHERE date < ?').bind(cutoff),
    db.prepare('DELETE FROM feature_reports WHERE date < ?').bind(cutoff),
  ]);
}

async function submit(request, env, now) {
  const text = await request.text();
  if (text.length > MAX_BODY) return json({ ok: false, error: 'too large' }, 413);
  let body;
  try { body = JSON.parse(text); } catch { return json({ ok: false, error: 'invalid' }, 400); }
  if (!body || typeof body !== 'object' || typeof body.id !== 'string' || !UUID.test(body.id) || typeof body.test !== 'boolean')
    return json({ ok: false, error: 'invalid' }, 400);
  const summary = cleanSummary(body.summary);
  if (!summary) return json({ ok: false, error: 'invalid summary' }, 400);
  if (!dayAccepted(summary.day, now)) return json({ ok: false, error: 'day out of range' }, 400);
  try {
    const id = body.id.toLowerCase();
    if (!await env.REPORTS.get('u:' + id)) return json({ ok: false, error: 'usage consent required' }, 403);
    if (!env.METRICS) return json({ ok: false, error: 'feature stats unavailable' }, 503);
    const db = env.METRICS, hash = await usageRevocationHash(id), seconds = Math.floor(now.getTime() / 1000);
    const test = body.test ? 1 : 0, expires = Math.floor(Date.parse(summary.day + 'T00:00:00Z') / 1000) + RETENTION_DAYS * 86400;
    // One D1 batch is one transaction. Every insert is gated on "not revoked"
    // and "no summary yet for this install and day", and the report row is
    // written last, so a parallel duplicate or a DELETE that commits first
    // makes the whole summary a no-op; a DELETE that commits later removes it.
    const gate = `WHERE NOT EXISTS(SELECT 1 FROM usage_revocations WHERE subject_hash=? AND expires_at>?)
      AND NOT EXISTS(SELECT 1 FROM feature_reports WHERE subject_hash=? AND date=?)`;
    const statements = [];
    for (let start = 0; start < summary.counts.length; start += CHUNK) {
      const chunk = summary.counts.slice(start, start + CHUNK);
      statements.push(db.prepare(`INSERT OR IGNORE INTO feature_counts(subject_hash,date,host,key,value,uses,test,expires_at)
        SELECT ?,?,?,v.column1,v.column2,v.column3,?,? FROM (VALUES ${chunk.map(() => '(?,?,?)').join(',')}) AS v ${gate}`)
        .bind(hash, summary.day, summary.host, test, expires, ...chunk.flat(), hash, seconds, hash, summary.day));
    }
    statements.push(db.prepare(`INSERT OR IGNORE INTO feature_reports(subject_hash,date,host,test,expires_at)
      SELECT ?,?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM usage_revocations WHERE subject_hash=? AND expires_at>?)`)
      .bind(hash, summary.day, summary.host, test, expires, hash, seconds));
    statements.push(db.prepare('SELECT EXISTS(SELECT 1 FROM usage_revocations WHERE subject_hash=? AND expires_at>?) AS revoked').bind(hash, seconds));
    const results = await db.batch(statements);
    if (results[results.length - 1].results[0].revoked) {
      // Re-check after the write: nothing should have been stored, but remove
      // anything for this install before refusing, exactly like /api/usage.
      await db.batch([
        db.prepare('DELETE FROM feature_counts WHERE subject_hash=?').bind(hash),
        db.prepare('DELETE FROM feature_reports WHERE subject_hash=?').bind(hash),
      ]);
      return json({ ok: false, error: 'usage consent was revoked' }, 403);
    }
    try { await pruneFeatures(db, now); } catch { /* Retention is enforced again by the admin summary. */ }
    return json({ ok: true, duplicate: results[results.length - 2].meta.changes === 0 });
  } catch { return json({ ok: false, error: 'feature stats unavailable' }, 503); }
}

export async function features(request, env, url, now = new Date()) {
  if (url.pathname !== '/api/features') return null;
  if (request.method !== 'POST') return json({ ok: false, error: 'method not allowed' }, 405);
  return submit(request, env, now);
}

// Admin summary: for each allowed key/value, distinct installs and total uses
// over the last 7 and 30 UTC days (today included), against the number of
// distinct installs that sent any summary in that window. Shares are withheld
// below MIN_INSTALLS reporting installs. Test rows (dev builds) are kept apart.
export async function featureSummary(db, now = new Date()) {
  await pruneFeatures(db, now);
  const today = now.toISOString().slice(0, 10), midnight = Date.parse(today + 'T00:00:00Z');
  const from7 = isoDay(midnight - 6 * DAY), from30 = isoDay(midnight - 29 * DAY);
  const [reports, counts] = await db.batch([
    db.prepare(`SELECT test,COUNT(DISTINCT CASE WHEN date>=? THEN subject_hash END) AS installs7,COUNT(DISTINCT subject_hash) AS installs30
      FROM feature_reports WHERE date>=? AND date<=? GROUP BY test`).bind(from7, from30, today),
    db.prepare(`SELECT test,key,value,COUNT(DISTINCT CASE WHEN date>=? THEN subject_hash END) AS installs7,COUNT(DISTINCT subject_hash) AS installs30,
      SUM(CASE WHEN date>=? THEN uses ELSE 0 END) AS uses7,SUM(uses) AS uses30
      FROM feature_counts WHERE date>=? AND date<=? GROUP BY test,key,value`).bind(from7, from7, from30, today),
  ]);
  const build = (test, minInstalls) => {
    const totals = reports.results.find(row => row.test === test) || { installs7: 0, installs30: 0 };
    const found = new Map(counts.results.filter(row => row.test === test).map(row => [row.key + '\u0000' + row.value, row]));
    const share = (n, of) => of >= minInstalls && of > 0 ? Math.round(n / of * 1000) / 10 : null;
    const groups = Object.entries(ALLOWED).map(([key, values]) => ({
      key,
      values: values.map(value => {
        const row = found.get(key + '\u0000' + value) || {};
        const v = { value, installs7: row.installs7 || 0, installs30: row.installs30 || 0, uses7: row.uses7 || 0, uses30: row.uses30 || 0 };
        return { ...v, share7: share(v.installs7, totals.installs7), share30: share(v.installs30, totals.installs30) };
      // Least used first, so features nobody touches stand out at the top.
      }).sort((a, b) => a.installs30 - b.installs30 || a.uses30 - b.uses30 || a.installs7 - b.installs7 || 0),
    }));
    return {
      minInstalls,
      windows: {
        7: { from: from7, to: today, installs: totals.installs7, enough: totals.installs7 >= minInstalls },
        30: { from: from30, to: today, installs: totals.installs30, enough: totals.installs30 >= minInstalls },
      },
      groups,
    };
  };
  // Dev-build data is shown without the threshold so it can be checked working.
  return { ...build(0, MIN_INSTALLS), test: build(1, 0) };
}
