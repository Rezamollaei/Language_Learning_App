// Checks a support-form message and turns it into an email. No network or mail code here,
// so the tests can run it in Node. The Vercel function (api/support.js) does the sending.
// Files starting with "_" in api/ are not web addresses on Vercel.

export const LIMITS = {
  subject: 150,
  message: 5000,
  files: 3,
  totalBytes: 3 * 1024 * 1024 // Vercel accepts at most 4.5 MB per request; base64 makes files ~33% bigger
};

// What people may attach: pictures, PDFs and plain text.
export const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/gif", "image/webp", "image/heic", "image/heif", "application/pdf", "text/plain"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clean = (s, max) => String(s ?? "").replace(/\r\n?/g, "\n").trim().slice(0, max);
const oneLine = (s, max) => clean(s, max).replace(/\s+/g, " ");
export const safeFileName = (name) =>
  String(name || "file").replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_").replace(/^\.+/, "").slice(0, 100) || "file";

// Returns { error } or { mail } where mail has subject, text, replyTo and attachments (as Buffers).
// `account` is the logged-in user ({ id, email }) when the request carried a valid login, else null.
export function buildSupportMail(body, account, { to, from, now = new Date() } = {}) {
  if (!body || typeof body !== "object") return { error: "bad_request" };
  if (body.website) return { error: "spam" }; // a hidden field only bots fill in

  const subject = oneLine(body.subject, LIMITS.subject);
  const message = clean(body.message, LIMITS.message);
  const replyTo = account?.email || oneLine(body.email, 200);
  if (!subject) return { error: "subject" };
  if (!message) return { error: "message" };
  if (!EMAIL_RE.test(replyTo)) return { error: "email" };

  const files = Array.isArray(body.attachments) ? body.attachments : [];
  if (files.length > LIMITS.files) return { error: "too_many" };
  let total = 0;
  const attachments = [];
  for (const f of files) {
    const type = String(f?.type || "").toLowerCase();
    if (!ALLOWED_TYPES.includes(type)) return { error: "file_type" };
    const content = Buffer.from(String(f?.data || ""), "base64");
    if (!content.length) return { error: "file_type" };
    total += content.length;
    if (total > LIMITS.totalBytes) return { error: "too_big" };
    attachments.push({ filename: safeFileName(f.name), content, contentType: type });
  }

  const name = oneLine(body.name, 80);
  const details = [
    `From: ${name ? `${name} <${replyTo}>` : replyTo}`,
    `Account: ${account ? `${account.email} (id ${account.id})` : "not logged in (guest)"}`,
    body.lang ? `App language: ${oneLine(body.lang, 10)}` : null,
    body.course ? `Course: ${oneLine(body.course, 40)}` : null,
    body.agent ? `Browser: ${oneLine(body.agent, 300)}` : null,
    `Sent: ${now.toISOString()}`
  ].filter(Boolean);

  return {
    mail: {
      from,
      to,
      replyTo,
      subject: `[Lingora support] ${subject}`,
      text: `${message}\n\n-----\n${details.join("\n")}\n`,
      attachments
    }
  };
}

// A very small guard against someone sending many messages in a row from one address.
// (It only lives as long as one server instance, so it is a speed bump, not a wall.)
export function createRateLimit({ max = 5, windowMs = 10 * 60 * 1000 } = {}) {
  const hits = new Map();
  return (key, now = Date.now()) => {
    const list = (hits.get(key) || []).filter((t) => now - t < windowMs);
    if (list.length >= max) { hits.set(key, list); return false; }
    list.push(now);
    hits.set(key, list);
    return true;
  };
}
