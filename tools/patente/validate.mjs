// Check the Patente data files before publishing:
//   node tools/patente/validate.mjs
// Errors stop the release (exit code 1); warnings are listed for review.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, "$1")), "../..");
const docs = path.join(root, "docs");
const dataDir = path.join(docs, "data/patente");
const read = (p) => JSON.parse(fs.readFileSync(path.join(dataDir, p), "utf8"));
const errors = [], warnings = [];
const err = (m) => errors.push(m), warn = (m) => warnings.push(m);
// Every text has the Italian original and each translation listed in seasons.json "translations".
// Other languages may be partly done (work in progress): they are counted, not required.
const { LANGUAGE_CODES } = await import(new URL("../../docs/js/languages.js", import.meta.url));
const SCRIPT = { fa: /[؀-ۿ]/, ru: /[Ѐ-ӿ]/ };
const NOT_LATIN = /[؀-ۿЀ-ӿ]/;
const meta = read("seasons.json");
const translations = meta.translations || ["fa"];
for (const code of translations) if (code === "it" || !LANGUAGE_CODES.includes(code)) err(`seasons.json: unknown translation language "${code}"`);
const partial = Object.fromEntries(LANGUAGE_CODES.filter((c) => c !== "it" && !translations.includes(c)).map((c) => [c, 0]));
let textCount = 0;
const bilingual = (o, where) => {
  if (!o || typeof o.it !== "string" || !o.it.trim()) err(`${where}: missing Italian text`);
  textCount++;
  for (const code of translations) {
    const t = o?.[code];
    if (typeof t !== "string" || !t.trim()) err(`${where}: missing ${code} translation`);
    else if (SCRIPT[code] && !SCRIPT[code].test(t)) err(`${where}: ${code} translation is not in the right alphabet`);
    else if (!SCRIPT[code] && NOT_LATIN.test(t)) err(`${where}: ${code} translation contains Persian or Cyrillic letters`);
  }
  for (const code of Object.keys(partial)) if (typeof o?.[code] === "string" && o[code].trim()) partial[code]++;
};
const MIN_QUESTIONS_PER_LESSON = 5;

const { seasons } = meta;
const { signs } = read("signs.json");
const { terms } = read("glossary.json");
const book = JSON.parse(fs.readFileSync(path.join(root, "tools/patente/book-sections.json"), "utf8")).chapters;
const signIds = new Set(signs.map((s) => s.id));

// Seasons
if (seasons.length !== 25) err(`seasons.json: expected 25 seasons, found ${seasons.length}`);
const topics = new Set();
for (const s of seasons) {
  bilingual(s.title, `season ${s.id} title`);
  if (!(s.topic >= 1 && s.topic <= 25)) err(`season ${s.id}: topic must be 1–25`);
  if (topics.has(s.topic)) err(`season ${s.id}: topic ${s.topic} used twice`);
  topics.add(s.topic);
  const t = s.test || {};
  if (!(t.questions > 0 && t.seconds > 0 && t.maxErrors >= 0)) err(`season ${s.id}: test needs questions, seconds and maxErrors`);
}

// Signs and figures
for (const s of signs) {
  for (const k of ["name", "meaning", "applies", "alt"]) bilingual(s[k], `sign ${s.id} ${k}`);
  if (!s.category) err(`sign ${s.id}: missing category`);
  if (!fs.existsSync(path.join(docs, s.img || ""))) err(`sign ${s.id}: image not found (${s.img})`);
  (s.legend || []).forEach((l, i) => bilingual(l, `sign ${s.id} legend ${i + 1}`));
}

// Glossary
const termIds = new Set();
for (const t of terms) {
  if (termIds.has(t.id)) err(`glossary: duplicate id ${t.id}`);
  termIds.add(t.id);
  bilingual(t, `glossary ${t.id}`);
}

