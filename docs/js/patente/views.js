// Screens of the Patente track (Italian driving licence, category B).
// app.js passes in what is shared with the language course (saved data, profile parts, navigation) through initPatente().
import { h, langAttrs, today, speak, flag } from "../util.js";
import { T, setUiLang, addStrings, langName } from "../i18n.js";
import { LANGUAGE_LIST } from "../languages.js";
import * as store from "../store.js";
import { PATENTE_STRINGS } from "./strings.js";
import { emptyPatente, patenteSettings, MAX_FULL_SHEETS } from "./progress.js";
import { EXAM, SEASON_TEST } from "./exam-config.js";
import { generateExam, generateSeasonTest, practiceSet, scoreSheet, createCountdown, formatClock } from "./exam.js";
import { recordAnswer, reviewItem, mistakeIds, dueItems } from "./srs.js";
import { loadSeasons, loadSigns, loadGlossary, loadLessons, loadBank, loadTranslations } from "./data.js";
import { setPage } from "../heartbeat.js";
import { ask, notify } from "../dialog.js";
import { supportView } from "../support.js";

addStrings(PATENTE_STRINGS);

let ctx = null;
let tab = "path";
let openSeason = null; // season shown open on the map
let seasons = [], signs = new Map(), glossary = [], translations = ["fa"];
const lessonCache = {};
let closeSheet = null;

export function initPatente(context) { ctx = context; }

const P = () => ctx.data().patente;
const S = () => patenteSettings(P());
const btn = (label, onclick, cls = "btn primary", attrs = {}) => h("button", { class: cls, type: "button", onclick, ...attrs }, label);
const IT = langAttrs("it");
// The content is written in Italian (the language of the exam) with a translation in the learner's language
// (settings.trans, one of seasons.json "translations"). Ways to read it: both, Italian only, translation only.
const MODES = ["both", "it", "tr"];
const trans = () => S().trans;
const TR = () => langAttrs(trans());
const tx = (o) => o?.[trans()] ?? o?.it ?? ""; // the translation of a text
const modeFlags = (m, code) => (m === "both" ? ["it", code] : [m === "tr" ? code : "it"]);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const modeLabel = (m, code) => cap(T("pt_mode_" + m, { lang: langName(code, { inText: true }) }));
const NOTE_ICONS = { trap: "⚠️", tip: "💡", updated: "🆕" };
const mainLang = () => (S().mode === "tr" ? trans() : "it");
const inMain = (o) => (mainLang() === "it" ? o?.it : tx(o)); // a text in the main reading language

function mount(...children) {
  closeSheet?.();
  ctx.mount(...children);
}

// A wrapper for screens that need to load files first: shows the problem instead of failing silently.
const guard = (fn) => async (...args) => {
  try { await fn(...args); }
  catch (err) { console.error(err); notify(T("pt_loadError")); }
};

async function ensureBase() {
  if (!seasons.length) [seasons, signs, glossary, translations] = await Promise.all([loadSeasons(), loadSigns(), loadGlossary(), loadTranslations()]);
  // A translation that is no longer offered falls back to one that is.
  const s = S();
  if (!translations.includes(s.trans)) s.trans = translations.includes("en") ? "en" : translations[0];
}
async function lessonsOf(season) {
  if (!season?.lessons.length) return [];
  return (lessonCache[season.id] ||= await loadLessons(season.id));
}

// ---------- Progress rules ----------
const hasContent = (s) => s.lessons.length > 0;
const lessonDone = (id) => Boolean(P().lessons[id]?.done);
const seasonPassed = (s) => Boolean(P().seasons[s.id]?.passed);
// Seasons open in order: each one after the previous season's test is passed.
const seasonUnlocked = (s) => hasContent(s) && (s.n === 1 || seasonPassed(seasons[s.n - 2]));
const lessonUnlocked = (s, i) => seasonUnlocked(s) && (i === 0 || lessonDone(s.lessons[i - 1]));
const testUnlocked = (s) => seasonUnlocked(s) && s.lessons.every(lessonDone);
const testRules = (s) => ({ ...SEASON_TEST, ...(s.test || {}) });

function nextStep() {
  for (const s of seasons) {
    if (!seasonUnlocked(s) || seasonPassed(s)) continue;
    const index = s.lessons.findIndex((id) => !lessonDone(id));
    return index >= 0 ? { season: s, index } : { season: s, test: true };
  }
  return null;
}

const yesterday = () => new Date(Date.now() - 86400000).toLocaleDateString("en-CA");
function refreshStreak(p) {
  if (p.lastDay && p.lastDay !== today() && p.lastDay !== yesterday()) p.streak = 0;
}
function addXp(amount) {
  const p = P();
  refreshStreak(p);
  const t = today();
  if (p.lastDay !== t) p.streak = p.lastDay === yesterday() ? p.streak + 1 : 1;
  p.lastDay = t;
  p.xp += amount;
  ctx.save();
}

// ---------- Text in Italian, the translation or both ----------
// Lesson text follows the learner's reading mode. `link` turns glossary words into buttons.
function bi(o, { tag = "p", cls = "", link } = {}) {
  const tr = trans();
  const part = (code) => {
    const text = code === "it" ? o.it : tx(o);
    return h(tag, { class: `${code === "it" ? "bi-it" : "bi-tr"} ${cls}`, ...langAttrs(code) }, link ? link(text, code) : text);
  };
  const m = S().mode;
  if (m !== "both") return part(m === "tr" ? tr : "it");
  return h(["p", "div", "h1", "h2", "h3"].includes(tag) ? "div" : "span", { class: "bi" }, part("it"), part(tr));
}
// Statements and explanations: the main language, with the other one shown (mode "both") or one tap away.
function dual(o, cls = "") {
  const m = S().mode;
  const main = mainLang(), other = main === "it" ? trans() : "it";
  const text = (code) => (code === "it" ? o.it : tx(o));
  const second = h("p", { class: "pt-trans " + cls, ...langAttrs(other), hidden: m !== "both" }, text(other));
  return h("div", { class: "pt-dual" },
    h("p", { class: "pt-main " + cls, ...langAttrs(main) }, text(main)),
    second,
    m === "both" ? null : h("button", {
      class: "link-btn small", type: "button", "aria-expanded": "false",
      onclick: (e) => { second.hidden = !second.hidden; e.currentTarget.setAttribute("aria-expanded", String(!second.hidden)); }
    }, T("pt_showTranslation")));
}
// Tests: the statement in Italian only, as in the real exam. The translation stays hidden until the learner asks.
function testStatement(q, shown, onToggle) {
  const trans = h("p", { class: "pt-trans pt-st-text pt-trans-box", id: "pt-trans-" + q.id, ...TR(), hidden: !shown }, tx(q));
  const label = h("span", {}, T(shown ? "pt_hideTranslation" : "pt_showTranslation"));
  const toggle = h("button", {
    class: "pt-trans-btn", type: "button", "aria-expanded": String(shown), "aria-controls": trans.id, "aria-keyshortcuts": "T",
    onclick: () => {
      trans.hidden = !trans.hidden;
      toggle.setAttribute("aria-expanded", String(!trans.hidden));
      label.textContent = T(trans.hidden ? "pt_showTranslation" : "pt_hideTranslation");
      onToggle(!trans.hidden);
    }
  }, h("span", { "aria-hidden": "true" }, "🌐"), label);
  return h("div", { class: "pt-dual" }, h("p", { class: "pt-main pt-st-text", ...IT }, q.it), toggle, trans);
}

