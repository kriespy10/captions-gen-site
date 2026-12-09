// Pro licenses against real SQL (SQLite) and simulated Paddle webhooks:
//   node --test worker/licenses.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { licenses, newKey, verifyPaddleSignature, keyHash } from "./licenses.mjs";

const migration = readFileSync(new URL("./migrations/0004_licenses.sql", import.meta.url), "utf8");
const NOW = new Date("2027-01-10T12:00:00Z");
const SECRET = "whsec-test-not-a-credential";

async function sign(raw, ts = Math.floor(NOW.getTime() / 1000), secret = SECRET) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = [...new Uint8Array(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(`${ts}:${raw}`)))]
    .map((b) => b.toString(16).padStart(2, "0")).join("");
  return `ts=${ts};h1=${sig}`;
}

function setup() {
  const sqlite = new DatabaseSync(":memory:");
  sqlite.exec(migration);
  sqlite.exec(readFileSync(new URL("./migrations/0005_machine_trials.sql", import.meta.url), "utf8"));
  const prepare = (sql, values = []) => ({
    bind: (...args) => prepare(sql, args),
    execute() {
      const q = sqlite.prepare(sql);
      if (/^\s*SELECT/i.test(sql)) return { success: true, results: q.all(...values), meta: { changes: 0 } };
      const r = q.run(...values);
      return { success: true, results: [], meta: { changes: Number(r.changes) } };
    },
    async run() { return this.execute(); },
  });
  const db = { prepare, async batch(list) {
    sqlite.exec("BEGIN");
    try { const r = list.map((s) => s.execute()); sqlite.exec("COMMIT"); return r; }
    catch (e) { sqlite.exec("ROLLBACK"); throw e; }
  } };
  const kv = new Map();
  const env = {
    METRICS: db, LICENSE_SECRET: "license-secret-test", PADDLE_WEBHOOK_SECRET: SECRET,
    PADDLE_API_KEY: "pdl_sdbx_test", RESEND_API_KEY: "resend-test", ADMIN_TOKEN: "admin",
    REPORTS: { get: async (k) => kv.get(k) ?? null, put: async (k, v) => void kv.set(k, v) },
  };
  const mails = [];
  const paddleCalls = [];
  const fetchImpl = async (url, init = {}) => {
    if (url === "https://api.resend.com/emails") { mails.push(JSON.parse(init.body)); return new Response("{}"); }
    paddleCalls.push({ url, init });
    if (/\/customers\/ctm_1$/.test(url)) return Response.json({ data: { id: "ctm_1", email: "Editor@Example.com" } });
    if (/portal-sessions$/.test(url)) return Response.json({ data: { urls: { general: { overview: "https://portal.example/ov" } } } });
    return new Response("{}", { status: 404 });
  };
  let ip = 0;
  const call = (method, path, body, headers = {}) => {
    const req = new Request("https://api.captionsgen.com" + path, {
      method, headers: { "cf-connecting-ip": `10.0.0.${++ip}`, ...headers },
      body: body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body),
    });
    return licenses(req, env, new URL(req.url), NOW, fetchImpl);
  };
  const hook = async (event, sig) => {
    const raw = JSON.stringify(event);
    return call("POST", "/api/paddle/webhook", raw, { "paddle-signature": sig ?? (await sign(raw)) });
  };
  return { sqlite, env, call, hook, mails, paddleCalls };
}

const created = (over = {}) => ({
  event_id: "evt_1", event_type: "subscription.created", occurred_at: "2027-01-10T11:59:00Z",
  data: { id: "sub_1", status: "active", customer_id: "ctm_1" }, ...over,
});
const machine = (n) => `machine-${String(n).padStart(12, "0")}`;
const keyFromMail = (mail) => mail.text.match(/CG-[A-Z2-9]{5}(-[A-Z2-9]{5}){3}/)[0];