// Lessons, questions and book coverage
const lessonText = {};
for (const s of seasons.filter((x) => x.lessons.length)) {
  const file = `lessons/${s.id}.json`;
  if (!fs.existsSync(path.join(dataDir, file))) { err(`${file} missing`); continue; }
  const { lessons } = read(file);
  const ids = lessons.map((l) => l.id);
  if (ids.join() !== s.lessons.join()) err(`${file}: lesson ids differ from seasons.json`);
  const covered = new Map();
  for (const l of lessons) {
    bilingual(l.title, `${l.id} title`);
    if (!(l.minutes >= 5 && l.minutes <= 15)) warn(`${l.id}: ${l.minutes} minutes (target 5–15)`);
    if (!l.keyPoints?.length) err(`${l.id}: no key points`);
    l.keyPoints?.forEach((k, i) => bilingual(k, `${l.id} key point ${i + 1}`));
    let text = "";
    l.blocks.forEach((b, i) => {
      const where = `${l.id} block ${i + 1}`;
      if (b.type === "figure") { if (!signIds.has(b.sign)) err(`${where}: unknown sign ${b.sign}`); return; }
      if (!["text", "list", "note"].includes(b.type)) err(`${where}: unknown block type ${b.type}`);
      bilingual(b, where);
      text += " " + b.it;
      (b.items || []).forEach((it, k) => { bilingual(it, `${where} item ${k + 1}`); text += " " + it.it; });
      if (b.type === "note" && !["trap", "tip", "updated"].includes(b.kind)) err(`${where}: note kind must be trap, tip or updated`);
    });
    lessonText[l.id] = text.toLowerCase();
    for (const sec of l.sections || []) {
      if (covered.has(sec)) err(`${l.id}: book section ${sec} already covered by ${covered.get(sec)}`);
      covered.set(sec, l.id);
    }
  }
  const chapter = (book[String(s.n)] || []).map((x) => x.id);
  const missing = chapter.filter((id) => !covered.has(id));
  if (missing.length) err(`season ${s.id}: book sections not covered by any lesson: ${missing.join(", ")}`);
  const extra = [...covered.keys()].filter((id) => !chapter.includes(id));
  if (extra.length) err(`season ${s.id}: unknown book sections ${extra.join(", ")}`);

  const qFile = `questions/t${String(s.topic).padStart(2, "0")}.json`;
  if (!fs.existsSync(path.join(dataDir, qFile))) { err(`${qFile} missing`); continue; }
  const { questions } = read(qFile);
  const seen = new Set();
  for (const q of questions) {
    const where = `question ${q.id}`;
    if (seen.has(q.id)) err(`${where}: duplicate id`);
    seen.add(q.id);
    if (q.topic !== s.topic) err(`${where}: topic ${q.topic}, expected ${s.topic}`);
    if (q.season !== s.n) err(`${where}: season ${q.season}, expected ${s.n}`);
    if (!s.lessons.includes(q.lesson)) err(`${where}: unknown lesson ${q.lesson}`);
    if (typeof q.answer !== "boolean") err(`${where}: answer must be true or false`);
    bilingual(q, where);
    bilingual(q.why, `${where} explanation`);
    if (q.fig && !signIds.has(q.fig)) err(`${where}: unknown figure ${q.fig}`);
  }
  for (const l of s.lessons) {
    const n = questions.filter((q) => q.lesson === l && q.status !== "withdrawn").length;
    if (n < MIN_QUESTIONS_PER_LESSON) err(`${l}: only ${n} statements (minimum ${MIN_QUESTIONS_PER_LESSON})`);
  }
  const pool = questions.filter((q) => q.status !== "withdrawn").length;
  if (pool < s.test.questions) err(`season ${s.id}: ${pool} statements, the season test needs ${s.test.questions}`);
  const trues = questions.filter((q) => q.answer).length;
  if (trues / questions.length < 0.35 || trues / questions.length > 0.65) warn(`season ${s.id}: ${trues}/${questions.length} statements are true (keep it balanced)`);
}

// Glossary terms should appear in the lesson they belong to.
for (const t of terms) {
  const text = lessonText[t.lesson];
  if (text === undefined) { err(`glossary ${t.id}: unknown lesson ${t.lesson}`); continue; }
  const forms = [t.it, ...(t.alt || [])].map((f) => f.toLowerCase());
  if (!forms.some((f) => text.includes(f))) warn(`glossary ${t.id}: "${t.it}" does not appear in ${t.lesson}`);
}

for (const [code, n] of Object.entries(partial)) {
  if (n) warn(`${code}: ${n} of ${textCount} texts translated so far (add "${code}" to seasons.json "translations" when complete)`);
}

for (const w of warnings) console.log("warning: " + w);
for (const e of errors) console.log("ERROR: " + e);
console.log(`\n${errors.length} error(s), ${warnings.length} warning(s).`);
process.exit(errors.length ? 1 : 0);
