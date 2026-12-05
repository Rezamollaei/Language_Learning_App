// The learner's Patente progress, stored inside the same profile data as the language course
// (data.patente). Pure functions only, so they can be tested and used by store.js.

export const MAX_FULL_SHEETS = 50; // older attempts keep only their summary

export function emptyPatente() {
  return {
    settings: { uiLang: "en", mode: "both", examDate: null },
    lessons: {}, // lessonId: { done: true, at, quizBest }
    seasons: {}, // seasonId: { best: errors, passed: true, at }
    attempts: [], // { id, at, kind: "exam" | "season", season, seconds, total, errors, passed, perTopic, sheet }
    mistakes: {}, // questionId: { c: correct answers in a row (2 = cleared), t }
    review: {}, // flashcard or question id: { box, due, t }
    xp: 0,
    streak: 0,
    lastDay: null,
    badges: []
  };
}

// The learner's settings, brought up to date. Saved data from before other translations existed has no
// `trans` (it was always Persian) and used mode "fa" for "translation only"; both are filled in here.
export function patenteSettings(p) {
  const s = p.settings || (p.settings = {});
  if (!s.trans) s.trans = "fa";
  if (s.mode === "fa") s.mode = "tr";
  if (!["both", "it", "tr"].includes(s.mode)) s.mode = "both";
  return s;
}

// Combine two copies (e.g. phone and PC). Settings come from `main`; progress from both is kept.
export function mergePatente(main, other) {
  if (!other) return main || null;
  if (!main) return other;
  const base = emptyPatente();
  const newer = (a, b) => ((a?.t || 0) >= (b?.t || 0) ? a : b);
  const byNewer = (x = {}, y = {}) => {
    const out = { ...y };
    for (const [k, v] of Object.entries(x)) out[k] = k in out ? newer(v, out[k]) : v;
    return out;
  };

  const lessons = { ...(other.lessons || {}) };
  for (const [id, l] of Object.entries(main.lessons || {})) {
    const o = lessons[id];
    lessons[id] = o ? { ...o, ...l, done: Boolean(l.done || o.done), quizBest: Math.max(l.quizBest || 0, o.quizBest || 0) } : l;
  }

  const seasons = { ...(other.seasons || {}) };
  for (const [id, s] of Object.entries(main.seasons || {})) {
    const o = seasons[id];
    if (!o) { seasons[id] = s; continue; }
    const best = [s.best, o.best].filter((n) => typeof n === "number");
    seasons[id] = { ...o, ...s, passed: Boolean(s.passed || o.passed), best: best.length ? Math.min(...best) : undefined };
  }

  const seen = new Set();
  const attempts = [...(main.attempts || []), ...(other.attempts || [])]
    .filter((a) => a && !seen.has(a.id) && seen.add(a.id))
    .sort((a, b) => (a.at < b.at ? -1 : 1))
    .map((a) => ({ ...a }));
  attempts.forEach((a, i) => { if (i < attempts.length - MAX_FULL_SHEETS) delete a.sheet; });

  const newerDay = (main.lastDay || "") >= (other.lastDay || "") ? main : other;
  return {
    ...base, ...other, ...main,
    settings: { ...base.settings, ...(other.settings || {}), ...(main.settings || {}) },
    lessons, seasons, attempts,
    mistakes: byNewer(main.mistakes, other.mistakes),
    review: byNewer(main.review, other.review),
    xp: Math.max(main.xp || 0, other.xp || 0),
    streak: newerDay.streak || 0,
    lastDay: newerDay.lastDay || null,
    badges: [...new Set([...(other.badges || []), ...(main.badges || [])])]
  };
}
