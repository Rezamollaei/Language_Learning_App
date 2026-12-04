import { test } from "node:test";
import assert from "node:assert/strict";
import { emptyPatente } from "../../docs/js/patente/progress.js";
import { recordAnswer, mistakeIds, reviewItem, dueItems, CLEAR_AFTER } from "../../docs/js/patente/srs.js";

const DAY = 86400000;

test("mistake bank: a wrong answer enters, 2 right answers in a row clear it", () => {
  assert.equal(CLEAR_AFTER, 2);
  const p = emptyPatente();
  recordAnswer(p, "q1", false, 1);
  assert.deepEqual(mistakeIds(p), ["q1"]);
  recordAnswer(p, "q1", true, 2);
  assert.deepEqual(mistakeIds(p), ["q1"], "one right answer is not enough");
  recordAnswer(p, "q1", false, 3);
  recordAnswer(p, "q1", true, 4);
  assert.deepEqual(mistakeIds(p), ["q1"], "a wrong answer starts the count again");
  recordAnswer(p, "q1", true, 5);
  assert.deepEqual(mistakeIds(p), []);
});

test("mistake bank: right answers to statements never missed add nothing", () => {
  const p = emptyPatente();
  recordAnswer(p, "q9", true, 1);
  assert.deepEqual(p.mistakes, {});
});

test("spaced repetition: right moves to a later box, wrong goes back to the start", () => {
  const p = emptyPatente();
  reviewItem(p, "g:strada", true, 0);
  assert.equal(p.review["g:strada"].due, 1 * DAY);
  reviewItem(p, "g:strada", true, 0);
  assert.equal(p.review["g:strada"].due, 3 * DAY);
  reviewItem(p, "g:strada", false, 10);
  assert.deepEqual(p.review["g:strada"], { box: 0, due: 10, t: 10 });
});

test("spaced repetition: due items, oldest first", () => {
  const p = emptyPatente();
  reviewItem(p, "a", true, 0); // due day 1
  reviewItem(p, "b", false, 5); // due now (5)
  reviewItem(p, "c", true, 0); reviewItem(p, "c", true, 0); // due day 3
  assert.deepEqual(dueItems(p, 2 * DAY), ["b", "a"]);
  assert.deepEqual(dueItems(p, 0), []);
});
