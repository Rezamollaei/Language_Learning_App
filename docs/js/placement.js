// Adaptive placement test: grammar questions, with a vocabulary question as every third question.
// Every right answer moves the next question one level up, every wrong answer one level down,
// so the test settles around the learner's real level. The result is the highest level where the
// learner answered at least 2 questions and at least 60% of them right.
// This file has no browser code, so the tests can run it in Node.

import { GRAMMAR, VOCAB } from "./placement-bank.js";

export const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
export const TEST_LENGTH = 16; // most questions a test asks
const MIN_LENGTH = 10;         // the test may end early only after this many

function shuffled(list, rand) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function parseQuestion(line) {
  const [q, answer, ...wrong] = line.split("|");
  return { q, answer, wrong };
}

export function createPlacement(lang, startLevel = 0, { grammar = GRAMMAR, vocab = VOCAB, rand = Math.random } = {}) {
  const top = LEVELS.length - 1;
  const banks = { grammar: grammar[lang] || grammar.en, vocab: vocab[lang] || vocab.en };
  let level = Math.max(0, Math.min(top, startLevel));
  let asked = 0, done = false;
  const seen = LEVELS.map(() => 0);
  const right = LEVELS.map(() => 0);
  const history = []; // [level, ok] per answer
  const unused = { grammar: [], vocab: [] };
  let made = 0;

  function question(lv) {
    const kind = made++ % 3 === 2 ? "vocab" : "grammar";
    const pool = unused[kind];
    if (!pool[lv]?.length) pool[lv] = shuffled(banks[kind][LEVELS[lv]], rand);
    const { q, answer, wrong } = parseQuestion(pool[lv].pop());
    return { type: "grammar", kind, q, answer, options: shuffled([answer, ...wrong], rand), level: LEVELS[lv] };
  }

  function result() {
    for (let lv = top; lv >= 0; lv--) if (right[lv] >= 2 && right[lv] / seen[lv] >= 0.6) return lv;
    return -1;
  }

  function finished() {
    if (asked >= TEST_LENGTH) return true;
    if (asked < MIN_LENGTH) return false;
    // Clearly above C2 level: 3 or more right at C2 with at most one mistake there.
    if (right[top] >= 3 && seen[top] - right[top] <= 1) return true;
    // Clearly a beginner: the last 4 answers were all wrong at A1.
    const last = history.slice(-4);
    return last.length === 4 && last.every(([lv, ok]) => lv === 0 && !ok);
  }

  return {
    first: () => question(level),
    next(answer) {
      if (done) return null;
      const ok = Boolean(answer.ok);
      asked++;
      seen[level]++;
      if (ok) right[level]++;
      history.push([level, ok]);
      if (finished()) { done = true; return null; }
      level = ok ? Math.min(top, level + 1) : Math.max(0, level - 1);
      return question(level);
    },
    result, // -1 = Pre-A1, 0 = A1 … 5 = C2
    progress: () => (done ? 1 : asked / TEST_LENGTH),
    currentLevel: () => LEVELS[level]
  };
}
