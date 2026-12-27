// Backend for in-app bug reports and feature requests.
//   POST /api/report   from the Captions Gen engine (no auth, rate limited)
//   GET  /api/reports  list stored reports, newest first (Bearer ADMIN_TOKEN)
// The 1.1.22 engine's daily update check (anonymous daily user count) lives in
// daily-users.mjs, opt-in feature stats in features.mjs.
// Opt-in usage stats and the funnel page live in usage.js, email sign-ups in
// subscribe.js (same KV namespace), Pro license keys (Paddle) in licenses.mjs.
// Reports live in the REPORTS KV namespace; set ADMIN_TOKEN as a secret.
// Each report is also e-mailed to MAIL_TO (default business@captionsgen.com) via Resend:
// secret RESEND_API_KEY, optional MAIL_FROM / MAIL_TO vars.
import { usage } from "./usage.js";
import { subscribe } from "./subscribe.js";
import { downloads } from "./downloads.js";
import { measurements } from "./measurements.mjs";
import { updateVersion } from "./daily-users.mjs";
import { features } from "./features.mjs";
import { lemonOrders } from "./lemon-orders.mjs";
import { licenses } from "./licenses.mjs";

// Engines from 1.1.22 send a summary, a diagnostics block and (only when the
// user ticks the box) up to 3,000 characters of caption text. Older panels
// send kind, message, email, app and log only; both shapes are accepted.
const MAX_BODY = 64000;
const MAX_DIAGNOSTICS = 24000;
const PROBLEMS = ["wrong-words", "timing", "error", "look", "other"];
const KINDS = ["bug", "feature"];
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
const SUBSCRIBE_ORIGINS = new Set(["https://captionsgen.com", "https://www.captionsgen.com"]);

function subscribeCors(response, origin) {
  const headers = new Headers(response.headers);
  headers.set("access-control-allow-origin", origin);
  headers.append("vary", "Origin");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

function subscribePreflight(request) {
  const origin = request.headers.get("origin");
  const requestedHeaders = (request.headers.get("access-control-request-headers") || "")
    .split(",").map((header) => header.trim().toLowerCase()).filter(Boolean);
  if (!SUBSCRIBE_ORIGINS.has(origin) || request.headers.get("access-control-request-method") !== "POST" ||
      requestedHeaders.some((header) => header !== "content-type"))
    return new Response(null, { status: 403, headers: { vary: "Origin" } });
  return new Response(null, { status: 204, headers: {
    "access-control-allow-origin": origin,
    "access-control-allow-methods": "POST",
    "access-control-allow-headers": "Content-Type",
    "access-control-max-age": "600",
    vary: "Origin",
  } });
}

export default {
  async fetch(request, env) {
    if (env.ADMIN_ACCESS_TOKEN !== undefined) {
      // Keep existing subscriber signatures tied to their original key while
      // all administrative routes use the separately replaceable login token.
      env = {
        ...env,
        SUBSCRIBE_SECRET: env.SUBSCRIBE_SECRET || env.ADMIN_TOKEN,
        ADMIN_TOKEN: env.ADMIN_ACCESS_TOKEN,
      };
    }
    const url = new URL(request.url);
    if (url.pathname === "/api/subscribe") {
      if (request.method === "OPTIONS") return subscribePreflight(request);
      const origin = request.headers.get("origin");
      if (request.method === "POST" && SUBSCRIBE_ORIGINS.has(origin)) {
        try {
          return subscribeCors(await subscribe(request, env, url), origin);
        } catch {
          return subscribeCors(json({ ok: false, error: "Sign-up is temporarily unavailable." }, 500), origin);
        }
      }
    }
    if (url.pathname === "/api/report" && request.method === "POST") return submit(request, env);
    if (url.pathname === "/api/reports" && request.method === "GET") return list(request, env);
    const pro = await licenses(request, env, url);
    if (pro) return pro;
    const orders = await lemonOrders(request, env, url);
    if (orders) return orders;
    const version = await updateVersion(request, env, url);
    if (version) return version;
    const featureStats = await features(request, env, url);
    if (featureStats) return featureStats;
    const measured = await measurements(request, env, url);
    if (measured) return measured;
    const stats = await usage(request, env, url);
    if (stats) return stats;
    const emails = await subscribe(request, env, url);
    if (emails) return emails;
    const installers = await downloads(request, env, url);
    if (installers) return installers;
    return json({ ok: false, error: "not found" }, 404);
  },
};

async function submit(request, env) {
  const text = await request.text();
  if (text.length > MAX_BODY) return json({ ok: false, error: "too large" }, 413);
  let r;
  try { r = JSON.parse(text); } catch { return json({ ok: false, error: "bad json" }, 400); }
  const message = String(r.message || "").trim();
  if (!KINDS.includes(r.kind) || message.length < 10) return json({ ok: false, error: "invalid report" }, 400);

  // One report per IP per minute, max 20 a day: enough to stop a loop, not a person.
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  const day = new Date().toISOString().slice(0, 10);
  const dayKey = `rate:${day}:${ip}`;
  const used = Number((await env.REPORTS.get(dayKey)) || 0);
  if (used >= 20 || (await env.REPORTS.get(`rate:burst:${ip}`))) return json({ ok: false, error: "slow down" }, 429);
  await env.REPORTS.put(dayKey, String(used + 1), { expirationTtl: 90000 });
  await env.REPORTS.put(`rate:burst:${ip}`, "1", { expirationTtl: 60 });

  const clean = {
    kind: r.kind,
    message: message.slice(0, 4000),
    email: String(r.email || "").slice(0, 120),
    app: r.app && typeof r.app === "object" ? r.app : {},
    log: r.kind === "bug" ? String(r.log || "").slice(-20000) : undefined,
    sentAt: new Date().toISOString(),
  };
  if (r.kind === "bug") Object.assign(clean, reportExtras(r));
  const id = `report:${clean.sentAt}:${crypto.randomUUID().slice(0, 8)}`;
  await env.REPORTS.put(id, JSON.stringify(clean));

  await notify(env, clean);
  return json({ ok: true });
}

// The optional fields of newer engines, bounded; anything else is dropped.
export function reportExtras(r) {
  const out = {};
  if (PROBLEMS.includes(r.problem)) out.problem = r.problem;
  if (typeof r.spokenLanguage === "string" && /^[a-z]{2,3}(?:\+[a-z]{2,3})?$|^(?:mixed|other)$/.test(r.spokenLanguage)) out.spokenLanguage = r.spokenLanguage;
  if (typeof r.summary === "string" && r.summary.trim()) out.summary = plainText(r.summary).slice(0, 2000);
  if (r.diagnostics && typeof r.diagnostics === "object" && !Array.isArray(r.diagnostics)) {
    const text = JSON.stringify(r.diagnostics);
    if (text.length <= MAX_DIAGNOSTICS) out.diagnostics = r.diagnostics;
    else out.diagnosticsDropped = text.length;
  }
  if (typeof r.captionText === "string" && r.captionText.trim()) out.captionText = plainText(r.captionText).slice(0, 3000);
  return out;
}

// Multi-line text without control characters other than line breaks.
function plainText(value) {
  return String(value).replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f]/g, " ");
}

