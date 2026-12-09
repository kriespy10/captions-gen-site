// Captions Gen Pro licenses, sold as a Paddle subscription.
//
//   POST /api/paddle/webhook     Paddle notifications (signed with PADDLE_WEBHOOK_SECRET)
//   POST /api/license/check      {key, machine}  -> {ok, pro, status, seatsUsed, seatsMax}
//   POST /api/license/deactivate {key, machine}  frees that computer's seat
//   POST /api/license/resend     {email}         e-mails active keys to that address again
//   POST /api/license/portal     {key}           -> {ok, url}  Paddle page to cancel or change card
//   GET  /api/license/offer                      -> prices, launch deal, checkout links, freeUntil
//   GET  /api/licenses?email=    admin lookup (Bearer ADMIN_TOKEN)
//   POST /api/licenses/revoke    admin {key | subscriptionId}
//   POST /api/licenses/import    admin {licenses:[{key,email,status}]}  one-time Lemon Squeezy import
//   GET|POST /api/licenses/free-period  admin {until}  Pro free for everyone until that date
//   GET|POST /api/licenses/trial         admin {days}   one N-day trial per computer after that
//   GET|POST /api/licenses/offer         admin {env, clientToken, plans}  what /api/license/offer shows
//
// Flow: Paddle sends subscription.created -> a random key is made, stored only as
// an HMAC (plus an AES-GCM sealed copy for re-sending) and e-mailed to the buyer
// through Resend. The panel checks the key on every Pro use (no offline grace).
// A key works while the subscription is active, trialing or past_due (Paddle is
// still retrying the card); canceled or paused turns it off. Each key has
// max_seats computers (3); a new computer takes a seat, a 4th is refused.
//
// Bindings: METRICS (D1, migration 0004_licenses.sql), REPORTS (KV, rate limits).
// Secrets: LICENSE_SECRET, PADDLE_WEBHOOK_SECRET, PADDLE_API_KEY, RESEND_API_KEY.
// Vars: PADDLE_ENV ("sandbox" | "live", default sandbox), LICENSE_MAIL_FROM.

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const rows = async (stmt) => (await stmt.run()).results || [];

export const SEATS = 3;
const VALID = new Set(["active", "trialing", "past_due"]);
const KEY_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I
const SUB_EVENTS = new Set([
  "subscription.created", "subscription.activated", "subscription.updated", "subscription.trialing",
  "subscription.past_due", "subscription.paused", "subscription.resumed", "subscription.canceled",
]);
const WEBHOOK_TOLERANCE_S = 300;

// ---------- keys ----------

export function newKey(random = (n) => crypto.getRandomValues(new Uint8Array(n))) {
  const bytes = random(20);
  const chars = [...bytes].map((b) => KEY_ALPHABET[b % 32]).join(""); // 32 divides 256: no bias
  return `CG-${chars.slice(0, 5)}-${chars.slice(5, 10)}-${chars.slice(10, 15)}-${chars.slice(15, 20)}`;
}

export const normalizeKey = (key) => String(key || "").trim().toUpperCase().slice(0, 120);

async function hmac(secret, text) {
  const k = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", k, enc.encode(text)));
}

export const keyHash = (env, key) => hmac(env.LICENSE_SECRET, "key:" + normalizeKey(key));
const machineHash = (env, kh, machine) => hmac(env.LICENSE_SECRET, `seat:${kh}:${machine}`);

async function aesKey(env) {
  const raw = await crypto.subtle.digest("SHA-256", enc.encode("seal:" + env.LICENSE_SECRET));
  return crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt", "decrypt"]);
}
async function seal(env, key) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await aesKey(env), enc.encode(key));
  return b64(iv) + "." + b64(ct);
}
async function unseal(env, sealed) {
  const [iv, ct] = sealed.split(".");
  const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(iv) }, await aesKey(env), unb64(ct));
  return new TextDecoder().decode(pt);
}

// ---------- Paddle ----------

