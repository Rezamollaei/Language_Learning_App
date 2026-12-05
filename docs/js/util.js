import { ARTICLES, LANGUAGES } from "./content.js";

// Create an element: h("div", { class: "x", onclick: fn }, child, "text", ...)
export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (k === "class") el.className = v;
    else if (k === "style" && typeof v === "object") {
      // CSS variables (--accent) need setProperty; plain assignment ignores them.
      for (const [p, val] of Object.entries(v)) p.startsWith("--") ? el.style.setProperty(p, val) : (el.style[p] = val);
    }
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const c of children.flat()) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

// Attributes for an element holding text in a given language (handles right-to-left Persian).
export const langAttrs = (code) => ({ lang: code, dir: LANGUAGES[code]?.dir || "ltr" });

export function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const pick = (list) => list[Math.floor(Math.random() * list.length)];
export const today = () => new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD in local time

// Sentences use {braces} to mark the blank word.
export const plainSentence = (s) => s.replace(/[{}]/g, "");
export const blankWord = (s) => (s.match(/\{([^}]+)\}/) || [])[1] || "";

const PUNCT_EDGE = /^[¡¿"«»“”„(]+|[.,!?;:"«»“”)؟،؛]+$/g;
export function tokens(sentence) {
  return plainSentence(sentence)
    .split(/\s+/)
    .map((w) => w.replace(PUNCT_EDGE, ""))
    .filter((w) => w && !/^[!?.,;:؟،؛–—-]+$/.test(w));
}

function lower(s, lang) {
  return lang === "tr" ? s.toLocaleLowerCase("tr") : s.toLowerCase();
}

function fold(s) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/œ/g, "oe").replace(/ß/g, "ss").replace(/ı/g, "i")
    // Persian: unify Arabic letter variants, drop short-vowel marks and tatweel
    .replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[ً-ْـ]/g, "");
}

export function normalize(text, lang, { keepAccents = false, keepArticles = false } = {}) {
  let s = lower(text, lang).replace(/[’`]/g, "'").replace(/‌/g, " ").trim();
  if (!keepAccents) s = fold(s);
  s = s.replace(/[¡!¿?.,;:"«»“”„()؟،؛]/g, " ").replace(/\s+/g, " ").trim();
  if (!keepArticles) {
    for (const art of ARTICLES[lang] || []) {
      if (art.endsWith("'") && s.startsWith(art)) { s = s.slice(art.length); break; }
      if (s.startsWith(art + " ")) { s = s.slice(art.length + 1); break; }
    }
  }
  return s.replace(/\s+/g, " ").trim();
}

function levenshtein(a, b) {
  const dp = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j];
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return dp[b.length];
}

// "exact" | "accent" (accents missing) | "typo" (one or two letters off) | "wrong"
export function grade(answer, expected, lang) {
  if (!normalize(answer, lang)) return "wrong";
  const list = Array.isArray(expected) ? expected : [expected];
  if (list.some((e) => normalize(answer, lang, { keepAccents: true }) === normalize(e, lang, { keepAccents: true }))) return "exact";
  if (list.some((e) => normalize(answer, lang) === normalize(e, lang))) return "accent";
  const a = normalize(answer, lang);
  for (const e of list) {
    const target = normalize(e, lang);
    const allowed = target.length >= 9 ? 2 : target.length >= 5 ? 1 : 0;
    if (allowed && levenshtein(a, target) <= allowed) return "typo";
  }
  return "wrong";
}

// ---- Speech (browser built-in). Not every computer has a voice for every language. ----
const voices = {};
let voicesLoaded = false;
function loadVoices() {
  if (!("speechSynthesis" in window)) return;
  const list = speechSynthesis.getVoices();
  if (list.length) voicesLoaded = true;
  for (const v of list) {
    const code = v.lang.slice(0, 2).toLowerCase();
    if (!voices[code] || v.lang.toLowerCase() === LANGUAGES[code]?.speech.toLowerCase()) voices[code] = v;
  }
}
if ("speechSynthesis" in window) {
  loadVoices();
  speechSynthesis.addEventListener?.("voiceschanged", loadVoices);
}
export function canSpeak(lang) {
  if (!("speechSynthesis" in window)) return false;
  if (!voicesLoaded) return ["en", "es", "it", "fr", "de"].includes(lang);
  return Boolean(voices[lang]);
}
export function speak(text, lang, slow = false) {
  if (!canSpeak(lang)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(plainSentence(text));
  u.lang = LANGUAGES[lang]?.speech || "en-GB";
  if (voices[lang]) u.voice = voices[lang];
  u.rate = slow ? 0.6 : 0.9;
  speechSynthesis.speak(u);
}

// ---- Flags (SVG, because Windows has no flag emoji) ----
const FLAGS = {
  it: '<rect width="20" height="30" fill="#009246"/><rect x="20" width="20" height="30" fill="#fff"/><rect x="40" width="20" height="30" fill="#CE2B37"/>',
  fr: '<rect width="20" height="30" fill="#0055A4"/><rect x="20" width="20" height="30" fill="#fff"/><rect x="40" width="20" height="30" fill="#EF4135"/>',
  de: '<rect width="60" height="10" fill="#000"/><rect y="10" width="60" height="10" fill="#DD0000"/><rect y="20" width="60" height="10" fill="#FFCE00"/>',
  es: '<rect width="60" height="30" fill="#AA151B"/><rect y="7.5" width="60" height="15" fill="#F1BF00"/>',
  en: '<rect width="60" height="30" fill="#012169"/><path d="M0,0 60,30 M60,0 0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 60,30 M60,0 0,30" stroke="#C8102E" stroke-width="2"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/>',
  tr: '<rect width="60" height="30" fill="#E30A17"/><circle cx="22" cy="15" r="7.5" fill="#fff"/><circle cx="24" cy="15" r="6" fill="#E30A17"/><polygon fill="#fff" points="30.5,15 34.6,13.7 34.6,9.4 37.1,12.9 41.2,11.6 38.7,15 41.2,18.4 37.1,17.1 34.6,20.6 34.6,16.3"/>',
  fa: '<rect width="60" height="10" fill="#239F40"/><rect y="10" width="60" height="10" fill="#fff"/><rect y="20" width="60" height="10" fill="#DA0000"/>',
  ru: '<rect width="60" height="10" fill="#fff"/><rect y="10" width="60" height="10" fill="#0039A6"/><rect y="20" width="60" height="10" fill="#D52B1E"/>'
};
export function flag(code, size = 32) {
  const span = h("span", { class: "flag", style: { width: size + "px", height: size * 0.7 + "px" } });
  span.innerHTML = `<svg viewBox="0 0 60 30" preserveAspectRatio="none" aria-hidden="true">${FLAGS[code] || '<rect width="60" height="30" fill="#E9D8C4"/>'}</svg>`;
  return span;
}