// Glossary words inside lesson text become buttons that show the translation (first time each word appears).
function termLinker(terms) {
  const forms = [];
  for (const t of terms) for (const f of [t.it, ...(t.alt || [])]) forms.push([f.toLowerCase(), t]);
  if (!forms.length) return (text) => text;
  forms.sort((a, b) => b[0].length - a[0].length);
  const byForm = new Map(forms);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(?<![\\p{L}\\p{N}])(${forms.map(([f]) => esc(f)).join("|")})(?![\\p{L}\\p{N}])`, "giu");
  const linked = new Set();
  return (text, code) => {
    const out = [];
    let last = 0;
    for (const m of text.matchAll(re)) {
      const t = byForm.get(m[0].toLowerCase());
      if (!t || linked.has(code + t.id)) continue;
      linked.add(code + t.id);
      out.push(text.slice(last, m.index), h("button", { class: "pt-term", type: "button", ...IT, onclick: () => showTerm(t) }, m[0]));
      last = m.index + m[0].length;
    }
    out.push(text.slice(last));
    return out;
  };
}

function showTerm(t) {
  closeSheet?.();
  const onKey = (e) => { if (e.key === "Escape") closeSheet?.(); };
  const sheet = h("div", { class: "pt-sheet", role: "dialog", "aria-label": t.it },
    h("div", { class: "pt-sheet-row" },
      h("strong", { class: "pt-sheet-word", ...IT }, t.it),
      btn("🔊", () => speak(t.it, "it"), "speak-btn", { "aria-label": T("listen") }),
      h("span", { class: "grow" }),
      btn("✕", () => closeSheet?.(), "icon-btn", { "aria-label": T("back") })),
    h("p", { class: "pt-sheet-tr", ...TR() }, tx(t)));
  closeSheet = () => { sheet.remove(); document.removeEventListener("keydown", onKey); closeSheet = null; };
  document.body.append(sheet);
  document.addEventListener("keydown", onKey);
  sheet.querySelector("button").focus();
}

function figureEl(sign, { compact = false } = {}) {
  const altLang = mainLang();
  return h("figure", { class: "pt-figure" + (compact ? " compact" : "") },
    h("img", { src: sign.img, alt: inMain(sign.alt), lang: altLang, loading: "lazy" }),
    compact ? null : h("figcaption", {},
      bi(sign.name, { tag: "strong" }),
      sign.legend ? h("ol", { class: "pt-legend" }, sign.legend.map((l) => h("li", {}, bi(l, { tag: "span" })))) : null,
      bi(sign.meaning, { cls: "muted small" })));
}

// ---------- Onboarding ----------
export async function startPatenteOnboarding() {
  setPage("Patente · set-up");
  const d = ctx.data();
  let available = ["fa"];
  try { available = await loadTranslations(); } catch (err) { console.error(err); }
  const choices = LANGUAGE_LIST.filter((l) => l.code !== "it" && available.includes(l.code));
  // The app opens in English; the learner picks the interface language on the first screen.
  const draft = { uiLang: "en", mode: "both", examDate: null, ...(d.patente?.settings || {}) };
  if (draft.mode === "fa") draft.mode = "tr";
  let transPicked = Boolean(draft.trans && available.includes(draft.trans));
  // Until the learner picks one, the translation follows the app language when it is available.
  const defaultTrans = () => (available.includes(draft.uiLang) && draft.uiLang !== "it" ? draft.uiLang : available.includes("en") ? "en" : choices[0]?.code || "fa");
  const steps = ["lang", ...(d.profile.name ? [] : ["name"]), "trans", "date", "mode"];

  const frame = (i, title, sub, body, { canContinue = true, onContinue, continueLabel = T("continue") } = {}) => {
    const cont = btn(continueLabel, onContinue, "btn primary big", { disabled: !canContinue });
    ctx.mount(h("div", { class: "onboard" },
      h("header", { class: "onboard-top" },
        btn("←", () => (i === 0 ? ctx.showTrackChoice() : show(i - 1)), "icon-btn back-btn", { "aria-label": T("back") }),
        h("div", { class: "progress" }, h("div", { class: "progress-fill", style: { width: ((i + 1) / steps.length) * 100 + "%" } })), ctx.stepBadge(3)),
      h("main", { class: "onboard-body" },
        h("div", { class: "guide" }, h("span", { class: "guide-face" }, "🦊"), h("div", { class: "guide-bubble" }, h("strong", {}, title), sub ? h("span", {}, sub) : null)),
        body),
      h("footer", { class: "onboard-foot" }, cont)));
    ctx.setKeys((e) => { if (e.key === "Enter" && !cont.disabled && document.activeElement?.tagName !== "BUTTON") cont.click(); });
    return cont;
  };
  const grid = (options, current, onPick, cls = "option") => h("div", { class: "option-grid" }, options.map((o) =>
    h("button", { class: cls + (current === o.value ? " selected" : ""), type: "button", "aria-pressed": String(current === o.value), onclick: () => onPick(o.value) },
      o.iconEl || null, h("span", { class: "option-label", ...(o.labelLang ? langAttrs(o.labelLang) : {}) }, o.label),
      o.hint ? h("span", { class: "option-hint" }, o.hint) : null)));

  function show(i) {
    setUiLang(draft.uiLang);
    const step = steps[i];
    const next = () => (i + 1 < steps.length ? show(i + 1) : finish());
    if (step === "lang") {
      const opts = LANGUAGE_LIST.map((l) => ({ value: l.code, label: l.native, labelLang: l.code, iconEl: flag(l.code, 44) }));
      return frame(i, T("pt_uiLangQ"), T("pt_uiLangSub"), grid(opts, draft.uiLang, (v) => { draft.uiLang = v; show(i); }, "option lang"), { onContinue: next });
    }
    if (step === "name") {
      const input = h("input", { class: "text-answer", type: "text", value: d.profile.name || "", placeholder: T("namePh"), maxlength: "40", autocomplete: "given-name" });
      const cont = frame(i, T("guideHi"), T("askName"), h("div", { class: "narrow" }, input), {
        canContinue: Boolean(input.value.trim()),
        onContinue: () => { d.profile.name = input.value.trim(); ctx.save(); next(); }
      });
      input.addEventListener("input", () => (cont.disabled = !input.value.trim()));
      input.focus();
      return;
    }
    if (!transPicked) draft.trans = defaultTrans();
    if (step === "trans") {
      const opts = choices.map((l) => ({ value: l.code, label: l.native, labelLang: l.code, iconEl: flag(l.code, 44) }));
      return frame(i, T("pt_transQ"), T("pt_transSub"), grid(opts, draft.trans, (v) => { draft.trans = v; transPicked = true; show(i); }, "option lang"), { onContinue: next });
    }
    if (step === "date") {
      const input = h("input", { class: "text-answer", type: "date", min: today(), value: draft.examDate || "", dir: "ltr", "aria-label": T("pt_examDate") });
      return frame(i, T("pt_dateQ"), T("pt_dateSub"),
        h("div", { class: "narrow stack" }, input,
          btn(T("pt_noDate"), () => { draft.examDate = null; next(); }, "btn secondary")),
        { onContinue: () => { draft.examDate = input.value || null; next(); } });
    }
    const opts = MODES.map((m) => ({
      value: m, label: modeLabel(m, draft.trans), hint: m === "both" ? T("pt_mode_both_hint") : null,
      iconEl: h("span", { class: "pt-flags" }, modeFlags(m, draft.trans).map((c) => flag(c, 30)))
    }));
    frame(i, T("pt_modeQ"), T("pt_modeSub"), grid(opts, draft.mode, (v) => { draft.mode = v; show(i); }, "option tall"), { onContinue: next });
  }

  function finish() {
    d.patente = d.patente || emptyPatente();
    Object.assign(d.patente.settings, draft);
    if (!d.profile.native) d.profile.native = draft.uiLang;
    d.track = "patente";
    ctx.save();
    tab = "path";
    if (store.accountsEnabled() && !store.currentUser()) ctx.showAuth("signup");
    else showPatente();
  }

  show(0);
}

// ---------- Home ----------
export async function showPatente(newTab) {
  if (newTab) tab = newTab;
  const d = ctx.data();
  if (!d.patente) return startPatenteOnboarding();
  if (d.track !== "patente") { d.track = "patente"; ctx.save(); }
  setPage(`Patente · ${tab}`);
  setUiLang(S().uiLang);
  refreshStreak(P());
  if (!seasons.length) mount(h("div", { class: "loading" }, ctx.logo(), h("p", { class: "muted" }, T("loading"))));
  let main;
  try {
    await ensureBase();
    const nx = nextStep();
    if (openSeason === null) openSeason = nx?.season.id || seasons[0].id;
    await Promise.all([lessonsOf(nx?.season), lessonsOf(seasons.find((s) => s.id === openSeason))]);
    main = tab === "practice" ? practiceView() : tab === "profile" ? profileView() : tab === "support" ? supportView({ name: ctx.data().profile.name, course: "Patente B", onDone: () => showPatente("path") }) : pathView(nx);
  } catch (err) {
    console.error(err);
    return mount(h("div", { class: "loading" }, ctx.logo(), h("p", { class: "muted" }, T("pt_loadError")),
      btn(T("retry"), () => showPatente(), "btn primary"),
      btn(T("pt_switchToLang"), () => ctx.openLanguage(), "btn ghost")));
  }
  const navItem = (id, icon, key) => h("button", { class: "nav-item" + (tab === id ? " active" : ""), type: "button", "aria-current": tab === id ? "page" : null, onclick: () => showPatente(id) },
    h("span", { class: "nav-icon", "aria-hidden": "true" }, icon), h("span", {}, T(key)));
  const nav = () => [navItem("path", "🛣️", "pt_nav_path"), navItem("practice", "🎯", "pt_practice"), navItem("profile", "👤", "nav_profile"), navItem("support", "💬", "nav_support")];
  mount(h("div", { class: "home pt-home" },
    h("aside", { class: "sidenav" }, ctx.logo(), h("nav", {}, nav())),
    h("div", { class: "home-main" }, topStats(), main),
    h("aside", { class: "home-side" }, sideCards()),
    // Phone tab bar, from the left: support, profile, practice, main tab (same in both courses and in every language).
    h("nav", { class: "bottomnav" }, nav().reverse())));
}

function topStats() {
  const p = P();
  const menu = h("div", { class: "course-menu", hidden: true },
    h("button", { type: "button", class: "course-item active" }, h("span", { class: "pt-course-icon" }, "🚗"), h("span", {}, "Patente B")),
    h("button", { type: "button", class: "course-item", onclick: () => ctx.openLanguage() }, h("span", { class: "pt-course-icon" }, "🌍"), h("span", {}, T("pt_switchToLang"))));
  // Same order as the language course, from the left: photo, XP, streak, course.
  return h("div", { class: "top-stats" },
    h("button", { class: "avatar-chip", type: "button", "aria-label": T("nav_profile"), onclick: () => showPatente("profile") }, ctx.avatarEl("avatar-sm")),
    h("span", { class: "stat-chip xp", title: T("totalXp") }, "⭐ ", p.xp),
    h("span", { class: "stat-chip streak" + (p.streak ? "" : " off"), title: T("dayStreak") }, "🔥 ", p.streak),
    h("div", { class: "course-switch" },
      h("button", { class: "stat-chip", type: "button", "aria-label": T("pt_otherCourse"), onclick: () => (menu.hidden = !menu.hidden) },
        h("span", { "aria-hidden": "true" }, "🚗"), h("span", { class: "pt-course-name" }, "Patente B"), h("span", { class: "caret" }, "▾")),
      menu));
}

function examDateText() {
  const d = S().examDate;
  if (!d) return null;
  const days = Math.round((new Date(d + "T00:00:00") - new Date(today() + "T00:00:00")) / 86400000);
  return days > 0 ? T("pt_daysLeft", { n: days }) : days === 0 ? T("pt_examToday") : T("pt_examPast");
}

function sideCards() {
  const avail = seasons.filter(hasContent);
  const total = avail.reduce((n, s) => n + s.lessons.length, 0);
  const done = avail.reduce((n, s) => n + s.lessons.filter(lessonDone).length, 0);
  const mistakes = mistakeIds(P()).length;
  const u = store.currentUser();
  return [
    S().examDate ? h("div", { class: "side-card" }, h("h3", {}, "📅 " + T("pt_examDate")), h("p", { class: "muted" }, examDateText())) : null,
    h("div", { class: "side-card" },
      h("h3", {}, T("pt_nav_path")),
      h("div", { class: "progress small" }, h("div", { class: "progress-fill", style: { width: (total ? (done / total) * 100 : 0) + "%" } })),
      h("span", { class: "muted small" }, T("pt_lessonsDone", { a: done, b: total }))),
    mistakes ? h("div", { class: "side-card" },
      h("h3", {}, "🧯 " + T("pt_mistakes")),
      h("p", { class: "muted small" }, T("pt_mistakesSub", { n: mistakes })),
      btn(T("pt_start"), guard(startMistakes), "btn secondary")) : null,
    !u && store.accountsEnabled() ? h("div", { class: "side-card accent" },
      h("h3", {}, T("saveProgress")),
      h("p", { class: "muted small" }, T("saveSideSub")),
      btn(T("createProfileBtn"), () => ctx.showAuth("signup"), "btn primary"),
      btn(T("login"), () => ctx.showAuth("login"), "btn ghost")) : null
  ];
}

// ---------- Season map ----------
function pathView(nx) {
  const note = examDateText();
  return h("div", { class: "journey" },
    note ? h("p", { class: "pt-exam-note" }, "📅 ", note) : null,
    nextCard(nx),
    h("div", { class: "pt-seasons" }, seasons.map(seasonCard)));
}

function nextCard(nx) {
  if (!nx) return h("section", { class: "next-card done" }, h("div", { class: "next-icon" }, "🏁"), h("div", { class: "next-text" }, h("h2", {}, T("pt_allDone"))));
  const s = nx.season;
  const lesson = nx.test ? null : lessonCache[s.id]?.[nx.index];
  const arrow = document.documentElement.dir === "rtl" ? " ←" : " →";
  return h("section", { class: "next-card", style: { "--accent": s.color } },
    h("div", { class: "next-icon" }, nx.test ? "📝" : s.icon),
    h("div", { class: "next-text" },
      h("span", { class: "kicker" }, T("pt_season", { n: s.n }) + (nx.test ? "" : " · " + T("pt_lesson", { n: nx.index + 1 }))),
      nx.test ? h("h2", {}, T("pt_seasonTest")) : lesson ? h("h2", langAttrs(mainLang()), lesson.title[mainLang()]) : null),
    btn(T("pt_start") + arrow, () => (nx.test ? guard(startSeasonTest)(s) : openLesson(s, lesson, nx.index)), "btn light big"));
}

function seasonCard(s) {
  const unlocked = seasonUnlocked(s), passed = seasonPassed(s), content = hasContent(s);
  const done = s.lessons.filter(lessonDone).length;
  const open = unlocked && openSeason === s.id;
  const state = passed ? "✓ " + T("pt_passed") : !content ? T("pt_comingSoon") : !unlocked ? "🔒" : T("pt_lessonsDone", { a: done, b: s.lessons.length });
  const lessons = lessonCache[s.id];
  return h("section", { class: "unit-card pt-season" + (passed ? " complete" : "") + (unlocked ? "" : " locked") + (open ? " active" : ""), style: { "--accent": s.color } },
    h("button", {
      class: "pt-season-head", type: "button", disabled: !unlocked, "aria-expanded": unlocked ? String(open) : null,
      onclick: guard(async () => { openSeason = open ? "" : s.id; if (!open) await lessonsOf(s); showPatente(); })
    },
      h("span", { class: "unit-icon", "aria-hidden": "true" }, s.icon),
      h("span", { class: "grow pt-season-title" }, h("span", { class: "unit-kicker" }, T("pt_season", { n: s.n })), bi(s.title, { tag: "strong" })),
      h("span", { class: "unit-status" }, state),
      unlocked ? h("span", { class: "stop-caret", "aria-hidden": "true" }, "▾") : null),
    content ? h("div", { class: "unit-progress" }, h("span", { style: { width: (done / s.lessons.length) * 100 + "%" } })) : null,
    content && !unlocked ? h("p", { class: "lock-note" }, T("pt_locked")) : null,
    open && lessons ? h("div", { class: "pt-lessons" }, lessons.map((l, i) => lessonRow(s, l, i)), testRow(s)) : null);
}

function lessonRow(s, l, i) {
  const done = lessonDone(l.id), unlocked = lessonUnlocked(s, i);
  return h("button", {
    class: "pt-row" + (done ? " done" : "") + (unlocked && !done ? " current" : "") + (unlocked ? "" : " locked"),
    type: "button", disabled: !unlocked, onclick: () => openLesson(s, l, i)
  },
    h("span", { class: "pt-row-n", "aria-hidden": "true" }, done ? "✓" : unlocked ? String(i + 1) : "🔒"),
    h("span", { class: "grow" },
      h("span", { class: "pt-row-kicker" }, T("pt_lesson", { n: i + 1 }) + " · " + T("pt_minutes", { n: l.minutes })),
      bi(l.title, { tag: "strong" })));
}

function testRow(s) {
  const unlocked = testUnlocked(s), st = P().seasons[s.id], t = testRules(s);
  return h("button", {
    class: "pt-row test" + (st?.passed ? " done" : "") + (unlocked && !st?.passed ? " current" : "") + (unlocked ? "" : " locked"),
    type: "button", disabled: !unlocked, onclick: () => guard(startSeasonTest)(s)
  },
    h("span", { class: "pt-row-n", "aria-hidden": "true" }, st?.passed ? "🏆" : unlocked ? "📝" : "🔒"),
    h("span", { class: "grow" },
      h("strong", {}, T("pt_seasonTest")),
      h("span", { class: "pt-row-kicker" }, unlocked ? T("pt_seasonTestSub", { n: t.questions, m: Math.round(t.seconds / 60), e: t.maxErrors }) : T("pt_testLocked")),
      typeof st?.best === "number" ? h("span", { class: "pt-row-kicker" }, T("pt_best", { n: st.best })) : null));
}

// ---------- Practice tab ----------
function practiceView() {
  const p = P();
  const mistakes = mistakeIds(p).length, due = dueItems(p).length;
  const ready = seasons.filter(hasContent).length;
  const card = (icon, title, sub, onclick, note) => h("button", { class: "practice-card", type: "button", disabled: !onclick, onclick },
    h("span", { class: "pc-icon", "aria-hidden": "true" }, icon), h("strong", {}, title), h("span", { class: "muted small" }, sub),
    note ? h("span", { class: "pt-card-note" }, note) : null);
  const attempts = p.attempts.slice().reverse().slice(0, 20);
  return h("div", { class: "panel-page" },
    h("h1", {}, T("pt_practice")),
    h("div", { class: "practice-cards" },
      card("🧯", T("pt_mistakes"), mistakes ? T("pt_mistakesSub", { n: mistakes }) : T("pt_mistakesEmpty"), mistakes ? guard(startMistakes) : null),
      card("🔁", T("pt_due"), due ? T("pt_dueSub", { n: due }) : T("pt_dueEmpty"), due ? guard(startReview) : null),
      // Always open: until every topic has statements, the sheet is drawn from the topics that are ready.
      card("⏱️", T("pt_fullExam"), T("pt_fullExamSub"), ready ? guard(startFullExam) : null, ready < seasons.length ? T("pt_fullExamPartial", { n: ready }) : null)),
    h("div", { class: "card-list" },
      h("h2", {}, T("pt_seasonTest")),
      seasons.filter(hasContent).map((s) => {
        const st = p.seasons[s.id];
        return h("div", { class: "word-row" },
          h("span", { class: "word-emoji", "aria-hidden": "true" }, s.icon),
          h("div", { class: "grow" }, h("strong", {}, T("pt_season", { n: s.n })), " ", h("span", { class: "muted", ...langAttrs(mainLang()) }, s.title[mainLang()]),
            typeof st?.best === "number" ? h("div", { class: "muted small" }, T("pt_best", { n: st.best })) : null),
          st?.passed ? h("span", { class: "pill" }, T("pt_passed")) : null,
          testUnlocked(s) ? btn(T("pt_start"), () => guard(startSeasonTest)(s), "btn secondary small") : h("span", { class: "muted", title: T("pt_testLocked") }, "🔒"));
      })),
    h("div", { class: "card-list" },
      h("h2", {}, T("pt_history")),
      attempts.length ? attempts.map((a) => h("div", { class: "word-row" },
        h("span", { class: "word-emoji", "aria-hidden": "true" }, a.passed ? "✅" : "❌"),
        h("div", { class: "grow" },
          h("strong", {}, a.kind === "exam" ? T("pt_fullExam") : `${T("pt_seasonTest")} · ${T("pt_season", { n: Number(String(a.season).slice(1)) })}`),
          h("div", { class: "muted small" }, `${new Date(a.at).toLocaleDateString(document.documentElement.lang)} · ${T("pt_errors", { n: a.errors, m: a.maxErrors ?? EXAM.maxErrors })}`)),
        a.sheet ? btn(T("pt_reviewSheet"), () => guard(showAttempt)(a), "btn ghost small") : null))
        : h("p", { class: "muted" }, T("pt_noHistory"))));
}

// ---------- Profile tab ----------
function profileView() {
  const p = P(), s = S();
  const parts = ctx.accountParts(() => showPatente("profile"));
  const change = (k, v) => { s[k] = v; ctx.save(); showPatente("profile"); };
  const statBox = (icon, value, label) => h("div", { class: "stat-box" }, h("span", { class: "stat-icon", "aria-hidden": "true" }, icon), h("strong", {}, value), h("span", { class: "muted small" }, label));
  const passed = seasons.filter(seasonPassed).length;
  const lessons = Object.values(p.lessons).filter((l) => l.done).length;
  return h("div", { class: "panel-page" },
    parts.head,
    h("div", { class: "stat-grid" },
      statBox("🔥", p.streak, T("dayStreak")), statBox("⭐", p.xp, T("totalXp")),
      statBox("📚", lessons, T("lessonsLbl")), statBox("🏆", `${passed}/${seasons.length}`, T("pt_nav_path"))),
    h("div", { class: "card-list" },
      h("h2", {}, T("pt_settings")),
      h("label", { class: "kv" }, h("span", {}, T("pt_uiLang")),
        h("select", { class: "select", onchange: (e) => change("uiLang", e.target.value) },
          LANGUAGE_LIST.map((l) => h("option", { value: l.code, selected: l.code === s.uiLang }, l.native)))),
      h("label", { class: "kv" }, h("span", {}, T("pt_trans")),
        h("select", { class: "select", onchange: (e) => change("trans", e.target.value) },
          LANGUAGE_LIST.filter((l) => l.code !== "it" && translations.includes(l.code))
            .map((l) => h("option", { value: l.code, selected: l.code === s.trans }, l.native)))),
      h("label", { class: "kv" }, h("span", {}, T("pt_mode")),
        h("select", { class: "select", onchange: (e) => change("mode", e.target.value) },
          MODES.map((m) => h("option", { value: m, selected: m === s.mode }, modeLabel(m, s.trans))))),
      h("label", { class: "kv" }, h("span", {}, T("pt_examDate")),
        h("input", { class: "select", type: "date", dir: "ltr", value: s.examDate || "", onchange: (e) => change("examDate", e.target.value || null) }))),
    ...parts.personal,
    h("div", { class: "card-list" },
      h("h2", {}, T("pt_otherCourse")),
      btn("🌍 " + T("pt_switchToLang"), () => ctx.openLanguage(), "btn secondary")),
    h("div", { class: "stack" }, parts.buttons));
}

// ---------- Lesson and practice player ----------
// Full-screen frame: close button, progress bar, a body and a sticky footer for feedback and buttons.
function shell(title, onExit) {
  const fill = h("div", { class: "progress-fill" });
  const body = h("main", { class: "lesson-body pt-body" });
  const feedback = h("div", { class: "feedback-text", role: "status" });
  const actions = h("div", { class: "foot-actions" });
  const footer = h("footer", { class: "lesson-foot" }, h("div", { class: "foot-inner" }, feedback, actions));
  mount(h("div", { class: "lesson pt-lesson" },
    h("header", { class: "lesson-top" },
      btn("✕", async () => { if (await ask(T("quitConfirm"), { ok: T("dlg_leave") })) onExit(); }, "icon-btn", { "aria-label": T("back") }),
      h("div", { class: "progress" }, fill),
      h("span", { class: "lesson-title hide-sm" }, title)),
    body, footer));
  return {
    progress: (x) => (fill.style.width = Math.round(Math.min(1, x) * 100) + "%"),
    show: (...els) => { body.replaceChildren(h("div", { class: "exercise pt-page" }, ...els)); window.scrollTo({ top: 0 }); },
    add: (el) => body.firstChild?.append(el),
    foot: (state, fb, ...buttons) => {
      footer.className = "lesson-foot " + (state || "");
      feedback.replaceChildren(...(fb ? [fb] : []));
      actions.replaceChildren(...buttons.filter(Boolean));
    }
  };
}
const stepLabel = (icon, text) => h("span", { class: "pt-step" }, h("span", { "aria-hidden": "true" }, icon + " "), text);

function blockEl(b, link) {
  if (b.type === "figure") { const s = signs.get(b.sign); return s ? figureEl(s) : null; }
  if (b.type === "list") return h("div", { class: "pt-list" }, bi(b, { link }), h("ul", {}, b.items.map((it) => h("li", {}, bi(it, { tag: "span", link })))));
  if (b.type === "note") return h("aside", { class: "pt-note " + b.kind, role: "note" },
    h("strong", { class: "pt-note-title" }, h("span", { "aria-hidden": "true" }, NOTE_ICONS[b.kind] + " "), T("pt_note_" + b.kind)), bi(b, { link }));
  return bi(b, { link });
}

function lessonCards(lesson) {
  const terms = glossary.filter((t) => t.lesson === lesson.id).map((t) => ({ id: "g:" + t.id, it: t.it, text: t }));
  const figs = [...new Set(lesson.blocks.filter((b) => b.type === "figure").map((b) => b.sign))]
    .map((id) => signs.get(id)).filter(Boolean)
    .map((s) => ({ id: "s:" + s.id, img: s.img, alt: s.alt, it: s.name.it, text: s.name }));
  return [...terms, ...figs];
}

// Flashcards: Italian on the front (or the picture), Persian on the back. "Again" shows the card once more.
function runCards(sh, cards, onDone, range = [0, 1]) {
  const queue = cards.map((c) => ({ c, again: false }));
  let i = 0;
  const step = () => {
    if (i >= queue.length) return onDone();
    sh.progress(range[0] + (range[1] - range[0]) * (i / queue.length));
    const { c } = queue[i];
    let flipped = false;
    const back = h("div", { class: "pt-card-back", hidden: true },
      c.img ? h("p", { class: "pt-card-it", ...IT }, c.it) : null,
      h("p", { class: "pt-card-tr", ...TR() }, tx(c.text)));
    const front = c.img
      ? h("img", { class: "pt-card-img", src: c.img, alt: inMain(c.alt), lang: mainLang() })
      : h("div", { class: "prompt-row" }, h("strong", { class: "prompt-word", ...IT }, c.it), btn("🔊", () => speak(c.it, "it"), "speak-btn", { "aria-label": T("listen") }));
    sh.show(stepLabel("🃏", `${T("pt_flashcards")} · ${i + 1}/${queue.length}`), h("div", { class: "pt-card", "aria-live": "polite" }, front, back));
    const grade = (ok) => {
      reviewItem(P(), c.id, ok);
      ctx.save();
      if (!ok && !queue[i].again) queue.push({ c, again: true });
      i++;
      step();
    };
    const flip = () => {
      flipped = true;
      back.hidden = false;
      sh.foot("", null, btn(T("pt_cardAgain"), () => grade(false), "btn secondary big"), btn(T("pt_cardKnew"), () => grade(true), "btn primary big"));
    };
    sh.foot("", null, btn(T("skip"), onDone, "btn ghost"), btn(T("pt_cardFlip"), flip, "btn primary big"));
    ctx.setKeys((e) => {
      if (document.activeElement?.tagName === "BUTTON" && (e.key === "Enter" || e.key === " ")) return;
      if (!flipped && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); flip(); }
      else if (flipped && e.key === "1") grade(false);
      else if (flipped && e.key === "2") grade(true);
    });
  };
  step();
}

// True/false statements with an explanation after each answer. Wrong answers go to the mistake bank.
function runQuiz(sh, questions, onDone, range = [0, 1]) {
  let i = 0, right = 0;
  const step = () => {
    if (i >= questions.length) return onDone({ right, total: questions.length });
    sh.progress(range[0] + (range[1] - range[0]) * (i / questions.length));
    const q = questions[i];
    let answered = false;
    const choice = (v) => h("button", { class: "choice pt-tf", type: "button", onclick: () => answer(v) }, h("span", { class: "key" }, v ? "V" : "F"), T(v ? "pt_vero" : "pt_falso"));
    const vBtn = choice(true), fBtn = choice(false);
    const fig = q.fig && signs.get(q.fig);
    sh.show(stepLabel("❓", `${T("pt_quiz")} · ${i + 1}/${questions.length}`), fig ? figureEl(fig, { compact: true }) : null, dual(q, "pt-st-text"), h("div", { class: "pt-tf-row" }, vBtn, fBtn));
    sh.foot("", null);
    const advance = () => { i++; step(); };
    function answer(v) {
      if (answered) return;
      answered = true;
      const ok = v === q.answer;
      if (ok) right++;
      recordAnswer(P(), q.id, ok);
      ctx.save();
      vBtn.disabled = fBtn.disabled = true;
      (v ? vBtn : fBtn).classList.add(ok ? "right" : "wrong");
      if (!ok) (q.answer ? vBtn : fBtn).classList.add("right");
      sh.add(h("div", { class: "pt-why" }, dual(q.why)));
      const next = btn(T("continue"), advance, "btn primary big");
      sh.foot(ok ? "good" : "bad",
        h("div", { class: "pt-fb" }, h("span", { class: "fb-icon", "aria-hidden": "true" }, ok ? "✓" : "✕"),
          h("div", {}, h("strong", {}, T(ok ? "pt_correct" : "pt_wrong")), ok ? null : h("span", {}, T("pt_answerIs", { a: T(q.answer ? "pt_vero" : "pt_falso") })))),
        next);
      next.focus();
    }
    ctx.setKeys((e) => {
      if (!answered && /^[vV1]$/.test(e.key)) answer(true);
      else if (!answered && /^[fF2]$/.test(e.key)) answer(false);
      else if (answered && e.key === "Enter" && document.activeElement?.tagName !== "BUTTON") advance();
    });
  };
  step();
}

function doneScreen({ emoji, title, lines = [], xp, onContinue }) {
  mount(h("div", { class: "result-screen" },
    h("div", { class: "result-card" },
      h("div", { class: "complete-emoji", "aria-hidden": "true" }, emoji),
      h("h1", {}, title),
      ...lines.map((l) => h("p", { class: "muted" }, l)),
      xp ? h("p", { class: "goal-hit", dir: "ltr" }, `+${xp} XP`) : null,
      btn(T("continue"), onContinue, "btn primary big"))));
  ctx.setKeys((e) => { if (e.key === "Enter" && document.activeElement?.tagName !== "BUTTON") onContinue(); });
}

const QUIZ_SIZE = 10;
const openLesson = guard(async (season, lesson, index) => {
  setPage(`Patente · season ${season.n} lesson ${index + 1}`);
  const bank = await loadBank([season.topic]);
  const questions = practiceSet(bank, bank.filter((q) => q.lesson === lesson.id).map((q) => q.id), QUIZ_SIZE);
  const replay = lessonDone(lesson.id);
  const back = () => showPatente("path");
  const sh = shell(`${T("pt_season", { n: season.n })} · ${T("pt_lesson", { n: index + 1 })}`, back);
  const link = termLinker(glossary);
  const theory = () => {
    sh.progress(0);
    sh.show(stepLabel("📖", T("pt_theory") + " · " + T("pt_minutes", { n: lesson.minutes })), bi(lesson.title, { tag: "h1", cls: "ex-title" }), ...lesson.blocks.map((b) => blockEl(b, link)));
    sh.foot("", null, btn(T("continue"), keys, "btn primary big"));
    ctx.setKeys(null);
  };
  const keys = () => {
    sh.progress(0.3);
    sh.show(stepLabel("🔑", T("pt_keyPoints")), h("ul", { class: "pt-keys" }, lesson.keyPoints.map((k) => h("li", {}, bi(k, { tag: "span" })))));
    sh.foot("", null, btn(T("back"), theory, "btn ghost"), btn(T("continue"), cards, "btn primary big"));
    ctx.setKeys((e) => { if (e.key === "Enter" && document.activeElement?.tagName !== "BUTTON") cards(); });
  };
  const cards = () => runCards(sh, lessonCards(lesson), quiz, [0.4, 0.6]);
  const quiz = () => runQuiz(sh, questions, finish, [0.6, 1]);
  const finish = ({ right, total }) => {
    const p = P();
    const pct = total ? Math.round((right / total) * 100) : 100;
    const prev = p.lessons[lesson.id] || {};
    p.lessons[lesson.id] = { ...prev, done: true, at: Date.now(), quizBest: Math.max(prev.quizBest || 0, pct) };
    const xp = replay ? 5 : 10 + (pct === 100 ? 5 : 0);
    addXp(xp);
    doneScreen({ emoji: pct === 100 ? "🏆" : "🎉", title: T("pt_lessonDone"), lines: [T("pt_quizDone", { a: right, b: total })], xp, onContinue: back });
    if (window.confetti) window.confetti({ particleCount: 90, spread: 90, origin: { y: 0.3 } });
  };
  theory();
});

async function allBank() {
  await ensureBase();
  return loadBank(seasons.filter(hasContent).map((s) => s.topic));
}

async function startMistakes() {
  setPage("Patente · mistakes");
  const qs = practiceSet(await allBank(), mistakeIds(P()), 20);
  const back = () => showPatente("practice");
  const sh = shell(T("pt_mistakes"), back);
  runQuiz(sh, qs, ({ right, total }) => {
    addXp(right ? 10 : 0);
    doneScreen({ emoji: "🧯", title: T("pt_mistakes"), lines: [T("pt_quizDone", { a: right, b: total }), T("pt_mistakesSub", { n: mistakeIds(P()).length })], xp: right ? 10 : 0, onContinue: back });
  });
}

async function startReview() {
  setPage("Patente · review");
  const due = dueItems(P());
  const bank = await allBank();
  const all = new Map([
    ...glossary.map((t) => ["g:" + t.id, { id: "g:" + t.id, it: t.it, text: t }]),
    ...[...signs.values()].map((s) => ["s:" + s.id, { id: "s:" + s.id, img: s.img, alt: s.alt, it: s.name.it, text: s.name }])
  ]);
  const cards = due.filter((id) => all.has(id)).slice(0, 20).map((id) => all.get(id));
  const qs = practiceSet(bank, due.filter((id) => id.startsWith("q:")).map((id) => id.slice(2)), 20);
  const back = () => showPatente("practice");
  const sh = shell(T("pt_due"), back);
  runCards(sh, cards, () => runQuiz(sh, qs, ({ right, total }) => {
    addXp(10);
    doneScreen({ emoji: "🔁", title: T("pt_due"), lines: total ? [T("pt_quizDone", { a: right, b: total })] : [], xp: 10, onContinue: back });
  }, [0.5, 1]), [0, 0.5]);
}

async function startSeasonTest(s) {
  const t = testRules(s);
  const bank = await loadBank([s.topic]);
  runExam({
    kind: "season", season: s, title: `${T("pt_seasonTest")} · ${T("pt_season", { n: s.n })}`,
    questions: generateSeasonTest(bank, s.n, { count: t.questions }), seconds: t.seconds, maxErrors: t.maxErrors,
    onExit: () => showPatente(tab), again: () => guard(startSeasonTest)(s)
  });
}

async function startFullExam() {
  await ensureBase();
  const topics = seasons.filter(hasContent).map((s) => s.topic); // topics without statements yet are skipped
  const { questions } = generateExam(await loadBank(topics), { topics });
  runExam({ kind: "exam", title: T("pt_fullExam"), questions, seconds: EXAM.seconds, maxErrors: EXAM.maxErrors, onExit: () => showPatente("practice"), again: guard(startFullExam) });
}

// ---------- Timed test (season tests and the exam simulation) ----------
// Like the Ministry's quiz screen: one statement at a time, groups of ten, a summary page, hand in or time runs out.
function runExam({ kind, season, title, questions, seconds, maxErrors, onExit, again }) {
  setPage(kind === "exam" ? "Patente · full exam" : `Patente · season ${season?.n} test`);
  const answers = {};
  const size = EXAM.pageSize;
  const started = Date.now();
  const translated = new Set(); // questions whose translation the learner opened (it stays open when they come back)
  let pos = 0, view = "q", finished = false, timer = null;

  const clock = h("span", { class: "pt-clock", role: "timer", "aria-label": T("pt_timeLeft") }, formatClock(seconds));
  const groups = h("div", { class: "pt-groups" });
  const cells = h("div", { class: "pt-cells" });
  const body = h("main", { class: "lesson-body pt-body" });
  const status = h("span", { class: "muted small" });
  const actions = h("div", { class: "foot-actions" });
  mount(h("div", { class: "lesson pt-exam" },
    h("header", { class: "lesson-top pt-exam-top" },
      btn("✕", leave, "icon-btn", { "aria-label": T("back") }),
      h("span", { class: "lesson-title hide-sm" }, title),
      h("span", { class: "pt-clock-box" }, h("span", { "aria-hidden": "true" }, "⏱ "), clock),
      btn(T("pt_summary"), () => { view = "summary"; render(); }, "btn secondary small")),
    h("nav", { class: "pt-exam-nav", "aria-label": T("pt_summary") }, groups, cells),
    body,
    h("footer", { class: "lesson-foot" }, h("div", { class: "foot-inner" }, status, actions))));

  const answeredCount = () => questions.filter((q) => q.id in answers).length;
  const go = (n, focus) => { pos = Math.max(0, Math.min(questions.length - 1, n)); view = "q"; render(focus); };
  const setAnswer = (q, v) => {
    if (!EXAM.canChangeAnswers && q.id in answers) return;
    answers[q.id] = v;
    render(".pt-tf.selected");
  };

  function render(focus) {
    const g = Math.floor(pos / size);
    groups.replaceChildren(...Array.from({ length: Math.ceil(questions.length / size) }, (_, k) =>
      h("button", { type: "button", class: "pt-group" + (k === g ? " active" : ""), "aria-pressed": String(k === g), onclick: () => go(k * size, ".pt-group.active") },
        `${k * size + 1}–${Math.min((k + 1) * size, questions.length)}`)));
    cells.replaceChildren(...questions.slice(g * size, (g + 1) * size).map((q, k) => {
      const n = g * size + k, has = q.id in answers;
      return h("button", {
        type: "button", class: "pt-cell" + (has ? " answered" : "") + (n === pos && view === "q" ? " current" : ""),
        "aria-label": T("pt_question", { n: n + 1, t: questions.length }) + (has ? ` · ${T(answers[q.id] ? "pt_vero" : "pt_falso")}` : ""),
        "aria-current": n === pos && view === "q" ? "step" : null, onclick: () => go(n, ".pt-cell.current")
      }, String(n + 1));
    }));
    status.textContent = T("pt_answered", { a: answeredCount(), b: questions.length });

    if (view === "summary") {
      body.replaceChildren(h("div", { class: "exercise pt-page" },
        h("h1", { class: "ex-title" }, T("pt_summary")),
        h("div", { class: "pt-summary" }, questions.map((q, n) => h("button", { type: "button", class: "pt-sum-row" + (q.id in answers ? " answered" : ""), onclick: () => go(n) },
          h("span", { class: "pt-sum-n" }, n + 1),
          h("span", { class: "pt-sum-text grow", ...IT }, q.it),
          h("span", { class: "pt-sum-ans" }, q.id in answers ? (answers[q.id] ? "V" : "F") : "—"))))));
      actions.replaceChildren(btn(T("pt_submit"), () => submit(false), "btn primary big"));
    } else {
      const q = questions[pos];
      const choice = (v) => h("button", { class: "choice pt-tf" + (answers[q.id] === v ? " selected" : ""), type: "button", "aria-pressed": String(answers[q.id] === v), onclick: () => setAnswer(q, v) },
        h("span", { class: "key" }, v ? "V" : "F"), T(v ? "pt_vero" : "pt_falso"));
      const fig = q.fig && signs.get(q.fig);
      body.replaceChildren(h("div", { class: "exercise pt-page" },
        h("span", { class: "pt-step" }, T("pt_question", { n: pos + 1, t: questions.length })),
        fig ? figureEl(fig, { compact: true }) : null,
        testStatement(q, translated.has(q.id), (open) => { open ? translated.add(q.id) : translated.delete(q.id); }),
        h("div", { class: "pt-tf-row" }, choice(true), choice(false))));
      const last = pos === questions.length - 1;
      actions.replaceChildren(
        btn(T("pt_prev"), () => go(pos - 1), "btn ghost", { disabled: pos === 0 }),
        last ? btn(T("pt_summary"), () => { view = "summary"; render(); }, "btn primary big") : btn(T("pt_next"), () => go(pos + 1), "btn primary big"));
    }
    if (focus) document.querySelector(focus)?.focus();
  }

  async function leave() {
    if (!finished && !(await ask(T("pt_leaveConfirm"), { ok: T("dlg_leave") }))) return;
    if (!clock.isConnected) return; // the test was handed in meanwhile
    finished = true;
    timer?.stop();
    onExit();
  }

  async function submit(auto) {
    if (finished) return;
    if (!auto) {
      const blank = questions.length - answeredCount();
      if (!(await ask(blank ? T("pt_submitConfirm", { n: blank }) : T("pt_submitConfirmAll"), { ok: T("pt_submit") }))) return;
      if (finished) return; // time ran out while the question was open
    }
    finished = true;
    timer?.stop();
    const score = scoreSheet(questions, answers, { maxErrors, blankIsError: EXAM.blankIsError });
    const p = P();
    for (const r of score.rows) recordAnswer(p, r.id, r.ok);
    const attempt = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      at: new Date().toISOString(), kind, season: season?.id || null,
      seconds: Math.min(seconds, Math.round((Date.now() - started) / 1000)), limit: seconds,
      total: score.total, errors: score.errors, blank: score.blank, maxErrors, passed: score.passed,
      perTopic: score.perTopic, sheet: score.rows.map((r) => [r.id, r.given])
    };
    p.attempts.push(attempt);
    p.attempts.forEach((a, i) => { if (i < p.attempts.length - MAX_FULL_SHEETS) delete a.sheet; });
    if (season) {
      const prev = p.seasons[season.id] || {};
      p.seasons[season.id] = { ...prev, passed: Boolean(prev.passed || score.passed), best: typeof prev.best === "number" ? Math.min(prev.best, score.errors) : score.errors, at: Date.now() };
    }
    addXp(score.passed ? (kind === "exam" ? 30 : 20) : 5);
    showResult(attempt, questions, { timeUp: auto, onExit, again });
    if (score.passed && window.confetti) window.confetti({ particleCount: 140, spread: 90, origin: { y: 0.3 } });
  }

  ctx.setKeys((e) => {
    if (finished || e.target.closest?.("input, select, textarea")) return;
    if (view === "q" && /^[vV1]$/.test(e.key)) setAnswer(questions[pos], true);
    else if (view === "q" && /^[fF2]$/.test(e.key)) setAnswer(questions[pos], false);
    else if (view === "q" && /^[tT]$/.test(e.key)) body.querySelector(".pt-trans-btn")?.click();
    else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const forward = (e.key === "ArrowRight") !== (document.documentElement.dir === "rtl");
      go(pos + (forward ? 1 : -1));
    }
  });

  render();
  timer = createCountdown(seconds, {
    onTick: (s) => {
      if (!clock.isConnected) return timer?.stop();
      clock.textContent = formatClock(s);
      clock.classList.toggle("low", s <= 60);
    },
    onEnd: () => { if (EXAM.autoSubmit && clock.isConnected) submit(true); }
  });
}

// Results: pass/fail, errors per topic and every statement with both languages and the explanation.
function showResult(attempt, questions, { timeUp = false, onExit, again } = {}) {
  setPage("Patente · exam result");
  const given = Object.fromEntries(attempt.sheet || []);
  const ans = (v) => (v === true ? T("pt_vero") : v === false ? T("pt_falso") : T("pt_noAnswer"));
  const main = mainLang();
  const topics = Object.entries(attempt.perTopic || {}).sort((a, b) => a[0] - b[0]);
  mount(h("div", { class: "pt-result" },
    h("div", { class: "result-card" },
      timeUp ? h("p", { class: "pt-timeup", role: "alert" }, T("pt_timeUp")) : null,
      h("div", { class: "complete-emoji", "aria-hidden": "true" }, attempt.passed ? "🏆" : "📚"),
      h("h1", {}, T(attempt.passed ? "pt_resultPassed" : "pt_resultFailed")),
      h("div", { class: "result-stats" },
        h("div", { class: "rs " + (attempt.passed ? "acc" : "bad") }, h("span", {}, T("pt_errLbl")), h("strong", { dir: "ltr" }, `${attempt.errors} / ${attempt.maxErrors}`)),
        h("div", { class: "rs xp" }, h("span", {}, T("pt_blankLbl")), h("strong", {}, attempt.blank)),
        h("div", { class: "rs time" }, h("span", {}, T("time")), h("strong", { dir: "ltr" }, formatClock(attempt.seconds)))),
      h("p", { class: "muted" }, T("pt_errors", { n: attempt.errors, m: attempt.maxErrors }) + (attempt.blank ? " · " + T("pt_blank", { n: attempt.blank }) : "")),
      h("div", { class: "pt-result-actions" },
        again ? btn(T("pt_again"), again, "btn secondary") : null,
        btn(T("continue"), onExit, "btn primary"))),
    topics.length ? h("section", { class: "card-list pt-topics" },
      h("h2", {}, T("pt_byTopic")),
      topics.map(([t, [ok, n]]) => {
        const s = seasons.find((x) => x.topic === Number(t));
        return h("div", { class: "pt-topic-row" },
          h("span", { class: "grow" }, h("strong", {}, T("pt_topic", { n: t })), s ? h("span", { class: "muted small" }, " · ", h("span", langAttrs(main), s.title[main])) : null),
          h("span", { class: "pt-bar", "aria-hidden": "true" }, h("span", { style: { width: (ok / n) * 100 + "%" } })),
          h("span", { class: "pt-topic-score" }, `${ok}/${n}`));
      })) : null,
    questions.length ? h("section", { class: "pt-review-list" },
      h("h2", {}, T("pt_reviewSheet")),
      questions.map((q, n) => {
        const g = given[q.id] ?? null, ok = g === q.answer;
        const fig = q.fig && signs.get(q.fig);
        return h("article", { class: "pt-review " + (ok ? "ok" : "bad") },
          h("div", { class: "pt-review-head" },
            h("span", { class: "pt-review-n" }, n + 1),
            h("span", { class: "pt-review-mark", "aria-hidden": "true" }, ok ? "✓" : "✕"),
            h("span", { class: "grow small" }, `${T("pt_yourAnswer", { a: ans(g) })} · ${T("pt_answerIs", { a: ans(q.answer) })}`)),
          fig ? figureEl(fig, { compact: true }) : null,
          h("p", { class: "pt-st-text", ...IT }, q.it),
          h("p", { class: "pt-trans", ...TR() }, tx(q)),
          h("div", { class: "pt-why" }, h("p", IT, q.why.it), h("p", TR(), tx(q.why))));
      })) : null));
  ctx.setKeys(null);
}

async function showAttempt(a) {
  await ensureBase();
  const bank = await loadBank(Object.keys(a.perTopic || {}).map(Number));
  const byId = new Map(bank.map((q) => [q.id, q]));
  const questions = (a.sheet || []).map(([id]) => byId.get(id)).filter(Boolean);
  showResult(a, questions, { onExit: () => showPatente("practice") });
}
