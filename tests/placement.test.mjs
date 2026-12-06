import { test } from "node:test";
import assert from "node:assert/strict";
import { GRAMMAR, VOCAB } from "../docs/js/placement-bank.js";
import { createPlacement, parseQuestion, LEVELS, TEST_LENGTH } from "../docs/js/placement.js";
import { LANGUAGE_CODES } from "../docs/js/languages.js";

for (const [name, BANK, min] of [["grammar", GRAMMAR, 8], ["vocabulary", VOCAB, 5]]) test(`${name} bank: every language has at least ${min} well-formed questions per level`, () => {
  for (const code of LANGUAGE_CODES) {
    assert.ok(BANK[code], `missing language ${code}`);
    for (const lv of LEVELS) {
      const list = BANK[code][lv];
      assert.ok(list?.length >= min, `${code} ${lv} has ${list?.length} questions`);
      assert.equal(new Set(list.map((l) => parseQuestion(l).q)).size, list.length, `${code} ${lv} repeats a sentence`);
      for (const line of list) {
        const { q, answer, wrong } = parseQuestion(line);
        assert.equal(q.split("___").length, 2, `one blank: ${line}`);
        assert.equal(wrong.length, 3, `3 wrong options: ${line}`);
        const all = [answer, ...wrong].map((o) => o.trim());
        assert.ok(all.every(Boolean), `empty option: ${line}`);
        assert.equal(new Set(all).size, 4, `options must differ: ${line}`);
      }
    }
  }
});

// A simulated learner who answers right at or below `level` (index), wrong above it.
function run(level, start = 0, lang = "en") {
  const t = createPlacement(lang, start);
  let q = t.first(), n = 0;
  const levelsAsked = [];
  while (q) {
    n++;
    levelsAsked.push(LEVELS.indexOf(q.level));
    assert.ok(q.options.includes(q.answer));
    q = t.next({ ok: LEVELS.indexOf(q.level) <= level });
  }
  return { result: t.result(), n, levelsAsked, progress: t.progress() };
}

test("placement: finds the learner's level from any starting point", () => {
  for (let level = -1; level < LEVELS.length; level++) {
    for (let start = 0; start <= 3; start++) {
      const r = run(level, start);
      assert.equal(r.result, level, `level ${level} from start ${start}`);
      assert.ok(r.n >= 10 && r.n <= TEST_LENGTH, `asked ${r.n}`);
      assert.equal(r.progress, 1);
    }
  }
});

test("placement: harder after a right answer, easier after a wrong one", () => {
  const t = createPlacement("it", 2);
  let q = t.first();
  assert.equal(q.level, "B1");
  q = t.next({ ok: true });
  assert.equal(q.level, "B2");
  q = t.next({ ok: false });
  assert.equal(q.level, "B1");
  q = t.next({ ok: false });
  assert.equal(q.level, "A2");
});

test("placement: no question repeats within one test", () => {
  for (const code of LANGUAGE_CODES) {
    const t = createPlacement(code, 0);
    const seen = new Set();
    let q = t.first(), i = 0;
    while (q) {
      assert.ok(!seen.has(q.q), `${code} repeated: ${q.q}`);
      seen.add(q.q);
      q = t.next({ ok: i++ % 3 !== 2 });
    }
  }
});

test("placement: every third question is a vocabulary question", () => {
  const t = createPlacement("de", 1);
  const kinds = [];
  let q = t.first(), i = 0;
  while (q) { kinds.push(q.kind); q = t.next({ ok: i++ % 2 === 0 }); }
  kinds.forEach((k, i) => assert.equal(k, i % 3 === 2 ? "vocab" : "grammar"));
});