test("keys look like CG-XXXXX-XXXXX-XXXXX-XXXXX with no ambiguous characters", () => {
  for (let i = 0; i < 50; i++) assert.match(newKey(), /^CG-[A-HJ-NP-Z2-9]{5}(-[A-HJ-NP-Z2-9]{5}){3}$/);
});

test("signature check: right secret passes; wrong secret, old timestamp, missing header fail", async () => {
  const raw = '{"a":1}';
  const now = NOW.getTime();
  assert.equal(await verifyPaddleSignature(SECRET, await sign(raw), raw, now), true);
  assert.equal(await verifyPaddleSignature(SECRET, await sign(raw, undefined, "other"), raw, now), false);
  assert.equal(await verifyPaddleSignature(SECRET, await sign(raw, Math.floor(now / 1000) - 3600), raw, now), false);
  assert.equal(await verifyPaddleSignature(SECRET, await sign(raw), raw + " ", now), false);
  assert.equal(await verifyPaddleSignature(SECRET, null, raw, now), false);
});

test("unsigned webhook is refused and creates nothing", async () => {
  const { hook, sqlite } = setup();
  const res = await hook(created(), "ts=1;h1=00");
  assert.equal(res.status, 401);
  assert.equal(sqlite.prepare("SELECT COUNT(*) n FROM licenses").get().n, 0);
});

test("subscription.created makes one key, stores only its hash, and e-mails it once", async () => {
  const { hook, sqlite, mails, env } = setup();
  const res = await (await hook(created())).json();
  assert.deepEqual(res, { ok: true, created: true, mailed: true });
  assert.equal(mails.length, 1);
  assert.deepEqual(mails[0].to, ["editor@example.com"]);
  const key = keyFromMail(mails[0]);
  const row = sqlite.prepare("SELECT * FROM licenses").get();
  assert.equal(row.key_hash, await keyHash(env, key));
  assert.ok(!JSON.stringify(row).includes(key), "plain key is not stored");
  assert.equal(row.status, "active");
  // Paddle retry of the same event: nothing new.
  assert.deepEqual(await (await hook(created())).json(), { ok: true, duplicate: true });
  assert.equal(mails.length, 1);
  assert.equal(sqlite.prepare("SELECT COUNT(*) n FROM licenses").get().n, 1);
});

test("check: 3 computers fit, a 4th is refused until one is freed", async () => {
  const { hook, call, mails } = setup();
  await hook(created());
  const key = keyFromMail(mails[0]);
  for (let i = 1; i <= 3; i++) {
    const r = await (await call("POST", "/api/license/check", { key, machine: machine(i) })).json();
    assert.equal(r.pro, true);
    assert.equal(r.seatsUsed, i);
  }
  const again = await (await call("POST", "/api/license/check", { key: key.toLowerCase(), machine: machine(2) })).json();
  assert.equal(again.pro, true, "same computer again, any letter case");
  assert.equal(again.seatsUsed, 3);
  const fourth = await (await call("POST", "/api/license/check", { key, machine: machine(4) })).json();
  assert.deepEqual(fourth, { ok: true, pro: false, reason: "seats_full", seatsUsed: 3, seatsMax: 3 });
  assert.equal((await call("POST", "/api/license/deactivate", { key, machine: machine(1) })).status, 200);
  assert.equal((await (await call("POST", "/api/license/check", { key, machine: machine(4) })).json()).pro, true);
});

test("unknown key and bad input", async () => {
  const { call } = setup();
  assert.equal((await (await call("POST", "/api/license/check", { key: "CG-NOPE", machine: machine(1) })).json()).reason, "unknown_key");
  assert.equal((await call("POST", "/api/license/check", { key: "x", machine: "short" })).status, 400);
  assert.equal((await call("POST", "/api/license/check", "not json")).status, 400);
});

