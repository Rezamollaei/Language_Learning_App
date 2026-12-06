// POST /api/support — sends a message from the Support page to support@lingora.club.
// Runs on Vercel as a serverless function. It sends through the PrivateEmail mailbox, using
// these Environment Variables (Vercel → Project → Settings → Environment Variables):
//   SMTP_USER   the mailbox, e.g. support@lingora.club       (required)
//   SMTP_PASS   that mailbox's password                       (required, never put it in the code)
//   SMTP_HOST   default mail.privateemail.com
//   SMTP_PORT   default 465
//   SUPPORT_TO  where messages go, default SMTP_USER
// Messages always go to the support address only, so the form can't be used to email anyone else.

import nodemailer from "nodemailer";
import { buildSupportMail, createRateLimit } from "./_support.js";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "../js/config.js";

const allowed = createRateLimit();

// The logged-in user, checked with Supabase (so the reply address can't be faked), or null.
async function accountFrom(req) {
  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!token || !SUPABASE_URL) return null;
  try {
    const r = await fetch(`${SUPABASE_URL}/auth/v1/user`, { headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` } });
    if (!r.ok) return null;
    const u = await r.json();
    return u?.email ? { id: u.id, email: u.email } : null;
  } catch { return null; }
}

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") return JSON.parse(req.body);
  const chunks = [];
  for await (const c of req) chunks.push(c);
  return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
}

export default async function handler(req, res) {
  const reply = (status, data) => res.status(status).json(data);
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return reply(405, { error: "method" }); }
  const { SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_USER || !SMTP_PASS) return reply(503, { error: "not_configured" });

  const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "?").split(",")[0].trim();
  if (!allowed(ip)) return reply(429, { error: "rate_limit" });

  let body;
  try { body = await readBody(req); } catch { return reply(400, { error: "bad_request" }); }

  const to = process.env.SUPPORT_TO || SMTP_USER;
  const { error, mail } = buildSupportMail(body, await accountFrom(req), { to, from: { name: "Lingora support form", address: SMTP_USER } });
  if (error) return reply(error === "spam" ? 200 : 400, error === "spam" ? { ok: true } : { error });

  try {
    const port = Number(process.env.SMTP_PORT || 465);
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "mail.privateemail.com",
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS }
    });
    await transport.sendMail(mail);
    return reply(200, { ok: true });
  } catch (err) {
    console.error("Support email failed", err?.message);
    return reply(502, { error: "send_failed" });
  }
}
