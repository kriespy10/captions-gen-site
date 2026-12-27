// Test-only D1 and KV stand-ins: every migration runs in an in-memory SQLite
// database (node:sqlite) behind a small adapter with D1's prepare/bind/run/batch
// shape; a batch is one transaction like D1's. Not imported by the Worker.
import { readFileSync, readdirSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

export function fakeEnv(extra = {}) {
  const sqlite = new DatabaseSync(':memory:');
  const dir = new URL('./migrations/', import.meta.url);
  for (const name of readdirSync(dir).filter(file => file.endsWith('.sql')).sort())
    sqlite.exec(readFileSync(new URL(name, dir), 'utf8'));
  const queries = [];
  const prepare = (sql, values = []) => ({
    bind: (...args) => prepare(sql, args),
    execute() {
      queries.push({ sql, values });
      const query = sqlite.prepare(sql);
      if (/^\s*SELECT/i.test(sql)) return { success: true, results: query.all(...values), meta: { changes: 0 } };
      const result = query.run(...values);
      return { success: true, results: [], meta: { changes: Number(result.changes) } };
    },
    async run() { return this.execute(); },
  });
  const db = { prepare, async batch(statements) {
    sqlite.exec('BEGIN');
    try { const results = statements.map(item => item.execute()); sqlite.exec('COMMIT'); return results; }
    catch (error) { sqlite.exec('ROLLBACK'); throw error; }
  } };
  const kv = new Map();
  const env = { METRICS: db, ADMIN_TOKEN: 'admin', DOWNLOAD_BROWSER_COUNTS: 'true', MEASUREMENT_CLIENT_RELEASED: 'true', REPORTS: {
    get: async key => kv.get(key) || null, delete: async key => kv.delete(key),
    put: async (key, value) => kv.set(key, value),
    list: async ({ prefix }) => ({ keys: [...kv.keys()].filter(key => key.startsWith(prefix)).map(name => ({ name })), list_complete: true }),
  }, ...extra };
  return { sqlite, kv, env, queries };
}

// Every stored text value in every table, for "nothing identifying was stored" checks.
export function allStoredText(sqlite) {
  const tables = sqlite.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map(row => row.name);
  return tables.map(name => JSON.stringify(sqlite.prepare(`SELECT * FROM "${name}"`).all())).join('\n');
}
