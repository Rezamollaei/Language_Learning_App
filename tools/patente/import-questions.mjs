// Import true/false statements from a spreadsheet saved as TSV (tab-separated) into the app's data files.
//
//   node tools/patente/import-questions.mjs tools/patente/src/questions-s01.tsv [more.tsv …]
//
// Columns (first row = header): id, lesson, answer (V/F), it, why_it, fig, and for each translation language xx
// (e.g. fa, en) the columns xx and why_xx. The languages in seasons.json "translations" are required;
// any other language columns are optional and imported when filled in.
// Optional columns: topic (official argomento 1–25; default: the season's topic), status (active/withdrawn), source.
// Each statement is checked; nothing is written if any row has a problem.
// Output: docs/data/patente/questions/tNN.json, one file per official topic (rows with the same id are replaced).
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, "$1")), "../..");
const dataDir = path.join(root, "docs/data/patente");
const meta = JSON.parse(fs.readFileSync(path.join(dataDir, "seasons.json"), "utf8"));
const seasons = meta.seasons;
const required = meta.translations || ["fa"];
const signIds = new Set(JSON.parse(fs.readFileSync(path.join(dataDir, "signs.json"), "utf8")).signs.map((s) => s.id));

const files = process.argv.slice(2);
if (!files.length) {
  console.error("Usage: node tools/patente/import-questions.mjs <file.tsv> [...]");
  process.exit(1);
}

const problems = [];
const rows = [];
for (const file of files) {
  const lines = fs.readFileSync(file, "utf8").replace(/^﻿/, "").split(/\r?\n/).filter((l) => l.trim());
  const head = lines.shift().split("\t").map((h) => h.trim());
  const langs = head.filter((h) => /^[a-z]{2}$/.test(h) && h !== "it" && head.includes("why_" + h));
  for (const [i, line] of lines.entries()) {
    const cells = line.split("\t");
    const r = Object.fromEntries(head.map((h, k) => [h, (cells[k] || "").trim()]));
    const where = `${path.basename(file)} line ${i + 2} (${r.id || "no id"})`;
    const seasonN = Number((r.lesson.match(/^s(\d\d)-/) || [])[1]);
    const season = seasons.find((s) => s.n === seasonN);
    if (!r.id) problems.push(`${where}: missing id`);
    if (!season) problems.push(`${where}: lesson "${r.lesson}" does not belong to a known season`);
    else if (!season.lessons.includes(r.lesson)) problems.push(`${where}: lesson "${r.lesson}" is not listed in seasons.json`);
    if (!/^[VF]$/.test(r.answer)) problems.push(`${where}: answer must be V or F`);
    for (const k of ["it", "why_it", ...required.flatMap((c) => [c, "why_" + c])]) if (!r[k]) problems.push(`${where}: missing ${k}`);
    const text = { it: r.it }, why = { it: r.why_it };
    for (const c of langs) if (r[c] && r["why_" + c]) { text[c] = r[c]; why[c] = r["why_" + c]; }
    if (r.fig && !signIds.has(r.fig)) problems.push(`${where}: unknown figure "${r.fig}"`);
    const topic = Number(r.topic) || season?.topic;
    if (!(topic >= 1 && topic <= 25)) problems.push(`${where}: topic must be 1–25`);
    rows.push({
      id: r.id, topic, season: seasonN, lesson: r.lesson,
      answer: r.answer === "V",
      ...text,
      why,
      ...(r.fig ? { fig: r.fig } : {}),
      source: r.source || "original",
      status: r.status || "active"
    });
  }
}
const dup = rows.map((r) => r.id).filter((id, i, a) => a.indexOf(id) !== i);
if (dup.length) problems.push(`duplicate ids: ${[...new Set(dup)].join(", ")}`);
if (problems.length) {
  console.error(`Not imported — ${problems.length} problem(s):\n- ` + problems.join("\n- "));
  process.exit(1);
}

const outDir = path.join(dataDir, "questions");
fs.mkdirSync(outDir, { recursive: true });
const byTopic = {};
for (const r of rows) (byTopic[r.topic] ||= []).push(r);
for (const [topic, list] of Object.entries(byTopic)) {
  const file = path.join(outDir, `t${String(topic).padStart(2, "0")}.json`);
  const existing = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")).questions : [];
  const merged = new Map(existing.map((q) => [q.id, q]));
  for (const q of list) merged.set(q.id, q);
  const questions = [...merged.values()].sort((a, b) => a.id.localeCompare(b.id));
  fs.writeFileSync(file, JSON.stringify({ topic: Number(topic), questions }, null, 1) + "\n");
  console.log(`topic ${topic}: ${list.length} imported, ${questions.length} in ${path.relative(root, file)}`);
}