test("past_due keeps Pro on, canceled turns it off, and an older event never overrides a newer one", async () => {
  const { hook, call, mails } = setup();
  await hook(created());
  const key = keyFromMail(mails[0]);
  const status = async () => (await (await call("POST", "/api/license/check", { key, machine: machine(1) })).json());
  await hook({ event_id: "evt_2", event_type: "subscription.past_due", occurred_at: "2027-01-10T11:59:10Z", data: { id: "sub_1", status: "past_due", customer_id: "ctm_1" } });
  assert.equal((await status()).pro, true);
  await hook({ event_id: "evt_3", event_type: "subscription.canceled", occurred_at: "2027-01-10T11:59:30Z", data: { id: "sub_1", status: "canceled", customer_id: "ctm_1" } });
  assert.deepEqual(await status(), { ok: true, pro: false, reason: "inactive", status: "canceled" });
  await hook({ event_id: "evt_4", event_type: "subscription.updated", occurred_at: "2027-01-10T11:59:20Z", data: { id: "sub_1", status: "active", customer_id: "ctm_1" } });
  assert.equal((await status()).pro, false, "late, older 'active' event is ignored");
});

test("events that are not subscription events are acknowledged and ignored", async () => {
  const { hook, sqlite } = setup();
  const r = await (await hook({ event_id: "evt_9", event_type: "transaction.completed", data: { id: "txn_1" } })).json();
  assert.deepEqual(r, { ok: true, ignored: true });
  assert.equal(sqlite.prepare("SELECT COUNT(*) n FROM licenses").get().n, 0);
});

test("customer lookup failure returns 502 so Paddle retries, and nothing is stored", async () => {
  const { hook, sqlite } = setup();
  const res = await hook(created({ data: { id: "sub_2", status: "active", customer_id: "ctm_missing" } }));
  assert.equal(res.status, 502);
  assert.equal(sqlite.prepare("SELECT COUNT(*) n FROM licenses").get().n, 0);
  assert.equal(sqlite.prepare("SELECT COUNT(*) n FROM paddle_events").get().n, 0);
});

test("resend e-mails the same active key again and always answers ok", async () => {
  const { hook, call, mails } = setup();
  await hook(created());
  const key = keyFromMail(mails[0]);
  assert.deepEqual(await (await call("POST", "/api/license/resend", { email: "EDITOR@example.com" })).json(), { ok: true });
  assert.equal(keyFromMail(mails[1]), key);
  assert.deepEqual(await (await call("POST", "/api/license/resend", { email: "nobody@example.com" })).json(), { ok: true });
  assert.equal(mails.length, 2);
});

test("portal returns Paddle's customer portal link for the key's subscription", async () => {
  const { hook, call, mails, paddleCalls } = setup();
  await hook(created());
  const key = keyFromMail(mails[0]);
  const r = await (await call("POST", "/api/license/portal", { key })).json();
  assert.deepEqual(r, { ok: true, url: "https://portal.example/ov" });
  const last = paddleCalls.at(-1);
  assert.equal(last.url, "https://sandbox-api.paddle.com/customers/ctm_1/portal-sessions");
  assert.deepEqual(JSON.parse(last.init.body), { subscription_ids: ["sub_1"] });
});

test("admin: list hides keys, revoke turns a key off, Lemon import keeps early buyers working", async () => {
  const { hook, call, mails } = setup();
  await hook(created());
  const key = keyFromMail(mails[0]);
  assert.equal((await call("GET", "/api/licenses")).status, 401);
  const admin = { authorization: "Bearer admin" };
  const list = await (await call("GET", "/api/licenses?email=editor@example.com", undefined, admin)).json();
  assert.equal(list.licenses.length, 1);
  assert.ok(!JSON.stringify(list).includes(key));
  assert.equal(list.licenses[0].keyEnd, key.slice(-5));
  assert.equal((await (await call("POST", "/api/licenses/revoke", { key }, admin)).json()).revoked, 1);
  assert.equal((await (await call("POST", "/api/license/check", { key, machine: machine(1) })).json()).pro, false);

  const lemonKey = "6B1F9A2C-1D3E-4F5A-8B7C-9D0E1F2A3B4C";
  const imp = await (await call("POST", "/api/licenses/import", { licenses: [{ key: lemonKey, email: "early@example.com", status: "active" }] }, admin)).json();
  assert.equal(imp.imported, 1);
  assert.equal((await (await call("POST", "/api/license/check", { key: lemonKey.toLowerCase(), machine: machine(1) })).json()).pro, true);
});