const paddleBase = (env) => (env.PADDLE_ENV === "live" ? "https://api.paddle.com" : "https://sandbox-api.paddle.com");

async function paddle(env, path, init = {}, fetchImpl = fetch) {
  const res = await fetchImpl(paddleBase(env) + path, {
    ...init,
    headers: { authorization: `Bearer ${env.PADDLE_API_KEY}`, "content-type": "application/json", ...(init.headers || {}) },
  });
  if (!res.ok) throw new Error(`paddle ${path} ${res.status}`);
  return (await res.json()).data;
}

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// Paddle-Signature: ts=<unix>;h1=<hex HMAC-SHA256 of "ts:rawBody">; several h1 during secret rotation.
export async function verifyPaddleSignature(secret, header, rawBody, nowMs = Date.now()) {
  if (!secret || !header) return false;
  const parts = header.split(";").map((p) => p.split("="));
  const ts = parts.find(([k]) => k === "ts")?.[1];
  const sigs = parts.filter(([k]) => k === "h1").map(([, v]) => v);
  if (!ts || !/^\d+$/.test(ts) || !sigs.length) return false;
  if (Math.abs(nowMs / 1000 - Number(ts)) > WEBHOOK_TOLERANCE_S) return false;
  const expected = await hmac(secret, `${ts}:${rawBody}`);
  return sigs.some((s) => timingSafeEqual(s, expected));
}

// ---------- e-mail ----------

async function mailKeys(env, email, keys, fetchImpl = fetch) {
  if (!env.RESEND_API_KEY || !email || !keys.length) return false;
  const plural = keys.length > 1;
  const text = [
    "Thanks for getting Captions Gen Pro!",
    "",
    `Your license key${plural ? "s" : ""}:`,
    ...keys.map((k) => "  " + k),
    "",
    "To turn Pro on: open the Captions Gen panel in Premiere or After Effects,",
    "go to Settings > Pro, paste the key and press Activate.",
    `One key works on up to ${SEATS} computers. You can free a computer in the same place.`,
    "",
    "Pro needs an internet connection when you use a Pro tool. Basic captioning works offline as always.",
    "",
    "Questions? Just reply to this e-mail.",
    "Kris, Captions Gen",
  ].join("\n");
  try {
    const res = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({
        from: env.LICENSE_MAIL_FROM || "Captions Gen <kris@updates.captionsgen.com>",
        to: [email],
        reply_to: env.MAIL_TO || "business@captionsgen.com",
        subject: plural ? "Your Captions Gen Pro license keys" : "Your Captions Gen Pro license key",
        text,
      }),
    });
    return res.ok ? true : `resend ${res.status}`;
  } catch {
    return false;
  }
}

// ---------- webhook ----------

