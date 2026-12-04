import { test } from "node:test";
import assert from "node:assert/strict";
import { emptyPatente, mergePatente, MAX_FULL_SHEETS } from "../../docs/js/patente/progress.js";

test("merge: missing copies", () => {
  const p = emptyPatente();
  assert.equal(mergePatente(p, null), p);
  assert.equal(mergePatente(null, p), p);
  assert.equal(mergePatente(null, null), null);
});

test("merge: lessons, seasons and attempts from both devices are kept", () => {
  const phone = emptyPatente(), pc = emptyPatente();
  phone.lessons = { a: { done: true, quizBest: 60 } };
  pc.lessons = { a: { done: false, quizBest: 90 }, b: { done: true, quizBest: 100 } };
  phone.seasons = { s01: { passed: false, best: 4 } };
  pc.seasons = { s01: { passed: true, best: 2 } };
  phone.attempts = [{ id: "x", at: "2026-01-02" }];
  pc.attempts = [{ id: "y", at: "2026-01-01" }, { id: "x", at: "2026-01-02" }];
  const m = mergePatente(phone, pc);
  assert.deepEqual(m.lessons.a, { done: true, quizBest: 90 });
  assert.ok(m.lessons.b.done);
  assert.deepEqual(m.seasons.s01, { passed: true, best: 2 });
  assert.deepEqual(m.attempts.map((a) => a.id), ["y", "x"]);
});

test("merge: newer mistake-bank and review entries win; settings come from the main copy", () => {
  const main = emptyPatente(), other = emptyPatente();
  main.mistakes = { q1: { c: 2, t: 20 }, q2: { c: 0, t: 5 } };
  other.mistakes = { q1: { c: 0, t: 10 }, q2: { c: 1, t: 9 }, q3: { c: 0, t: 1 } };
  main.settings.mode = "it";
  other.settings.mode = "fa";
  other.settings.examDate = "2027-01-15";
  const m = mergePatente(main, other);
  assert.deepEqual(m.mistakes, { q1: { c: 2, t: 20 }, q2: { c: 1, t: 9 }, q3: { c: 0, t: 1 } });
  assert.equal(m.settings.mode, "it");
});

test("merge: XP, streak and badges", () => {
  const a = { ...emptyPatente(), xp: 50, streak: 3, lastDay: "2026-03-02", badges: ["first"] };
  const b = { ...emptyPatente(), xp: 80, streak: 9, lastDay: "2026-02-20", badges: ["exam"] };
  const m = mergePatente(a, b);
  assert.equal(m.xp, 80);
  assert.equal(m.streak, 3, "streak of the device used last");
  assert.deepEqual(m.badges.sort(), ["exam", "first"]);
});

test("merge: only the newest attempts keep their full answer sheet", () => {
  const a = emptyPatente();
  a.attempts = Array.from({ length: MAX_FULL_SHEETS + 5 }, (_, i) => ({ id: "a" + i, at: String(1000 + i), sheet: [["q", true]] }));
  const m = mergePatente(a, emptyPatente());
  assert.equal(m.attempts.length, MAX_FULL_SHEETS + 5);
  assert.equal(m.attempts.filter((x) => x.sheet).length, MAX_FULL_SHEETS);
  assert.ok(!m.attempts[0].sheet && m.attempts.at(-1).sheet);
  assert.ok(a.attempts[0].sheet, "the input is not changed");
});