test("not configured: license routes answer 503, other routes are left alone", async () => {
  const req = new Request("https://api.captionsgen.com/api/license/check", { method: "POST", body: "{}" });
  assert.equal((await licenses(req, {}, new URL(req.url))).status, 503);
  const other = new Request("https://api.captionsgen.com/api/report", { method: "POST" });
  assert.equal(await licenses(other, {}, new URL(other.url)), null);
});

test("free period: Pro on without a key and without a seat; real keys still checked; ends on the date", async () => {
  const { hook, call, mails, env, sqlite } = setup();
  const admin = { authorization: "Bearer admin" };
  const until = "2027-01-24T12:00:00.000Z";
  assert.deepEqual(await (await call("POST", "/api/licenses/free-period", { until }, admin)).json(),
    { ok: true, until, stored: until, var: null });
  const noKey = await (await call("POST", "/api/license/check", { machine: machine(9) })).json();
  assert.deepEqual(noKey, { ok: true, pro: true, status: "free_period", until });
  assert.equal(sqlite.prepare("SELECT COUNT(*) n FROM license_seats").get().n, 0);
  const badKey = await (await call("POST", "/api/license/check", { key: "CG-NOPE", machine: machine(9) })).json();
  assert.deepEqual(badKey, { ok: true, pro: true, status: "free_period", until, keyReason: "unknown_key" });
  await hook(created());
  const key = keyFromMail(mails[0]);
  const real = await (await call("POST", "/api/license/check", { key, machine: machine(1) })).json();
  assert.deepEqual(real, { ok: true, pro: true, status: "active", seatsUsed: 1, seatsMax: 3, until });
  // Turning it off ends it at once for every version.
  await call("POST", "/api/licenses/free-period", { until: null }, admin);
  assert.deepEqual(await (await call("POST", "/api/license/check", { machine: machine(9) })).json(), { ok: true, pro: false, reason: "unknown_key" });
});

test("free period from the FREE_PRO_UNTIL var ends by itself when the date passes", async () => {
  const { call, env } = setup();
  env.FREE_PRO_UNTIL = "2027-01-10T11:00:00Z"; // NOW is 12:00 that day: already over
  assert.equal((await (await call("POST", "/api/license/check", { machine: machine(1) })).json()).pro, false);
  env.FREE_PRO_UNTIL = "2027-01-10T13:00:00Z";
  assert.equal((await (await call("POST", "/api/license/check", { machine: machine(1) })).json()).status, "free_period");
  assert.equal((await call("POST", "/api/licenses/free-period", { until: "x" }, { authorization: "Bearer admin" })).status, 400);
});