async function webhook(request, env, now, fetchImpl) {
  const raw = await request.text();
  if (raw.length > 200000) return json({ ok: false, error: "too large" }, 413);
  if (!(await verifyPaddleSignature(env.PADDLE_WEBHOOK_SECRET, request.headers.get("paddle-signature"), raw, now.getTime())))
    return json({ ok: false, error: "bad signature" }, 401);
  let event;
  try { event = JSON.parse(raw); } catch { return json({ ok: false, error: "bad json" }, 400); }
  const id = String(event.event_id || "");
  const type = String(event.event_type || "");
  if (!id || !type) return json({ ok: false, error: "invalid event" }, 400);
  if (!SUB_EVENTS.has(type)) return json({ ok: true, ignored: true });

  const db = env.METRICS;
  const seen = await rows(db.prepare("SELECT event_id FROM paddle_events WHERE event_id = ?").bind(id));
  if (seen.length) return json({ ok: true, duplicate: true });

  const sub = event.data || {};
  const subId = String(sub.id || "");
  const status = String(sub.status || "");
  const occurred = String(event.occurred_at || now.toISOString());
  if (!subId || !status) return json({ ok: false, error: "invalid subscription" }, 400);
  const stamp = now.toISOString();

  const existing = await rows(db.prepare("SELECT key_hash, event_at FROM licenses WHERE subscription_id = ?").bind(subId));
  if (existing.length) {
    // Paddle does not promise order: an older event never overwrites a newer one.
    if (!existing[0].event_at || existing[0].event_at <= occurred) {
      await db.prepare("UPDATE licenses SET status = ?, updated_at = ?, event_at = ? WHERE subscription_id = ?")
        .bind(status, stamp, occurred, subId).run();
    }
    await db.prepare("INSERT OR IGNORE INTO paddle_events (event_id, event_type, received_at) VALUES (?, ?, ?)").bind(id, type, stamp).run();
    return json({ ok: true });
  }

  // First event for this subscription (normally subscription.created): make and send a key.
  const customerId = String(sub.customer_id || "");
  let email = "";
  try { email = String((await paddle(env, `/customers/${encodeURIComponent(customerId)}`, {}, fetchImpl)).email || "").toLowerCase(); }
  catch (e) { return json({ ok: false, error: "customer lookup failed", detail: String(e.message || "").slice(0, 80) }, 502); } // Paddle retries later
  const key = newKey();
  const kh = await keyHash(env, key);
  await db.batch([
    db.prepare(`INSERT INTO licenses (key_hash, key_sealed, key_hint, source, subscription_id, customer_id, email, status, max_seats, created_at, updated_at, event_at)
                VALUES (?, ?, ?, 'paddle', ?, ?, ?, ?, ?, ?, ?, ?)`)
      .bind(kh, await seal(env, key), key.slice(-5), subId, customerId, email, status, SEATS, stamp, stamp, occurred),
    db.prepare("INSERT OR IGNORE INTO paddle_events (event_id, event_type, received_at) VALUES (?, ?, ?)").bind(id, type, stamp),
  ]);
  const mailed = await mailKeys(env, email, [key], fetchImpl);
  return json({ ok: true, created: true, mailed });
}

// ---------- free Pro period ----------
// Pro free for everyone until a date, decided on the server so no app version
// can keep it longer. KV "license:free-pro-until" (set with the admin route, no
// deploy) wins over the FREE_PRO_UNTIL var; "off" or empty turns it off.
const FREE_KEY = "license:free-pro-until";

export async function freeUntil(env, now) {
  let raw = env.REPORTS ? await env.REPORTS.get(FREE_KEY) : null;
  if (raw == null) raw = env.FREE_PRO_UNTIL || "";
  if (!raw || raw === "off") return null;
  const t = Date.parse(raw);
  return Number.isFinite(t) && now.getTime() < t ? new Date(t).toISOString() : null;
}

// ---------- per-computer trial ----------
// After the free period, a computer without a working key gets one Pro trial of
// N days, started by its first check and never restarted. Off unless KV
// "license:trial-days" holds a number (admin route); "off" or empty disables it.
const TRIAL_KEY = "license:trial-days";

async function trialDays(env) {
  const raw = env.REPORTS ? await env.REPORTS.get(TRIAL_KEY) : null;
  const n = Number(raw);
  return raw && raw !== "off" && Number.isInteger(n) && n > 0 && n <= 90 ? n : 0;
}

// Returns {until} while the trial runs, {ended:true} after it, or null when trials are off.
async function machineTrial(env, machine, now) {
  const days = await trialDays(env);
  const db = env.METRICS;
  const mh = await hmac(env.LICENSE_SECRET, "trial:" + machine);
  const found = await rows(db.prepare("SELECT ends_at FROM machine_trials WHERE machine_hash = ?").bind(mh));
  if (found.length) {
    if (!days) return null;
    return now.toISOString() < found[0].ends_at ? { until: found[0].ends_at } : { ended: true };
  }
  if (!days) return null;
  const ends = new Date(now.getTime() + days * 86400000).toISOString();
  await db.prepare("INSERT OR IGNORE INTO machine_trials (machine_hash, started_at, ends_at) VALUES (?, ?, ?)")
    .bind(mh, now.toISOString(), ends).run();
  const again = await rows(db.prepare("SELECT ends_at FROM machine_trials WHERE machine_hash = ?").bind(mh));
  return now.toISOString() < again[0].ends_at ? { until: again[0].ends_at } : { ended: true };
}

