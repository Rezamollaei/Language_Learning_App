// node --test tests/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { rng, topicPlan, generateExam, generateSeasonTest, practiceSet, scoreSheet, createCountdown, formatClock } from "../../docs/js/patente/exam.js";
import { EXAM } from "../../docs/js/patente/exam-config.js";

// A made-up bank: `perTopic` statements for each topic, half true, half false.
function makeBank(topics, perTopic) {
  const bank = [];
  for (const t of topics) for (let i = 0; i < perTopic; i++) {
    bank.push({ id: `t${t}-${i}`, topic: t, season: t, lesson: `s${t}-l${(i % 3) + 1}`, answer: i % 2 === 0, status: "active" });
  }
  return bank;
}
const ALL = Array.from({ length: 25 }, (_, i) => i + 1);
const unique = (list) => new Set(list.map((q) => q.id)).size === list.length;

test("exam sheet: 30 statements, no duplicates, topic plan respected", () => {
  const bank = makeBank(ALL, 10);
  const { questions, short, complete } = generateExam(bank, { rand: rng(42) });
  assert.equal(questions.length, EXAM.questions);
  assert.equal(short, 0);
  assert.ok(complete);
  assert.ok(unique(questions));
  const plan = topicPlan(ALL);
  const sum = Object.values(plan).reduce((a, b) => a + b, 0);
  assert.equal(sum, 30, "the default plan adds up to 30");
  for (const t of ALL) assert.equal(questions.filter((q) => q.topic === t).length, plan[t], `topic ${t}`);
});

test("exam sheet: same seed, same sheet; different seed, different order", () => {
  const bank = makeBank(ALL, 10);
  const a = generateExam(bank, { rand: rng(7) }).questions.map((q) => q.id);
  const b = generateExam(bank, { rand: rng(7) }).questions.map((q) => q.id);
  const c = generateExam(bank, { rand: rng(8) }).questions.map((q) => q.id);
  assert.deepEqual(a, b);
  assert.notDeepEqual(a, c);
});

test("exam sheet: a topic with too few statements is topped up from the others", () => {
  const bank = makeBank(ALL.filter((t) => t !== 12), 10).concat(makeBank([12], 1)); // topic 12 should give 2
  const { questions, short, complete } = generateExam(bank, { rand: rng(1) });
  assert.equal(short, 1);
  assert.equal(questions.length, 30);
  assert.ok(complete);
  assert.ok(unique(questions));
});

test("exam sheet: a bank smaller than 30 gives every statement once and says it is incomplete", () => {
  const bank = makeBank([1, 2], 5);
  const { questions, complete } = generateExam(bank, { rand: rng(3) });
  assert.equal(questions.length, 10);
  assert.equal(complete, false);
  assert.ok(unique(questions));
});

test("exam sheet: withdrawn statements are never used", () => {
  const bank = makeBank(ALL, 2).map((q, i) => (i % 2 ? { ...q, status: "withdrawn" } : q));
  const { questions } = generateExam(bank, { rand: rng(5) });
  assert.ok(questions.every((q) => q.status !== "withdrawn"));
  assert.equal(questions.length, 25);
});

test("exam sheet: topic weights come from the settings", () => {
  const config = { ...EXAM, questions: 25, topicWeights: { confirmed: false, default: 1, double: [] } };
  const { questions } = generateExam(makeBank(ALL, 4), { config, rand: rng(9) });
  for (const t of ALL) assert.equal(questions.filter((q) => q.topic === t).length, 1);
});

test("season test: only that season, every lesson represented, no duplicates", () => {
  const bank = makeBank([1, 2], 30);
  const sheet = generateSeasonTest(bank, 1, { count: 20, rand: rng(11) });
  assert.equal(sheet.length, 20);
  assert.ok(sheet.every((q) => q.season === 1));
  assert.ok(unique(sheet));
  assert.equal(new Set(sheet.map((q) => q.lesson)).size, 3);
});

test("season test: never more statements than the season has", () => {
  const sheet = generateSeasonTest(makeBank([3], 6), 3, { count: 20, rand: rng(2) });
  assert.equal(sheet.length, 6);
});

