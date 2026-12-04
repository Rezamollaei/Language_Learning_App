// Mistake bank and spaced repetition for flashcards and statements. Pure functions on data.patente.

export const CLEAR_AFTER = 2; // a wrong statement leaves the mistake bank after 2 correct answers in a row
const BOX_DAYS = [0, 1, 3, 7, 14, 30, 60]; // Leitner boxes: days until the next review
const DAY = 86400000;

// Record one answer to a statement: wrong answers enter the mistake bank, right ones count towards leaving it.
export function recordAnswer(p, questionId, ok, t = Date.now()) {
  const m = p.mistakes[questionId];
  if (!ok) p.mistakes[questionId] = { c: 0, t };
  else if (m && m.c < CLEAR_AFTER) p.mistakes[questionId] = { c: m.c + 1, t };
  reviewItem(p, "q:" + questionId, ok, t);
}

export const mistakeIds = (p) => Object.entries(p.mistakes || {}).filter(([, m]) => m.c < CLEAR_AFTER).map(([id]) => id);

// Spaced repetition: right → next box (longer wait), wrong → back to the first box.
export function reviewItem(p, itemId, ok, t = Date.now()) {
  const r = p.review[itemId] || { box: 0 };
  const box = ok ? Math.min(r.box + 1, BOX_DAYS.length - 1) : 0;
  p.review[itemId] = { box, due: t + BOX_DAYS[box] * DAY, t };
}

export const dueItems = (p, t = Date.now()) =>
  Object.entries(p.review || {}).filter(([, r]) => r.due <= t).sort((a, b) => a[1].due - b[1].due).map(([id]) => id);