// ---------- offer (prices shown in the panel and on the checkout page) ----------
// Stored in KV "license:offer" by the admin route, so prices and the launch deal
// change without a deploy. Shape stored:
//   {env:"sandbox"|"production", clientToken, plans:[{id, price, period, priceId,
//    launchPrice?, launchPriceId?, launchUntil?}]}
// Public answer: the launch price only while launchUntil is in the future.
const OFFER_KEY = "license:offer";
const CHECKOUT_PAGE = "https://captionsgen.com/checkout.html";

export async function publicOffer(env, now) {
  const raw = env.REPORTS ? await env.REPORTS.get(OFFER_KEY) : null;
  let cfg = null;
  try { cfg = raw ? JSON.parse(raw) : null; } catch { cfg = null; }
  const freeUntilDate = await freeUntil(env, now);
  if (!cfg || !Array.isArray(cfg.plans)) return { ok: true, available: false, freeUntil: freeUntilDate };
  const plans = cfg.plans.map((p) => {
    const launch = p.launchPrice && p.launchPriceId && p.launchUntil && now.getTime() < Date.parse(p.launchUntil);
    return {
      id: p.id, price: p.price, period: p.period,
      priceId: launch ? p.launchPriceId : p.priceId,
      ...(launch ? { launchPrice: p.launchPrice, launchUntil: new Date(Date.parse(p.launchUntil)).toISOString() } : {}),
      checkoutUrl: `${CHECKOUT_PAGE}?plan=${encodeURIComponent(p.id)}`,
    };
  });
  return { ok: true, available: true, env: cfg.env === "production" ? "production" : "sandbox", clientToken: cfg.clientToken || null, plans, freeUntil: freeUntilDate };
}

async function adminOffer(request, env, now) {
  if (request.method === "POST") {
    const r = await body(request);
    const ok = r && Array.isArray(r.plans) && r.plans.length && r.plans.every((p) =>
      p && typeof p.id === "string" && typeof p.price === "string" && /^(month|year)$/.test(p.period) && /^pri_[a-z\d]{26}$/.test(p.priceId) &&
      (!p.launchPriceId || (/^pri_[a-z\d]{26}$/.test(p.launchPriceId) && Number.isFinite(Date.parse(p.launchUntil)) && typeof p.launchPrice === "string")));
    if (!ok || !/^(test|live)_[A-Za-z0-9]+$/.test(String(r.clientToken || ""))) return json({ ok: false, error: "invalid offer" }, 400);
    await env.REPORTS.put(OFFER_KEY, JSON.stringify({ env: r.env === "production" ? "production" : "sandbox", clientToken: r.clientToken, plans: r.plans }));
  } else if (request.method !== "GET") return json({ ok: false, error: "not found" }, 404);
  return json(await publicOffer(env, now));
}

// ---------- panel endpoints ----------

async function body(request) {
  const text = await request.text();
  if (text.length > 4000) return null;
  try { const v = JSON.parse(text); return v && typeof v === "object" ? v : null; } catch { return null; }
}

// Per IP: 120 checks a minute is far more than a person clicking Pro tools.
async function limited(env, request, bucket, perMinute) {
  if (!env.REPORTS) return false;
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  const k = `rate:lic:${bucket}:${Math.floor(Date.now() / 60000)}:${(await hmac("rl", ip)).slice(0, 16)}`;
  const used = Number((await env.REPORTS.get(k)) || 0);
  if (used >= perMinute) return true;
  await env.REPORTS.put(k, String(used + 1), { expirationTtl: 120 });
  return false;
}

async function findLicense(env, key) {
  if (!normalizeKey(key)) return null;
  const kh = await keyHash(env, key);
  const r = await rows(env.METRICS.prepare("SELECT * FROM licenses WHERE key_hash = ?").bind(kh));
  return r[0] || null;
}

