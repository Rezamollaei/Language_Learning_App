// Loads the Patente course files from docs/data/patente (static JSON, fetched once and kept in memory).
const base = new URL("../../data/patente/", import.meta.url);
const cache = new Map();

function load(file) {
  if (!cache.has(file)) {
    const p = fetch(new URL(file, base))
      .then((r) => {
        if (r.status === 404) return null; // not written yet (e.g. a season without lessons)
        if (!r.ok) throw new Error(`${file}: HTTP ${r.status}`);
        return r.json();
      })
      .catch((err) => { cache.delete(file); throw err; }); // let the learner retry after a network error
    cache.set(file, p);
  }
  return cache.get(file);
}

export const loadSeasons = () => load("seasons.json").then((d) => d.seasons);
// Translation languages that are complete for the whole course (the Italian is always there).
export const loadTranslations = () => load("seasons.json").then((d) => d.translations || ["fa"]);
export const loadSigns = () => load("signs.json").then((d) => new Map(d.signs.map((s) => [s.id, s])));
export const loadGlossary = () => load("glossary.json").then((d) => d.terms);
export const loadLessons = (seasonId) => load(`lessons/${seasonId}.json`).then((d) => d?.lessons || []);
export const loadQuestions = (topic) => load(`questions/t${String(topic).padStart(2, "0")}.json`).then((d) => d?.questions || []);

// All statements of the given official topics (1–25).
export async function loadBank(topics) {
  const lists = await Promise.all([...new Set(topics)].map(loadQuestions));
  return lists.flat();
}