test("trial: off by default; once on, one trial per computer that never restarts; free period comes first", async () => {
  const { call, sqlite } = setup();
  const admin = { authorization: "Bearer admin" };
  const check = async (m, now) => (await (await call("POST", "/api/license/check", { machine: machine(m) })).json());
  assert.deepEqual(await check(1), { ok: true, pro: false, reason: "unknown_key" });
  assert.equal(sqlite.prepare("SELECT COUNT(*) n FROM machine_trials").get().n, 0, "no trial rows while off");
  assert.deepEqual(await (await call("POST", "/api/licenses/trial", { days: 7 }, admin)).json(), { ok: true, days: 7 });
  const first = await check(1);
  assert.deepEqual(first, { ok: true, pro: true, status: "trial", until: "2027-01-17T12:00:00.000Z" });
  assert.deepEqual(await check(1), first, "same computer, same end date");
  // Trial already ended for this computer: simulate by moving its end into the past.
  sqlite.prepare("UPDATE machine_trials SET ends_at = '2027-01-01T00:00:00.000Z'").run();
  assert.deepEqual(await check(1), { ok: true, pro: false, reason: "trial_ended" });
  assert.equal((await check(2)).status, "trial", "another computer gets its own");
  // A free period overrides trials; the computer's trial is recorded as used.
  await call("POST", "/api/licenses/free-period", { until: "2027-02-01T00:00:00Z" }, admin);
  assert.equal((await check(3)).status, "free_period");
  assert.equal((await check(2)).status, "free_period", "running trials are covered by the free period too");
  assert.equal((await call("POST", "/api/licenses/trial", { days: 500 }, admin)).status, 400);
});

test("a computer that used Pro in the free period gets no trial afterwards", async () => {
  const { call, env } = setup();
  const admin = { authorization: "Bearer admin" };
  await call("POST", "/api/licenses/trial", { days: 7 }, admin);
  await call("POST", "/api/licenses/free-period", { until: "2027-01-11T00:00:00Z" }, admin); // NOW is 2027-01-10 12:00
  assert.equal((await (await call("POST", "/api/license/check", { machine: machine(1) })).json()).status, "free_period");
  await call("POST", "/api/licenses/free-period", { until: null }, admin); // period over
  assert.deepEqual(await (await call("POST", "/api/license/check", { machine: machine(1) })).json(), { ok: true, pro: false, reason: "trial_ended" });
  assert.equal((await (await call("POST", "/api/license/check", { machine: machine(2) })).json()).status, "trial", "a computer new after the period still gets one");
});

test("offer: not set -> unavailable; set -> public plans with launch price until its date", async () => {
  const { call } = setup();
  const admin = { authorization: "Bearer admin" };
  assert.deepEqual(await (await call("GET", "/api/license/offer")).json(), { ok: true, available: false, freeUntil: null });
  const P = (n) => "pri_" + String(n).repeat(26).slice(0, 26);
  const cfg = { env: "sandbox", clientToken: "test_abc123", plans: [
    { id: "monthly", price: "$10", period: "month", priceId: P(1) },
    { id: "yearly", price: "$79", period: "year", priceId: P(2), launchPrice: "$49", launchPriceId: P(3), launchUntil: "2027-01-26T12:00:00Z" },
  ] };
  assert.equal((await call("POST", "/api/licenses/offer", { ...cfg, clientToken: "nope" }, admin)).status, 400);
  assert.equal((await call("POST", "/api/licenses/offer", cfg, admin)).status, 200);
  const res = await call("GET", "/api/license/offer");
  assert.equal(res.headers.get("access-control-allow-origin"), "*");
  assert.equal(res.headers.get("cache-control"), "public, max-age=60");
  assert.deepEqual(await res.json(), { ok: true, available: true, env: "sandbox", clientToken: "test_abc123", freeUntil: null, plans: [
    { id: "monthly", price: "$10", period: "month", priceId: P(1), checkoutUrl: "https://captionsgen.com/checkout.html?plan=monthly" },
    { id: "yearly", price: "$79", period: "year", priceId: P(3), launchPrice: "$49", launchUntil: "2027-01-26T12:00:00.000Z", checkoutUrl: "https://captionsgen.com/checkout.html?plan=yearly" },
  ] });
  await call("POST", "/api/licenses/offer", { ...cfg, plans: [{ ...cfg.plans[1], launchUntil: "2027-01-01T00:00:00Z" }] }, admin);
  const after = (await (await call("GET", "/api/license/offer")).json()).plans[0];
  assert.equal(after.priceId, P(2), "launch over: normal yearly price");
  assert.equal(after.launchPrice, undefined);
});