const machineOk = (m) => typeof m === "string" && /^[A-Za-z0-9_-]{16,128}$/.test(m);

async function check(request, env, now) {
  if (await limited(env, request, "check", 120)) return json({ ok: false, error: "slow down" }, 429);
  const r = await body(request);
  if (!r || !machineOk(r.machine)) return json({ ok: false, error: "invalid" }, 400);
  const until = await freeUntil(env, now);
  // During the free period Pro is on without a key and takes no seat; a key that
  // works is still checked normally so buyers see their real status.
  const free = async (extra) => {
    // A computer that used Pro in the free period gets no trial afterwards: its
    // trial is recorded as already used. No seat is taken.
    const mh = await hmac(env.LICENSE_SECRET, "trial:" + r.machine);
    await env.METRICS.prepare("INSERT OR IGNORE INTO machine_trials (machine_hash, started_at, ends_at) VALUES (?, ?, ?)")
      .bind(mh, now.toISOString(), now.toISOString()).run();
    return json({ ok: true, pro: true, status: "free_period", until, ...extra });
  };
  const lic = normalizeKey(r.key) ? await findLicense(env, r.key) : null;
  if (!lic) {
    const keyReason = normalizeKey(r.key) ? { keyReason: "unknown_key" } : {};
    if (until) return await free(keyReason);
    const trial = await machineTrial(env, r.machine, now);
    if (trial?.until) return json({ ok: true, pro: true, status: "trial", until: trial.until, ...keyReason });
    if (trial?.ended) return json({ ok: true, pro: false, reason: "trial_ended", ...keyReason });
    return json({ ok: true, pro: false, reason: "unknown_key" });
  }
  if (!VALID.has(lic.status))
    return until ? await free({ keyReason: "inactive", keyStatus: lic.status }) : json({ ok: true, pro: false, reason: "inactive", status: lic.status });
  const db = env.METRICS;
  const mh = await machineHash(env, lic.key_hash, r.machine);
  const seats = await rows(db.prepare("SELECT machine_hash FROM license_seats WHERE key_hash = ?").bind(lic.key_hash));
  const stamp = now.toISOString();
  if (seats.some((s) => s.machine_hash === mh)) {
    await db.prepare("UPDATE license_seats SET last_seen = ? WHERE key_hash = ? AND machine_hash = ?").bind(stamp, lic.key_hash, mh).run();
  } else if (seats.length >= lic.max_seats) {
    if (until) return await free({ keyReason: "seats_full", seatsUsed: seats.length, seatsMax: lic.max_seats });
    return json({ ok: true, pro: false, reason: "seats_full", seatsUsed: seats.length, seatsMax: lic.max_seats });
  } else {
    await db.prepare("INSERT OR IGNORE INTO license_seats (key_hash, machine_hash, first_seen, last_seen) VALUES (?, ?, ?, ?)")
      .bind(lic.key_hash, mh, stamp, stamp).run();
    seats.push({ machine_hash: mh });
  }
  return json({ ok: true, pro: true, status: lic.status, seatsUsed: seats.length, seatsMax: lic.max_seats, ...(until ? { until } : {}) });
}

async function deactivate(request, env) {
  if (await limited(env, request, "deactivate", 20)) return json({ ok: false, error: "slow down" }, 429);
  const r = await body(request);
  if (!r || !machineOk(r.machine)) return json({ ok: false, error: "invalid" }, 400);
  const lic = await findLicense(env, r.key);
  if (!lic) return json({ ok: false, error: "unknown key" }, 404);
  const mh = await machineHash(env, lic.key_hash, r.machine);
  await env.METRICS.prepare("DELETE FROM license_seats WHERE key_hash = ? AND machine_hash = ?").bind(lic.key_hash, mh).run();
  return json({ ok: true });
}