test("season test with the real Season 1 statements", () => {
  const { questions } = JSON.parse(readFileSync(new URL("../../docs/data/patente/questions/t01.json", import.meta.url), "utf8"));
  const sheet = generateSeasonTest(questions, 1, { count: 20, rand: rng(123) });
  assert.equal(sheet.length, 20);
  assert.ok(unique(sheet));
  assert.equal(new Set(sheet.map((q) => q.lesson)).size, 10, "all 10 lessons appear");
});

test("practice set: only the chosen ids, at most `count`", () => {
  const bank = makeBank([1], 10);
  const set = practiceSet(bank, ["t1-1", "t1-2", "t1-3", "nope"], 2, rng(4));
  assert.equal(set.length, 2);
  assert.ok(set.every((q) => ["t1-1", "t1-2", "t1-3"].includes(q.id)));
});

test("scoring: unanswered statements count as errors, pass with at most 3 errors", () => {
  const qs = makeBank([1, 2], 15).slice(0, 30);
  const answers = {};
  qs.forEach((q) => (answers[q.id] = q.answer));
  assert.equal(scoreSheet(qs, answers).errors, 0);
  assert.ok(scoreSheet(qs, answers).passed);

  delete answers[qs[0].id]; // blank
  answers[qs[1].id] = !qs[1].answer; // wrong
  answers[qs[2].id] = !qs[2].answer; // wrong
  let r = scoreSheet(qs, answers);
  assert.equal(r.errors, 3);
  assert.equal(r.blank, 1);
  assert.ok(r.passed, "3 errors still passes");

  answers[qs[3].id] = !qs[3].answer;
  r = scoreSheet(qs, answers);
  assert.equal(r.errors, 4);
  assert.equal(r.passed, false, "4 errors fails");
});

test("scoring: blanks can be configured not to count", () => {
  const qs = makeBank([1], 5);
  const r = scoreSheet(qs, {}, { blankIsError: false, maxErrors: 3 });
  assert.equal(r.errors, 0);
  assert.equal(r.blank, 5);
});

test("scoring: per-topic results and rows", () => {
  const qs = makeBank([1, 2], 2);
  const answers = { [qs[0].id]: qs[0].answer, [qs[2].id]: !qs[2].answer };
  const r = scoreSheet(qs, answers);
  assert.deepEqual(r.perTopic, { 1: [1, 2], 2: [0, 2] });
  assert.deepEqual(r.rows.map((x) => x.given), [qs[0].answer, null, !qs[2].answer, null]);
});

// A fake clock: time only moves when the test says so.
function fakeClock() {
  let t = 0, fn = null;
  return {
    now: () => t,
    schedule: (f) => { fn = f; return 1; },
    cancel: () => { fn = null; },
    advance(ms) { t += ms; fn?.(); },
    get running() { return fn !== null; }
  };
}

test("countdown: ticks each second and hands in by itself at 0", () => {
  const clock = fakeClock();
  const ticks = [];
  let ended = 0;
  const cd = createCountdown(1200, { onTick: (s) => ticks.push(s), onEnd: () => ended++, ...clock });
  assert.equal(ticks[0], 1200);
  clock.advance(1000);
  assert.equal(cd.left(), 1199);
  clock.advance(1199 * 1000 - 1);
  assert.equal(ended, 0, "not before the time is up");
  clock.advance(1);
  assert.equal(ended, 1, "auto-submit at 0");
  assert.equal(ticks.at(-1), 0);
  assert.ok(cd.done);
  assert.equal(clock.running, false, "timer cleared");
  clock.advance(5000);
  assert.equal(ended, 1, "ends only once");
});

test("countdown: stopping (handing in early) cancels the auto-submit", () => {
  const clock = fakeClock();
  let ended = 0;
  const cd = createCountdown(60, { onEnd: () => ended++, ...clock });
  clock.advance(30000);
  cd.stop();
  clock.advance(60000);
  cd.check();
  assert.equal(ended, 0);
});

test("countdown: a sleeping tab that wakes after the deadline submits at once", () => {
  const clock = fakeClock();
  let ended = 0;
  createCountdown(900, { onEnd: () => ended++, ...clock });
  clock.advance(3600 * 1000);
  assert.equal(ended, 1);
});

test("clock format", () => {
  assert.equal(formatClock(1200), "20:00");
  assert.equal(formatClock(65), "01:05");
  assert.equal(formatClock(0), "00:00");
});
