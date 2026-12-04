// Exam sheets: building them, scoring them and timing them. No screen code here, so it can be tested with `node --test`.
import { EXAM } from "./exam-config.js";

// A small seeded random generator, so tests (and replays) can reproduce a sheet.
export function rng(seed = Date.now()) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

function shuffled(list, rand) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const active = (q) => q && q.status !== "withdrawn";

// How many statements each topic contributes to a full exam sheet.
export function topicPlan(topics, config = EXAM) {
  const w = config.topicWeights;
  const plan = {};
  for (const t of topics) plan[t] = w.double.includes(t) ? 2 : w.default;
  return plan;
}

// Full exam: `config.questions` statements following the topic plan, no duplicates, random order.
// If a topic has too few statements, the rest of the sheet is filled from other topics (and `short` says so).
export function generateExam(bank, { config = EXAM, rand = rng(), topics } = {}) {
  const pool = bank.filter(active);
  const byTopic = {};
  for (const q of pool) (byTopic[q.topic] ||= []).push(q);
  const list = topics || Object.keys(byTopic).map(Number).sort((a, b) => a - b);
  const plan = topicPlan(list, config);
  const chosen = new Map();
  let short = 0;
  for (const t of list) {
    const want = plan[t];
    const picked = shuffled(byTopic[t] || [], rand).slice(0, want);
    short += want - picked.length;
    for (const q of picked) chosen.set(q.id, q);
  }
  // Top up (or trim) to exactly `config.questions`.
  const rest = shuffled(pool.filter((q) => !chosen.has(q.id)), rand);
  while (chosen.size < config.questions && rest.length) { const q = rest.pop(); chosen.set(q.id, q); }
  let sheet = shuffled([...chosen.values()], rand);
  if (sheet.length > config.questions) sheet = sheet.slice(0, config.questions);
  return { questions: sheet, short, complete: sheet.length === config.questions };
}

// Season test: `count` statements from that season only, spread over its lessons.
export function generateSeasonTest(bank, season, { count, rand = rng() } = {}) {
  const pool = bank.filter((q) => active(q) && q.season === season);
  const byLesson = {};
  for (const q of shuffled(pool, rand)) (byLesson[q.lesson] ||= []).push(q);
  const lessons = Object.values(byLesson);
  const out = [];
  // Round-robin over the lessons, so every lesson is represented.
  for (let i = 0; out.length < Math.min(count, pool.length); i++) {
    const l = lessons[i % lessons.length];
    if (l.length) out.push(l.pop());
  }
  return shuffled(out, rand);
}

// Practice set from chosen statements (weak topics, mistake bank…): no duplicates, random order.
export function practiceSet(bank, ids, count, rand = rng()) {
  const wanted = new Set(ids);
  return shuffled(bank.filter((q) => active(q) && wanted.has(q.id)), rand).slice(0, count);
}

// answers: { questionId: true | false } (missing = not answered).
export function scoreSheet(questions, answers, { maxErrors = EXAM.maxErrors, blankIsError = EXAM.blankIsError } = {}) {
  let errors = 0, blank = 0;
  const perTopic = {};
  const rows = questions.map((q) => {
    const given = answers[q.id];
    const answered = given === true || given === false;
    const ok = answered && given === q.answer;
    if (!answered) blank++;
    if (!ok && (answered || blankIsError)) errors++;
    const t = (perTopic[q.topic] ||= [0, 0]);
    t[1]++;
    if (ok) t[0]++;
    return { id: q.id, given: answered ? given : null, ok };
  });
  return { total: questions.length, errors, blank, passed: errors <= maxErrors, perTopic, rows };
}

// Countdown that ends by itself. `now` and `schedule` can be replaced in tests.
export function createCountdown(seconds, { onTick = () => {}, onEnd = () => {}, now = () => Date.now(), schedule = (fn) => setInterval(fn, 250), cancel = clearInterval } = {}) {
  const endsAt = now() + seconds * 1000;
  let timer = null, done = false, lastShown = null;
  const left = () => Math.max(0, Math.ceil((endsAt - now()) / 1000));
  const check = () => {
    if (done) return;
    const s = left();
    if (s !== lastShown) { lastShown = s; onTick(s); }
    if (s <= 0) { stop(); onEnd(); }
  };
  const stop = () => { done = true; if (timer !== null) cancel(timer); timer = null; };
  timer = schedule(check);
  check();
  return { left, stop, check, get done() { return done; } };
}

export const formatClock = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