// Always answers ok, so the endpoint does not reveal who bought Pro.
async function resend(request, env, fetchImpl) {
  if (await limited(env, request, "resend", 3)) return json({ ok: false, error: "slow down" }, 429);
  const r = await body(request);
  const email = String((r && r.email) || "").trim().toLowerCase().slice(0, 200);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ ok: false, error: "invalid" }, 400);
  const found = await rows(env.METRICS.prepare("SELECT key_sealed, status FROM licenses WHERE email = ?").bind(email));
  const keys = [];
  for (const l of found) if (VALID.has(l.status)) keys.push(await unseal(env, l.key_sealed));
  if (keys.length) await mailKeys(env, email, keys, fetchImpl);
  return json({ ok: true });
}

async function portal(request, env, fetchImpl) {
  if (await limited(env, request, "portal", 10)) return json({ ok: false, error: "slow down" }, 429);
  const r = await body(request);
  const lic = r && (await findLicense(env, r.key));
  if (!lic || !lic.customer_id) return json({ ok: false, error: "unknown key" }, 404);
  const path = `/customers/${encodeURIComponent(lic.customer_id)}/portal-sessions`;
  const open = (body) => paddle(env, path, { method: "POST", body: JSON.stringify(body) }, fetchImpl);
  try {
    let data;
    // Deep links for the subscription when Paddle accepts it, else the general portal.
    try { data = lic.subscription_id ? await open({ subscription_ids: [lic.subscription_id] }) : await open({}); }
    catch { data = await open({}); }
    return json({ ok: true, url: data?.urls?.general?.overview || null });
  } catch {
    return json({ ok: false, error: "portal unavailable" }, 502);
  }
}

// ---------- admin ----------

const isAdmin = (request, env) =>
  !!env.ADMIN_TOKEN && (request.headers.get("authorization") || "") === `Bearer ${env.ADMIN_TOKEN}`;

async function adminList(env, url) {
  const email = (url.searchParams.get("email") || "").trim().toLowerCase();
  const stmt = email
    ? env.METRICS.prepare("SELECT * FROM licenses WHERE email = ? ORDER BY created_at DESC").bind(email)
    : env.METRICS.prepare("SELECT * FROM licenses ORDER BY created_at DESC LIMIT 200");
  const list = await rows(stmt);
  const out = [];
  for (const l of list) {
    const seats = await rows(env.METRICS.prepare("SELECT first_seen, last_seen FROM license_seats WHERE key_hash = ?").bind(l.key_hash));
    const { key_sealed, key_hash, ...rest } = l;
    out.push({ ...rest, keyEnd: l.key_hint, seats });
  }
  return json({ ok: true, licenses: out });
}

async function adminRevoke(request, env, now) {
  const r = await body(request);
  if (!r) return json({ ok: false, error: "invalid" }, 400);
  const db = env.METRICS;
  let changes = 0;
  if (r.key) {
    const kh = await keyHash(env, r.key);
    changes = (await db.prepare("UPDATE licenses SET status = 'revoked', updated_at = ? WHERE key_hash = ?").bind(now.toISOString(), kh).run()).meta.changes;
  } else if (r.subscriptionId) {
    changes = (await db.prepare("UPDATE licenses SET status = 'revoked', updated_at = ? WHERE subscription_id = ?").bind(now.toISOString(), String(r.subscriptionId)).run()).meta.changes;
  }
  return json({ ok: true, revoked: changes });
}

// Lemon Squeezy keys of early buyers keep working: import them once, before 2027-03-31.
async function adminImport(request, env, now) {
  const text = await request.text();
  if (text.length > 500000) return json({ ok: false, error: "too large" }, 413);
  let r;
  try { r = JSON.parse(text); } catch { return json({ ok: false, error: "bad json" }, 400); }
  if (!Array.isArray(r?.licenses)) return json({ ok: false, error: "invalid" }, 400);
  const db = env.METRICS;
  const stamp = now.toISOString();
  let imported = 0;
  for (const l of r.licenses) {
    const key = normalizeKey(l.key);
    if (!key) continue;
    const status = l.status === "active" ? "active" : "revoked";
    const res = await db.prepare(`INSERT OR IGNORE INTO licenses (key_hash, key_sealed, key_hint, source, subscription_id, customer_id, email, status, max_seats, created_at, updated_at, event_at)
                                  VALUES (?, ?, ?, 'lemon', NULL, NULL, ?, ?, ?, ?, ?, NULL)`)
      .bind(await keyHash(env, key), await seal(env, key), key.slice(-5), String(l.email || "").toLowerCase().slice(0, 200), status, SEATS, stamp, stamp).run();
    imported += res.meta.changes;
  }
  return json({ ok: true, imported });
}

