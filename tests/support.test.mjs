import { test } from "node:test";
import assert from "node:assert/strict";
import { buildSupportMail, createRateLimit, safeFileName, LIMITS } from "../docs/api/_support.js";

const opts = { to: "support@lingora.club", from: { name: "Lingora support form", address: "support@lingora.club" }, now: new Date("2026-12-06T12:00:00Z") };
const b64 = (s) => Buffer.from(s).toString("base64");
const ok = (extra = {}) => ({ email: "guest@example.com", subject: "Hello", message: "Something broke", ...extra });

test("support mail: a guest message goes to support, with the guest as reply address", () => {
  const { mail, error } = buildSupportMail(ok({ name: "Ana", lang: "it", course: "Patente B" }), null, opts);
  assert.equal(error, undefined);
  assert.equal(mail.to, "support@lingora.club");
  assert.equal(mail.replyTo, "guest@example.com");
  assert.equal(mail.subject, "[Lingora support] Hello");
  assert.match(mail.text, /^Something broke/);
  assert.match(mail.text, /From: Ana <guest@example.com>/);
  assert.match(mail.text, /not logged in \(guest\)/);
  assert.match(mail.text, /Course: Patente B/);
});

test("support mail: a logged-in user's account email wins over the typed one", () => {
  const { mail } = buildSupportMail(ok({ email: "someone-else@example.com" }), { id: "u1", email: "real@example.com" }, opts);
  assert.equal(mail.replyTo, "real@example.com");
  assert.match(mail.text, /Account: real@example.com \(id u1\)/);
});

test("support mail: required fields and bad input", () => {
  assert.equal(buildSupportMail(null, null, opts).error, "bad_request");
  assert.equal(buildSupportMail(ok({ subject: "  " }), null, opts).error, "subject");
  assert.equal(buildSupportMail(ok({ message: "" }), null, opts).error, "message");
  assert.equal(buildSupportMail(ok({ email: "not-an-email" }), null, opts).error, "email");
  assert.equal(buildSupportMail(ok({ website: "http://spam" }), null, opts).error, "spam");
  // Line breaks can't sneak into the subject (no extra mail headers).
  assert.equal(buildSupportMail(ok({ subject: "Hi\r\nBcc: x@y.z" }), null, opts).mail.subject, "[Lingora support] Hi Bcc: x@y.z");
  assert.equal(buildSupportMail(ok({ subject: "x".repeat(400) }), null, opts).mail.subject.length, "[Lingora support] ".length + LIMITS.subject);
});

test("support mail: attachments are checked for count, type and total size", () => {
  const file = (name, type, data = "hello") => ({ name, type, data: b64(data) });
  const { mail } = buildSupportMail(ok({ attachments: [file("shot.png", "image/png"), file("notes.txt", "text/plain")] }), null, opts);
  assert.equal(mail.attachments.length, 2);
  assert.equal(mail.attachments[0].content.toString(), "hello");
  assert.equal(buildSupportMail(ok({ attachments: [1, 2, 3, 4].map((i) => file(`${i}.png`, "image/png")) }), null, opts).error, "too_many");
  assert.equal(buildSupportMail(ok({ attachments: [file("run.exe", "application/x-msdownload")] }), null, opts).error, "file_type");
  assert.equal(buildSupportMail(ok({ attachments: [file("a.png", "image/png", "")] }), null, opts).error, "file_type");
  const big = "x".repeat(LIMITS.totalBytes / 2 + 10);
  assert.equal(buildSupportMail(ok({ attachments: [file("a.png", "image/png", big), file("b.png", "image/png", big)] }), null, opts).error, "too_big");
});

test("support mail: file names are made safe", () => {
  assert.equal(safeFileName("../../etc/passwd"), "_.._etc_passwd");
  assert.equal(safeFileName("my photo.png"), "my photo.png");
  assert.equal(safeFileName(""), "file");
});

test("rate limit: 5 messages per 10 minutes from one address", () => {
  const allow = createRateLimit();
  for (let i = 0; i < 5; i++) assert.equal(allow("1.2.3.4", 1000 + i), true);
  assert.equal(allow("1.2.3.4", 2000), false);
  assert.equal(allow("5.6.7.8", 2000), true);
  assert.equal(allow("1.2.3.4", 1000 + 10 * 60 * 1000 + 1), true);
});