function reportValue(value) {
  if (typeof value !== "string" && !(typeof value === "number" && Number.isFinite(value))) return "?";
  return String(value).replace(/[\u0000-\u001f\u007f-\u009f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120) || "?";
}

// E-mail the report to the business mailbox through Resend (RESEND_API_KEY
// secret). Never fails the submit: the report is already stored.
export async function notify(env, r, fetchImpl = fetch) {
  if (!env.RESEND_API_KEY) return false;
  const bug = r.kind === "bug";
  const app = r.app && typeof r.app === "object" ? r.app : {};
  const host = app.hostApp === "after-effects"
    ? `After Effects ${reportValue(app.afterEffects)}`
    : `Premiere ${reportValue(app.premiere)}`;
  const versions = `Captions Gen ${reportValue(app.panel)} / engine ${reportValue(app.engine)} / ${host} / ${reportValue(app.os)} / ${app.licensed ? "licensed" : "free"}`;
  // Newer engines: the summary first, so the cause is visible without
  // scrolling. Older panels keep the original layout.
  const lines = bug && r.summary ? [
    "=== Summary ===",
    r.summary,
    "",
    "=== Message ===",
    r.message,
    "",
    `From: ${r.email || "(no email given)"}`,
    versions,
  ] : [
    r.message,
    "",
    `From: ${r.email || "(no email given)"}`,
    versions,
  ];
  if (bug && r.captionText) lines.push("", "--- caption text (the user chose to include it) ---", r.captionText);
  if (bug && r.diagnosticsDropped) lines.push("", `(diagnostics block of ${r.diagnosticsDropped} characters was too large to store)`);
  if (bug && r.log) lines.push("", "--- stored report log excerpt (up to 20,000 characters) ---", r.log);
  try {
    const res = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({
        from: env.MAIL_FROM || "Captions Gen reports <onboarding@resend.dev>",
        to: [env.MAIL_TO || "business@captionsgen.com"],
        ...(r.email ? { reply_to: r.email } : {}),
        subject: `[Captions Gen ${bug ? "bug" : "feature"}${bug && r.problem ? ` · ${r.problem.replace("-", " ")}` : ""}${bug && r.spokenLanguage ? ` · ${r.spokenLanguage}` : ""}] ${r.message.replace(/\s+/g, " ").slice(0, 70)}`,
        text: lines.join("\n"),
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function list(request, env) {
  const auth = request.headers.get("authorization") || "";
  if (!env.ADMIN_TOKEN || auth !== `Bearer ${env.ADMIN_TOKEN}`) return json({ ok: false, error: "unauthorized" }, 401);
  const keys = (await env.REPORTS.list({ prefix: "report:", limit: 100 })).keys.map((k) => k.name).sort().reverse();
  const reports = [];
  for (const name of keys) reports.push({ id: name, ...JSON.parse((await env.REPORTS.get(name)) || "{}") });
  return json({ ok: true, reports });
}