// GET shows the free period; POST {until: ISO date | null} sets it (null/"off" ends it).
async function adminFreePeriod(request, env, now) {
  if (request.method === "POST") {
    const r = await body(request);
    if (!r || !("until" in r)) return json({ ok: false, error: "invalid" }, 400);
    if (r.until === null || r.until === "off") await env.REPORTS.put(FREE_KEY, "off");
    else {
      const t = Date.parse(String(r.until));
      if (!Number.isFinite(t)) return json({ ok: false, error: "bad date" }, 400);
      await env.REPORTS.put(FREE_KEY, new Date(t).toISOString());
    }
  } else if (request.method !== "GET") return json({ ok: false, error: "not found" }, 404);
  const stored = await env.REPORTS.get(FREE_KEY);
  return json({ ok: true, until: await freeUntil(env, now), stored, var: env.FREE_PRO_UNTIL || null });
}

// GET shows the trial length; POST {days: 1-90 | null} sets it (null/"off" disables new and running trials).
async function adminTrial(request, env) {
  if (request.method === "POST") {
    const r = await body(request);
    if (!r || !("days" in r)) return json({ ok: false, error: "invalid" }, 400);
    if (r.days === null || r.days === "off") await env.REPORTS.put(TRIAL_KEY, "off");
    else {
      const n = Number(r.days);
      if (!Number.isInteger(n) || n < 1 || n > 90) return json({ ok: false, error: "days must be 1-90" }, 400);
      await env.REPORTS.put(TRIAL_KEY, String(n));
    }
  } else if (request.method !== "GET") return json({ ok: false, error: "not found" }, 404);
  return json({ ok: true, days: await trialDays(env) || null });
}

// ---------- router ----------

export async function licenses(request, env, url, now = new Date(), fetchImpl = fetch) {
  const p = url.pathname;
  if (!p.startsWith("/api/paddle/") && !p.startsWith("/api/license")) return null;
  if (!env.METRICS || !env.LICENSE_SECRET) return json({ ok: false, error: "licensing not configured" }, 503);
  try {
    if (p === "/api/license/offer" && request.method === "GET") {
      const res = json(await publicOffer(env, now));
      res.headers.set("cache-control", "public, max-age=60");
      res.headers.set("access-control-allow-origin", "*");
      return res;
    }
    if (request.method === "POST") {
      if (p === "/api/paddle/webhook") return await webhook(request, env, now, fetchImpl);
      if (p === "/api/license/check") return await check(request, env, now);
      if (p === "/api/license/deactivate") return await deactivate(request, env);
      if (p === "/api/license/resend") return await resend(request, env, fetchImpl);
      if (p === "/api/license/portal") return await portal(request, env, fetchImpl);
    }
    if (p.startsWith("/api/licenses")) {
      if (!isAdmin(request, env)) return json({ ok: false, error: "unauthorized" }, 401);
      if (p === "/api/licenses" && request.method === "GET") return await adminList(env, url);
      if (p === "/api/licenses/revoke" && request.method === "POST") return await adminRevoke(request, env, now);
      if (p === "/api/licenses/import" && request.method === "POST") return await adminImport(request, env, now);
      if (p === "/api/licenses/free-period") return await adminFreePeriod(request, env, now);
      if (p === "/api/licenses/trial") return await adminTrial(request, env);
      if (p === "/api/licenses/offer") return await adminOffer(request, env, now);
    }
  } catch {
    return json({ ok: false, error: "license service error" }, 500);
  }
  return json({ ok: false, error: "not found" }, 404);
}
