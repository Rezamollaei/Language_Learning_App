import { UNITS, LEVEL_IDS, ONBOARDING, LESSONS_PER_UNIT, START_LEVEL } from "./content.js";
import { APP_NAME } from "./config.js";
import { LANGUAGE_LIST, isLanguage } from "./languages.js";
import { h, flag, today, speak, langAttrs } from "./util.js";
import { buildLesson, buildPractice, renderExercise } from "./exercises.js";
import { createPlacement } from "./placement.js";
import { startHeartbeat, setPage } from "./heartbeat.js";
import { T, setUiLang, langName, praise, addStrings } from "./i18n.js";
import * as store from "./store.js";
import { initPatente, showPatente, startPatenteOnboarding } from "./patente/views.js";
import { ask, notify, dialogOpen, closeDialog } from "./dialog.js";
import { supportView, supportLine } from "./support.js";
import { onboardingStage, langReady as courseReady, patenteReady as hasPatente, emailProblem, passwordProblem, confirmProblem, nameProblem, SETUP_STEPS, MIN_PASSWORD } from "./onboarding.js";
import { ONBOARDING_STRINGS } from "./onboarding-strings.js";

addStrings(ONBOARDING_STRINGS);

const app = document.getElementById("app");
let data = null;
let tab = "learn";
let keyHandler = null;

const UNIT_ICONS = {
  greetings: "👋", food: "🍝", people: "👪", town: "🏙️", daily: "⏰", travel: "🧳", work: "💼",
  health: "🩺", society: "🗳️", science: "🔬", debate: "🎤", economy: "📊", precise: "🖋️", literature: "📜"
};
const unitIcon = (u) => u.icon || UNIT_ICONS[u.id] || "📘";
const LESSON_ICONS = ["🔤", "🧩", "💬"];
// Before the course grew to 60 units, the starting point was saved as a unit number in this order.
const OLD_START_LEVELS = ["A1", "A1", "A1", "A2", "A2", "A2", "B1", "B1", "B2", "B2", "C1", "C1", "C2", "C2"];

document.addEventListener("keydown", (e) => { if (!dialogOpen()) keyHandler?.(e); });
// Marks the page as scrolled, so the top bar shows a line under it (css: .scrolled .top-stats).
const markScrolled = () => document.documentElement.classList.toggle("scrolled", window.scrollY > 4);
window.addEventListener("scroll", markScrolled, { passive: true });
document.addEventListener("click", (e) => {
  if (!e.target.closest(".course-switch")) document.querySelectorAll(".course-menu").forEach((m) => (m.hidden = true));
});

// ---------- helpers ----------
function mount(...children) {
  closeDialog();
  keyHandler = null;
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  app.replaceChildren(...children);
  window.scrollTo({ top: 0 });
}
const save = () => store.saveData(data);

// A short message at the bottom of the screen (shown at most once a minute).
let lastToast = 0;
function toast(text) {
  if (Date.now() - lastToast < 60000) return;
  lastToast = Date.now();
  const el = h("div", { class: "toast", role: "status" }, text);
  document.body.append(el);
  setTimeout(() => el.remove(), 6000);
}
// The learner's photo, or the first letter of their name.
function avatarEl(cls) {
  const p = data.profile;
  return p.avatar ? h("img", { class: cls + " photo", src: p.avatar, alt: "" }) : h("div", { class: cls }, (p.name || "?").slice(0, 1).toUpperCase());
}
// Crop a picture to a square and shrink it to 256×256 (about 20 KB), so it fits in the saved progress.
async function photoToDataUrl(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((ok, bad) => { const i = new Image(); i.onload = () => ok(i); i.onerror = bad; i.src = url; });
    const side = Math.min(img.naturalWidth, img.naturalHeight);
    if (!side) throw new Error("empty image");
    const size = 256;
    const canvas = Object.assign(document.createElement("canvas"), { width: size, height: size });
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, size, size);
    ctx.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, size, size);
    return canvas.toDataURL("image/jpeg", 0.85);
  } finally {
    URL.revokeObjectURL(url);
  }
}
const course = () => syncCourse(data.courses[data.profile.target]);

// The saved starting point is a level; the unit number is worked out from it, so adding units never breaks progress.
function syncCourse(c) {
  if (!c) return c;
  if (!c.startLevel) c.startLevel = OLD_START_LEVELS[c.startUnit || 0] || "A1";
  c.startUnit = Math.max(0, UNITS.findIndex((u) => u.level === c.startLevel));
  return c;
}
const lang = () => data.profile.target;
const native = () => data.profile.native || "en";
const goal = () => Number(data.profile.answers.goal || 20);
const unitTitle = (u) => u.title[native()];
const levelName = (id) => T("lv_" + id);
const yesterday = () => new Date(Date.now() - 86400000).toLocaleDateString("en-CA");

function refreshDay() {
  const t = today();
  if (data.todayDate !== t) { data.todayDate = t; data.todayXp = 0; }
  if (data.lastDay && data.lastDay !== t && data.lastDay !== yesterday()) data.streak = 0;
}

function addXp(amount) {
  refreshDay();
  const t = today();
  if (data.lastDay !== t) data.streak = data.lastDay === yesterday() ? data.streak + 1 : 1;
  data.lastDay = t;
  data.xp += amount;
  data.todayXp += amount;
  course().xp = (course().xp || 0) + amount;
  save();
}

const logo = () => h("div", { class: "logo" }, h("span", { class: "logo-mark" }, h("img", { src: "img/brand/lingora-mark.png", alt: "", width: "40", height: "40" })), h("span", {}, APP_NAME));
const btn = (label, onclick, cls = "btn primary", attrs = {}) => h("button", { class: cls, type: "button", onclick, ...attrs }, label);

// Password input with an eye button that shows or hides what was typed. Returns the input;
// put input.passBox in the page instead of the input itself.
const EYE = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.9 5.2A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/><line x1="2" y1="2" x2="22" y2="22"/></svg>';
const withEye = (input) => {
  const eye = h("button", { type: "button", class: "pass-eye" });
  const draw = () => {
    const shown = input.type === "text";
    eye.innerHTML = shown ? EYE_OFF : EYE;
    eye.setAttribute("aria-label", T(shown ? "ob_hidePass" : "ob_showPass"));
    eye.setAttribute("aria-pressed", String(shown));
  };
  eye.addEventListener("click", () => { input.type = input.type === "password" ? "text" : "password"; draw(); input.focus(); });
  draw();
  input.passBox = h("span", { class: "pass-box", dir: "ltr" }, input, eye);
  return input;
};

function guessUiLang() {
  const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
  return isLanguage(nav) ? nav : "en";
}

// ---------- Welcome ----------
function showWelcome() {
  setPage("Welcome");
  setUiLang(data?.profile?.native || guessUiLang());
  mount(h("div", { class: "welcome" },
    h("header", { class: "welcome-top" }, logo()),
    h("div", { class: "welcome-body" },
      h("div", { class: "welcome-art", "aria-hidden": "true" },
        h("span", { class: "bubble-art b1" }, "Ciao!"), h("span", { class: "bubble-art b2" }, "¡Hola!"),
        h("span", { class: "bubble-art b3" }, "Merhaba"), h("span", { class: "bubble-art b4", dir: "rtl" }, "سلام"),
        h("span", { class: "bubble-art b5" }, "Bonjour"), h("span", { class: "bubble-art b6" }, "Hallo"),
        h("span", { class: "bubble-art b7" }, "Привет!"),
        h("span", { class: "welcome-emoji" }, "🌍")),
      h("div", { class: "welcome-text" },
        h("h1", {}, T("tagline")),
        h("p", { class: "muted" }, T("taglineSub")),
        h("div", { class: "level-strip", "aria-hidden": "true" }, LEVEL_IDS.map((id) => h("span", {}, id))),
        h("div", { class: "stack" },
          btn(T("getStarted"), () => (store.accountsEnabled() ? showSignup() : showTrackChoice()), "btn primary big"),
          store.accountsEnabled() ? btn(T("haveAccount"), () => showAuth("login"), "btn secondary big") : null)))));
}

// ---------- Courses: language or Italian driving licence (Patente) ----------
const langReady = () => courseReady(data);
const patenteReady = () => hasPatente(data);
// True while a new learner is still in the 3 set-up steps (not when adding a second language later).
const inSetup = () => !langReady() && !patenteReady();
// "Step 2 of 3" for the top bar, only during set-up.
const stepBadge = (n) => (inSetup() ? h("span", { class: "step-badge" }, T("ob_step", { n, t: SETUP_STEPS })) : null);

// Open whichever course the learner is following (data.track), or the set-up step they stopped at.
function enterApp() {
  const u = store.currentUser();
  if (u) {
    data = data || store.emptyData();
    if (!data.profile.name && u.user_metadata?.name) { data.profile.name = u.user_metadata.name; save(); }
  }
  if (!data) return showWelcome();
  const stage = onboardingStage(data, { accounts: store.accountsEnabled(), user: u });
  // Guests (no account) who already follow a course keep using it in this browser.
  if (stage === "account" && !langReady() && !patenteReady()) return showWelcome();
  if (stage === "track" || (stage === "account" && !data.track)) return showTrackChoice();
  if (data.track === "patente") return patenteReady() ? showPatente() : startPatenteOnboarding();
  return langReady() ? showHome() : startOnboarding(0);
}

function switchTrack(track) {
  data.track = track;
  save();
  enterApp();
}

function showTrackChoice() {
  setPage("Choose course");
  if (!data) data = store.emptyData();
  setUiLang(data.profile.native || guessUiLang());
  const prev = langReady() ? "lang" : patenteReady() ? "patente" : null;
  const back = prev ? () => switchTrack(prev) : store.currentUser() ? () => showSignup() : showWelcome;
  const option = (track, icon, label, hint) => h("button", { class: "option tall" + (data.track === track ? " selected" : ""), type: "button", onclick: () => switchTrack(track) },
    h("span", { class: "option-icon big", "aria-hidden": "true" }, icon), h("span", { class: "option-label" }, label), h("span", { class: "option-hint" }, hint));
  mount(h("div", { class: "onboard" },
    h("header", { class: "onboard-top" }, back ? btn("←", back, "icon-btn back-btn", { "aria-label": T("back") }) : null, logo(), h("span", { class: "grow" }), stepBadge(2)),
    h("main", { class: "onboard-body" },
      h("div", { class: "guide" }, h("span", { class: "guide-face" }, "🦊"),
        h("div", { class: "guide-bubble" }, h("strong", {}, T("pt_trackTitle")), h("span", {}, T("pt_trackSub")))),
      h("div", { class: "option-grid two" },
        option("lang", "🌍", T("pt_trackLang"), T("pt_trackLangSub")),
        option("patente", "🚗", T("pt_trackPatente"), T("pt_trackPatenteSub"))))));
}

// ---------- Onboarding ----------
// Steps: 0 native language, 1 name (skipped when the account already gave it), 2 language to learn, 3.. questions, last: placement choice.
const QUESTION_START = 3;
const TOTAL_STEPS = QUESTION_START + ONBOARDING.length + 1;

function startOnboarding(fromStep = 0) {
  setPage("Language · set-up");
  if (!data) data = store.emptyData();
  if (!data.profile.native) data.profile.native = guessUiLang();
  const u = store.currentUser();
  if (u && !data.profile.name) data.profile.name = u.user_metadata?.name || "";
  showStep(fromStep === 1 && nameKnown() ? 2 : fromStep);
}
const nameKnown = () => Boolean(store.currentUser() && data.profile.name);

function placedCourses() {
  return Object.keys(data.courses).filter((c) => data.courses[c].placementDone && isLanguage(c) && c !== native());
}

function goBack(step) {
  const placed = placedCourses();
  if (step === 0 || (step === 2 && placed.length)) {
    if (!placed.length) return showTrackChoice();
    if (!placed.includes(data.profile.target)) data.profile.target = placed[0];
    save();
    return showHome();
  }
  showStep(step === 2 && nameKnown() ? 0 : step - 1);
}

function onboardingFrame(step, title, sub, body, { canContinue = true, onContinue, continueLabel = T("continue") } = {}) {
  const cont = btn(continueLabel, onContinue, "btn primary big", { disabled: !canContinue });
  const frame = h("div", { class: "onboard" },
    h("header", { class: "onboard-top" },
      btn("←", () => goBack(step), "icon-btn back-btn", { "aria-label": T("back") }),
      h("div", { class: "progress" }, h("div", { class: "progress-fill", style: { width: ((step + 1) / TOTAL_STEPS) * 100 + "%" } })), stepBadge(3)),
    h("main", { class: "onboard-body" },
      h("div", { class: "guide" }, h("span", { class: "guide-face" }, "🦊"), h("div", { class: "guide-bubble" }, h("strong", {}, title), sub ? h("span", {}, sub) : null)),
      body),
    h("footer", { class: "onboard-foot" }, cont));
  keyHandler = (e) => { if (e.key === "Enter" && !cont.disabled && document.activeElement?.tagName !== "BUTTON") cont.click(); };
  return frame;
}

function optionGrid(options, current, onPick, cls = "option") {
  return h("div", { class: "option-grid" }, options.map((o) => h("button", {
    class: cls + (current === o.value ? " selected" : ""), type: "button", onclick: () => onPick(o.value)
  }, o.iconEl || (o.icon ? h("span", { class: "option-icon" }, o.icon) : null),
  h("span", { class: "option-label", ...(o.labelLang ? langAttrs(o.labelLang) : {}) }, o.label),
  o.hint ? h("span", { class: "option-hint", ...(o.hintLang ? langAttrs(o.hintLang) : {}) }, o.hint) : null)));
}

function showStep(step) {
  const p = data.profile;
  setUiLang(p.native);
  if (step === 0) {
    const opts = LANGUAGE_LIST.map((l) => ({ value: l.code, label: l.native, labelLang: l.code, iconEl: flag(l.code, 44) }));
    return mount(onboardingFrame(step, T("guideHi"), T("whichSpeak"), optionGrid(opts, p.native, (v) => {
      p.native = v;
      if (p.target === v) p.target = null;
      save();
      showStep(0);
    }, "option lang"), { canContinue: Boolean(p.native), onContinue: () => showStep(nameKnown() ? 2 : 1) }));
  }
  if (step === 1) {
    const input = h("input", { class: "text-answer", type: "text", value: p.name, placeholder: T("namePh"), maxlength: "40", autocomplete: "given-name" });
    const frame = onboardingFrame(step, T("guideHi"), T("askName"), h("div", { class: "narrow" }, input), {
      canContinue: Boolean(p.name.trim()),
      onContinue: () => { p.name = input.value.trim(); save(); showStep(2); }
    });
    mount(frame);
    const cont = frame.querySelector(".onboard-foot .btn");
    input.addEventListener("input", () => (cont.disabled = !input.value.trim()));
    input.focus();
    return;
  }
  if (step === 2) {
    const opts = LANGUAGE_LIST.filter((l) => l.code !== p.native).map((l) => ({
      value: l.code, label: langName(l.code), hint: l.native, hintLang: l.code, iconEl: flag(l.code, 56)
    }));
    return mount(onboardingFrame(step, T("niceMeet", { name: p.name }), T("whatLearn") + " " + T("addLater"),
      optionGrid(opts, p.target, (v) => { p.target = v; save(); showStep(2); }, "option lang"),
      { canContinue: Boolean(p.target && p.target !== p.native), onContinue: () => showStep(3) }));
  }
  const qi = step - QUESTION_START;
  if (qi < ONBOARDING.length) {
    const q = ONBOARDING[qi];
    const opts = q.options.map((o) => ({ ...o, label: T(q.prefix + o.value) }));
    return mount(onboardingFrame(step, T(q.title, { lang: langName(lang(), { inText: true }) }), T(q.sub),
      optionGrid(opts, p.answers[q.id], (v) => { p.answers[q.id] = v; save(); showStep(step); }),
      { canContinue: Boolean(p.answers[q.id]), onContinue: () => showStep(step + 1) }));
  }
  mount(onboardingFrame(step, T("findLevel"), T("findLevelSub"),
    h("div", { class: "option-grid two" },
      h("button", { class: "option tall", type: "button", onclick: () => startPlacement() },
        h("span", { class: "option-icon big" }, "🧭"), h("span", { class: "option-label" }, T("takeTest")), h("span", { class: "option-hint" }, T("takeTestHint"))),
      h("button", { class: "option tall", type: "button", onclick: () => finishPlacement(-1) },
        h("span", { class: "option-icon big" }, "🌱"), h("span", { class: "option-label" }, T("fromScratch")), h("span", { class: "option-hint" }, T("fromScratchHint")))),
    { canContinue: false, continueLabel: T("chooseAbove") }));
}

function ensureCourse(code) {
  if (!data.courses[code]) data.courses[code] = { level: null, startLevel: "A1", startUnit: 0, placementDone: false, completed: {}, mistakes: {}, xp: 0 };
  return data.courses[code];
}

// ---------- Placement test ----------
function startPlacement() {
  setPage("Language · placement test");
  ensureCourse(lang());
  const placement = createPlacement(lang(), START_LEVEL[data.profile.answers.experience] ?? 0);
  runSession({
    mode: "placement",
    title: T("placement"),
    adaptive: placement,
    onExit: () => (course().placementDone ? showHome() : showStep(TOTAL_STEPS - 1)),
    onFinish: () => finishPlacement(placement.result())
  });
}

function finishPlacement(passed) {
  const c = ensureCourse(lang());
  const levelId = passed < 0 ? "Pre-A1" : LEVEL_IDS[passed];
  const startLevel = LEVEL_IDS[Math.min(passed + 1, LEVEL_IDS.length - 1)];
  c.level = levelId;
  c.startLevel = startLevel;
  syncCourse(c);
  c.placementDone = true;
  data.track = "lang";
  save();
  const startUnit = UNITS[c.startUnit];
  mount(h("div", { class: "result-screen" },
    h("div", { class: "result-card" },
      h("div", { class: "level-scale" }, ["Pre-A1", ...LEVEL_IDS].map((id) => h("span", { class: "ls" + (id === levelId ? " on" : "") + (["Pre-A1", ...LEVEL_IDS].indexOf(id) < ["Pre-A1", ...LEVEL_IDS].indexOf(levelId) ? " below" : "") }, id))),
      h("div", { class: "level-badge" }, h("span", { class: "level-id" }, levelId), h("span", {}, levelName(levelId))),
      h("h1", {}, T("yourLevel", { name: data.profile.name, lang: langName(lang(), { inText: true }), level: levelId })),
      h("p", { class: "muted" }, T("lvt_" + levelId)),
      h("div", { class: "start-at" }, h("span", { class: "unit-icon", style: { background: startUnit.color } }, unitIcon(startUnit)),
        h("div", {}, h("strong", {}, T("startAt", { n: c.startUnit + 1, title: unitTitle(startUnit) })), h("span", { class: "muted" }, startUnit.desc[native()]))),
      btn(T("letsStart"), () => afterPlacement(), "btn primary big"))));
  if (passed >= 0 && window.confetti) window.confetti({ particleCount: 120, spread: 80, origin: { y: 0.35 } });
}

function afterPlacement() {
  if (store.accountsEnabled() && !store.currentUser()) showAuth("signup");
  else showHome("learn");
}

// ---------- Log in ----------
// showAuth("signup") opens the account step instead (showSignup).
function showAuth(mode = "login") {
  if (mode === "signup") return showSignup();
  setPage("Log in");
  const msg = h("p", { class: "form-msg", role: "status" });
  const email = h("input", { type: "email", required: true, placeholder: T("email"), autocomplete: "email", dir: "ltr" });
  const pass = withEye(h("input", { type: "password", required: true, placeholder: T("ob_password"), autocomplete: "current-password", dir: "ltr" }));
  const submit = h("button", { class: "btn primary big", type: "submit" }, T("login"));
  const setMsg = (text, cls = "") => { msg.className = "form-msg " + cls; msg.textContent = text; };
  const form = h("form", { class: "auth-form", onsubmit: async (e) => {
    e.preventDefault();
    submit.disabled = true;
    setMsg(T("oneMoment"));
    try {
      await store.signIn(email.value.trim(), pass.value);
      try { data = await store.loadData(); }
      catch (loadErr) { console.error(loadErr); setMsg(T("loadFailed") + (loadErr?.message ? ` (${loadErr.message})` : ""), "bad"); submit.disabled = false; return; }
      data = data || store.emptyData();
      if (data.profile?.native) setUiLang(data.profile.native);
      enterApp(); // carries on at the set-up step the learner stopped at, or opens their course
    } catch (err) {
      setMsg(friendlyAuthError(err), "bad");
      submit.disabled = false;
      // Account not confirmed yet: send a fresh code (the first one may be lost or expired) and ask for it.
      if (/email not confirmed/i.test(err?.message || "")) return showVerify(email.value.trim(), { sendNow: true });
    }
  } }, email, pass.passBox, msg, submit);

  mount(h("div", { class: "auth" },
    h("header", { class: "welcome-top" }, btn("←", () => (langReady() || patenteReady() ? enterApp() : showWelcome()), "icon-btn back-btn", { "aria-label": T("back") }), logo()),
    h("main", { class: "auth-card" },
      h("h1", {}, T("welcomeBack")),
      h("p", { class: "muted" }, T("welcomeBackSub")),
      form,
      h("button", { class: "link-btn", type: "button", onclick: async () => {
        if (!email.value) return setMsg(T("typeEmailFirst"), "bad");
        try { await store.resetPassword(email.value.trim()); setMsg(T("resetSent"), "good"); }
        catch (err) { setMsg(friendlyAuthError(err), "bad"); }
      } }, T("forgot")),
      h("div", { class: "auth-switch" },
        h("span", {}, T("newHere") + " ", h("button", { class: "link-btn", type: "button", onclick: () => showSignup() }, T("getStarted")))),
      supportLine(() => showSupportPage()))));
  email.focus();
}

// ---------- Support form outside the courses ----------
// From "Need help?" on the log-in, sign-up and code pages, for people who can't get into the app.
function showSupportPage() {
  setPage("Support");
  const back = app.firstElementChild; // the page we came from, shown again by ←
  mount(h("div", { class: "auth support-page" },
    h("header", { class: "welcome-top" }, btn("←", () => (back ? mount(back) : showWelcome()), "icon-btn back-btn", { "aria-label": T("back") }), logo()),
    h("main", { class: "support-standalone" }, supportView({ name: data?.profile?.name || "", course: data?.track || "", onDone: () => (back ? mount(back) : showWelcome()) }))));
}

// ---------- Confirm the email with a code ----------
// After signing up (or logging in to an account that was never confirmed) Supabase emails a code.
// A code, not a link: it works the same in the website and in a future phone app, and on any device.
const CODE_WAIT = 60; // seconds before another code can be sent (Supabase allows one a minute)
function showVerify(email, { sendNow = false } = {}) {
  setPage("Verify email");
  const msg = h("p", { class: "form-msg", role: "status" });
  const setMsg = (text, cls = "") => { msg.className = "form-msg " + cls; msg.textContent = text; };
  const code = h("input", {
    class: "code-input", type: "text", inputmode: "numeric", autocomplete: "one-time-code", pattern: "[0-9]*",
    maxlength: "10", dir: "ltr", "aria-label": T("ver_code"), placeholder: "••••••",
    oninput: () => { code.value = code.value.replace(/\D/g, ""); if (code.value.length === 6) form.requestSubmit(); }
  });
  const submit = h("button", { class: "btn primary big", type: "submit" }, T("ver_button"));
  const resend = h("button", { class: "link-btn", type: "button" }, T("ver_resend"));
  let timer = null;
  const wait = (s) => {
    clearInterval(timer);
    let left = s;
    const tick = () => {
      resend.disabled = left > 0;
      resend.textContent = left > 0 ? T("ver_resendIn", { s: left }) : T("ver_resend");
      if (left-- <= 0) clearInterval(timer);
    };
    tick();
    timer = setInterval(tick, 1000);
  };
  const send = async () => {
    resend.disabled = true;
    try { await store.resendConfirmation(email); setMsg(T("ver_sent"), "good"); wait(CODE_WAIT); }
    catch (err) {
      const s = Number((err?.message || "").match(/after (\d+) seconds?/)?.[1]);
      if (s) { setMsg(T("ver_wait", { s }), ""); wait(s); }
      else { setMsg(friendlyAuthError(err), "bad"); resend.disabled = false; }
    }
  };
  resend.addEventListener("click", send);
  const form = h("form", { class: "auth-form", novalidate: true, onsubmit: async (e) => {
    e.preventDefault();
    const value = code.value.trim();
    if (value.length < 6) { setMsg(T("ver_needCode"), "bad"); return code.focus(); }
    submit.disabled = true;
    setMsg(T("oneMoment"));
    try {
      await store.verifySignupCode(email, value);
      try { data = (await store.loadData()) || data || store.emptyData(); }
      catch (loadErr) { console.error(loadErr); setMsg(T("loadFailed"), "bad"); submit.disabled = false; return; }
      clearInterval(timer);
      if (data.profile?.native) setUiLang(data.profile.native);
      enterApp(); // carries on at step 2 (what to study)
    } catch (err) {
      submit.disabled = false;
      setMsg(/expired|invalid|token/i.test(err?.message || "") ? T("ver_bad") : friendlyAuthError(err), "bad");
      code.select();
    }
  } }, h("label", { class: "field-block" }, h("span", { class: "field-hint" }, T("ver_code")), code), msg, submit);

  const [before, after] = T("ver_sub").split("{email}");
  mount(h("div", { class: "auth" },
    h("header", { class: "welcome-top" }, btn("←", () => { clearInterval(timer); showAuth("login"); }, "icon-btn back-btn", { "aria-label": T("back") }), logo(), stepBadge(1)),
    h("main", { class: "auth-card" },
      h("div", { class: "verify-icon", "aria-hidden": "true" }, "✉️"),
      h("h1", {}, T("ver_title")),
      h("p", { class: "muted" }, before, h("strong", { dir: "ltr" }, email), after),
      form,
      resend,
      h("p", { class: "muted small" }, T("ver_spam")),
      h("button", { class: "link-btn", type: "button", onclick: () => { clearInterval(timer); showSignup(); } }, T("ver_wrongEmail")),
      supportLine(() => showSupportPage()))));
  if (sendNow) send(); else wait(CODE_WAIT);
  code.focus();
}

// ---------- Set-up step 1: create the account ----------
// New learners start here (then step 2: what to study, step 3: that course's questions).
// Guests who already study in this browser also come here to save their progress; their data is kept.
function showSignup() {
  setPage("Sign up");
  if (!data) data = store.emptyData();
  setUiLang(data.profile.native || guessUiLang());
  const u = store.currentUser();
  const header = h("header", { class: "welcome-top" },
    btn("←", () => (langReady() || patenteReady() ? enterApp() : showWelcome()), "icon-btn back-btn", { "aria-label": T("back") }), logo(), stepBadge(1));

  // Already signed in (came back from step 2): show the account, allow fixing the name, never ask again.
  if (u) {
    const name = h("input", { type: "text", required: true, maxlength: "40", autocomplete: "given-name", value: data.profile.name || u.user_metadata?.name || "", "aria-label": T("name") });
    const err = h("span", { class: "field-error", role: "alert" });
    return mount(h("div", { class: "auth" }, header,
      h("main", { class: "auth-card" },
        h("h1", {}, T("ob_accountReady")),
        h("p", { class: "signed-in", dir: "auto" }, T("ob_signedInAs", { email: u.email || "" })),
        h("form", { class: "auth-form", onsubmit: (e) => {
          e.preventDefault();
          const problem = nameProblem(name.value);
          err.textContent = problem ? T(problem) : "";
          if (problem) return name.focus();
          data.profile.name = name.value.trim();
          save();
          enterApp();
        } }, h("label", { class: "field-block" }, h("span", { class: "field-hint" }, T("name")), name, err),
          h("button", { class: "btn primary big", type: "submit" }, T("continue"))),
        h("button", { class: "link-btn", type: "button", onclick: async () => { await store.signOut(); data = null; showWelcome(); } }, T("ob_notYou")))));
  }

  const field = (input, label, hint) => {
    const err = h("span", { class: "field-error", role: "alert" });
    return { input, err, el: h("label", { class: "field-block" }, h("span", { class: "field-hint" }, label), input.passBox || input, hint ? h("span", { class: "field-hint" }, hint) : null, err) };
  };
  const f = {
    name: field(h("input", { type: "text", required: true, maxlength: "40", autocomplete: "given-name", value: data.profile.name || "" }), T("name")),
    email: field(h("input", { type: "email", required: true, autocomplete: "email", dir: "ltr" }), T("email")),
    pass: field(withEye(h("input", { type: "password", required: true, minlength: String(MIN_PASSWORD), autocomplete: "new-password", dir: "ltr" })), T("ob_password"), T("ob_rule")),
    confirm: field(withEye(h("input", { type: "password", required: true, autocomplete: "new-password", dir: "ltr" })), T("ob_confirm"))
  };
  const problems = () => ({
    name: nameProblem(f.name.input.value),
    email: emailProblem(f.email.input.value),
    pass: passwordProblem(f.pass.input.value),
    confirm: confirmProblem(f.pass.input.value, f.confirm.input.value)
  });
  const touched = new Set();
  const show = (only) => {
    const p = problems();
    for (const k of Object.keys(f)) {
      if (only && !touched.has(k)) continue;
      f[k].err.textContent = p[k] ? T(p[k]) : "";
      f[k].input.setAttribute("aria-invalid", String(Boolean(p[k])));
    }
    return p;
  };
  for (const [k, x] of Object.entries(f)) {
    x.input.addEventListener("blur", () => { if (x.input.value) touched.add(k); show(true); });
    x.input.addEventListener("input", () => { if (k === "pass" && f.confirm.input.value) touched.add("confirm"); if (touched.has(k)) show(true); });
  }

  const msg = h("p", { class: "form-msg", role: "status" });
  const setMsg = (text, cls = "") => { msg.className = "form-msg " + cls; msg.textContent = text; };
  const submit = h("button", { class: "btn primary big", type: "submit" }, T("ob_createAccount"));
  const form = h("form", { class: "auth-form", novalidate: true, onsubmit: async (e) => {
    e.preventDefault();
    Object.keys(f).forEach((k) => touched.add(k));
    const p = show();
    const first = Object.keys(f).find((k) => p[k]);
    if (first) return f[first].input.focus();
    submit.disabled = true;
    setMsg(T("oneMoment"));
    const name = f.name.input.value.trim();
    try {
      data.profile.name = name;
      const { needsConfirmation } = await store.signUp(f.email.input.value.trim(), f.pass.input.value, name);
      save();
      // With "Confirm email" on in Supabase there is no session yet: the learner types the code from the email.
      if (needsConfirmation) {
        return showVerify(f.email.input.value.trim());
      }
      enterApp();
    } catch (err) {
      submit.disabled = false;
      if (/already|registered|exists/i.test(err?.message || "")) {
        setMsg("");
        f.email.err.replaceChildren(T("err_exists") + " ", h("button", { class: "link-btn", type: "button", onclick: () => showAuth("login") }, T("login")));
        f.email.input.setAttribute("aria-invalid", "true");
        return f.email.input.focus();
      }
      setMsg(friendlyAuthError(err), "bad");
    }
  } }, f.name.el, f.email.el, f.pass.el, f.confirm.el, msg, submit);

  const saving = langReady() || patenteReady(); // a guest saving progress they already have
  mount(h("div", { class: "auth" }, header,
    h("main", { class: "auth-card" },
      h("h1", {}, saving ? T("saveProgress") : T("ob_createTitle")),
      h("p", { class: "muted" }, saving ? T("saveProgressSub") : T("ob_createSub")),
      form,
      h("div", { class: "auth-switch" },
        h("span", {}, T("alreadyAccount") + " ", h("button", { class: "link-btn", type: "button", onclick: () => showAuth("login") }, T("login")))),
      saving ? h("button", { class: "btn ghost", type: "button", onclick: () => enterApp() }, T("later")) : null,
      supportLine(() => showSupportPage()))));
  f.name.input.value ? f.email.input.focus() : f.name.input.focus();
}

function friendlyAuthError(err) {
  const m = (err?.message || "").toLowerCase();
  if (m.includes("invalid login")) return T("err_login");
  if (m.includes("already registered")) return T("err_exists");
  if (m.includes("email not confirmed")) return T("err_confirm");
  if (m.includes("password")) return T("err_password");
  return T("err_generic");
}

// ---------- Home ----------
function showHome(newTab) {
  if (newTab) tab = newTab;
  if (!data?.profile?.target || !course()?.placementDone) return startOnboarding(data?.profile?.name ? 2 : 0);
  if (data.track !== "lang") { data.track = "lang"; save(); }
  setPage(`Language · ${tab}`);
  setUiLang(native());
  refreshDay();
  const main = tab === "learn" ? journeyView() : tab === "practice" ? practiceView() : tab === "support" ? supportView({ name: data.profile.name, course: lang(), onDone: () => showHome("learn") }) : profileView();
  const navItem = (id, icon, key) => h("button", { class: "nav-item" + (tab === id ? " active" : ""), type: "button", onclick: () => showHome(id) }, h("span", { class: "nav-icon" }, icon), h("span", {}, T(key)));
  const nav = () => [navItem("learn", "🧭", "nav_learn"), navItem("practice", "🎯", "nav_practice"), navItem("profile", "👤", "nav_profile"), navItem("support", "💬", "nav_support")];
  mount(h("div", { class: "home" },
    h("aside", { class: "sidenav" }, logo(), h("nav", {}, nav())),
    h("div", { class: "home-main" }, topStats(), main),
    h("aside", { class: "home-side" }, sideCards()),
    // Phone tab bar, from the left: support, profile, practice, main tab (same in both courses and in every language).
    h("nav", { class: "bottomnav" }, nav().reverse())));
}

function topStats() {
  const menu = h("div", { class: "course-menu", hidden: true },
    placedCourses().map((code) => h("button", { type: "button", class: "course-item" + (code === lang() ? " active" : ""), onclick: () => { data.profile.target = code; save(); showHome(); } },
      flag(code, 28), h("span", {}, langName(code)), h("span", { class: "muted small" }, data.courses[code].level || ""))),
    h("button", { type: "button", class: "course-item add", onclick: () => startOnboarding(2) }, h("span", { class: "plus" }, "+"), h("span", {}, T("addLanguage"))),
    h("button", { type: "button", class: "course-item", onclick: () => switchTrack("patente") }, h("span", { class: "pt-course-icon", "aria-hidden": "true" }, "🚗"), h("span", {}, T("pt_switchToPatente"))));
  // Same order in both courses, from the left: photo, XP, streak, course.
  return h("div", { class: "top-stats" },
    h("button", { class: "avatar-chip", type: "button", "aria-label": T("nav_profile"), onclick: () => showHome("profile") }, avatarEl("avatar-sm")),
    h("span", { class: "stat-chip xp", title: T("totalXp") }, "⭐ ", data.xp),
    h("span", { class: "stat-chip streak" + (data.streak ? "" : " off"), title: T("dayStreak") }, "🔥 ", data.streak),
    h("div", { class: "course-switch" },
      h("button", { class: "stat-chip", type: "button", "aria-label": T("changeLang"), onclick: () => (menu.hidden = !menu.hidden) }, flag(lang(), 30), h("span", { class: "hide-sm" }, langName(lang())), h("span", { class: "caret" }, "▾")),
      menu));
}

function lessonState(ui, li) {
  const c = course();
  const idx = ui * LESSONS_PER_UNIT + li;
  const start = c.startUnit * LESSONS_PER_UNIT;
  const id = `${UNITS[ui].id}-${li}`;
  const done = Boolean(c.completed[id]);
  const prev = idx > 0 ? `${UNITS[Math.floor((idx - 1) / LESSONS_PER_UNIT)].id}-${(idx - 1) % LESSONS_PER_UNIT}` : null;
  const unlocked = done || idx <= start || Boolean(prev && c.completed[prev]);
  return { id, done, unlocked };
}

function currentLesson() {
  for (let ui = course().startUnit; ui < UNITS.length; ui++)
    for (let li = 0; li < LESSONS_PER_UNIT; li++) {
      const s = lessonState(ui, li);
      if (!s.done && s.unlocked) return { ui, li };
    }
  return null;
}

const openStops = { level: null, set: new Set() };

// The journey: a route with one stop per CEFR level; each unit is a card with three lesson tickets.
function journeyView() {
  const cur = currentLesson();
  const curLevel = cur ? UNITS[cur.ui].level : LEVEL_IDS[LEVEL_IDS.length - 1];
  const curLevelIdx = LEVEL_IDS.indexOf(curLevel);
  const doneCount = (ui) => [0, 1, 2].filter((li) => lessonState(ui, li).done).length;

  const hero = cur ? h("section", { class: "next-card", style: { "--accent": UNITS[cur.ui].color } },
    h("div", { class: "next-icon" }, unitIcon(UNITS[cur.ui])),
    h("div", { class: "next-text" },
      h("span", { class: "kicker" }, `${T("nextUp")} · ${T("unit", { n: cur.ui + 1 })} · ${UNITS[cur.ui].level}`),
      h("h2", {}, unitTitle(UNITS[cur.ui])),
      h("p", {}, `${LESSON_ICONS[cur.li]} ${T("lesson" + cur.li)}`)),
    btn(T("continueJourney") + (document.documentElement.dir === "rtl" ? " ←" : " →"), () => startLesson(cur.ui, cur.li), "btn light big"))
    : h("section", { class: "next-card done" }, h("div", { class: "next-icon" }, "🏁"), h("div", { class: "next-text" }, h("h2", {}, T("journeyDone"))));

  // Each level is a stop that folds open; only the current level is open at first.
  if (openStops.level !== curLevel) { openStops.level = curLevel; openStops.set = new Set([curLevel]); }
  const route = h("div", { class: "route" }, LEVEL_IDS.map((lv, li) => {
    const units = UNITS.map((u, i) => ({ u, i })).filter(({ u }) => u.level === lv);
    const state = li < curLevelIdx ? "reached" : li === curLevelIdx ? "now" : "ahead";
    const finished = units.filter(({ i }) => doneCount(i) === 3).length;
    const open = openStops.set.has(lv);
    const body = h("div", { class: "stop-units", hidden: !open }, units.map(({ u, i }) => unitCard(u, i, cur, doneCount(i))));
    const stop = h("section", { class: `stop ${state}` + (open ? " open" : "") },
      h("button", {
        class: "stop-head", type: "button", "aria-expanded": String(open),
        onclick: (e) => {
          const nowOpen = body.hidden;
          body.hidden = !nowOpen;
          stop.classList.toggle("open", nowOpen);
          e.currentTarget.setAttribute("aria-expanded", String(nowOpen));
          if (nowOpen) openStops.set.add(lv); else openStops.set.delete(lv);
        }
      },
        h("span", { class: "stop-pin" }, lv),
        h("div", { class: "grow" }, h("strong", {}, levelName(lv)), h("span", { class: "stop-state" }, T(state === "reached" ? "stopReached" : state === "now" ? "stopNow" : "stopAhead"))),
        h("span", { class: "stop-count" }, `✓ ${finished}/${units.length}`),
        h("span", { class: "stop-caret", "aria-hidden": "true" }, "▾")),
      body);
    return stop;
  }));

  return h("div", { class: "journey" }, hero, h("h2", { class: "journey-title" }, T("yourJourney")), route);
}

function unitCard(u, ui, cur, done) {
  const testedOut = ui < course().startUnit && done < 3;
  const note = h("p", { class: "lock-note", hidden: true }, T("lockedMsg"));
  const tickets = [0, 1, 2].map((li) => {
    const s = lessonState(ui, li);
    const isCur = cur && cur.ui === ui && cur.li === li;
    return h("button", {
      class: "ticket" + (s.done ? " done" : "") + (!s.unlocked ? " locked" : "") + (isCur ? " current" : ""),
      type: "button", "aria-label": `${unitTitle(u)} · ${T("lesson" + li)}`,
      onclick: () => { if (s.unlocked) startLesson(ui, li); else { note.hidden = false; setTimeout(() => (note.hidden = true), 2500); } }
    },
    h("span", { class: "ticket-icon" }, LESSON_ICONS[li]),
    h("span", { class: "ticket-name" }, T("lesson" + li)),
    h("span", { class: "ticket-state" }, s.done ? "✓" : !s.unlocked ? "🔒" : isCur ? T("newHint") : s.done ? T("replayHint") : T("newHint")));
  });
  return h("article", { class: "unit-card" + (done === 3 ? " complete" : "") + (cur && cur.ui === ui ? " active" : ""), style: { "--accent": u.color } },
    h("div", { class: "unit-top" },
      h("span", { class: "unit-icon" }, unitIcon(u)),
      h("div", { class: "grow" },
        h("span", { class: "unit-kicker" }, T("unit", { n: ui + 1 })),
        h("h3", {}, unitTitle(u)),
        h("p", { class: "muted" }, u.desc[native()])),
      h("span", { class: "unit-status" }, done === 3 ? "✓ " + T("unitDone") : testedOut ? T("testedOut") : T("lessonsDone", { a: done, b: 3 }))),
    h("div", { class: "unit-progress" }, h("span", { style: { width: (done / 3) * 100 + "%" } })),
    h("div", { class: "tickets" }, tickets),
    note);
}

function practiceView() {
  const c = course();
  const weak = Object.entries(c.mistakes).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]);
  const words = UNITS.flatMap((u) => u.words);
  return h("div", { class: "panel-page" },
    h("h1", {}, T("nav_practice")),
    h("p", { class: "muted" }, T("practiceSub")),
    h("div", { class: "practice-cards" },
      h("button", { class: "practice-card", type: "button", onclick: () => startPractice() },
        h("span", { class: "pc-icon" }, "🎯"), h("strong", {}, T("weakWords")), h("span", { class: "muted" }, weak.length ? T("toReview", { n: weak.length }) : T("mixedReview"))),
      h("button", { class: "practice-card", type: "button", onclick: async () => { if (await ask(T("retakeConfirm"), { ok: T("continue") })) startPlacement(); } },
        h("span", { class: "pc-icon" }, "🧭"), h("strong", {}, T("retakeTest")), h("span", { class: "muted" }, T("currentLevel", { level: c.level })))),
    weak.length ? h("div", { class: "card-list" },
      h("h2", {}, T("wordsToReview")),
      weak.slice(0, 12).map(([key, n]) => {
        const w = words.find((x) => x.key === key);
        if (!w) return null;
        return h("div", { class: "word-row" },
          h("span", { class: "word-emoji" }, w.img || "🔤"),
          h("div", { class: "grow" }, h("strong", langAttrs(lang()), w[lang()]), h("span", { class: "muted" }, " — "), h("span", { class: "muted", ...langAttrs(native()) }, w[native()])),
          h("span", { class: "muted small" }, T("missed", { n })),
          btn("🔊", () => speak(w[lang()], lang()), "icon-btn", { "aria-label": T("listen") }));
      })) : null);
}

// Photo, personal info, account settings and log in/out: shared by the language and Patente profiles.
// `refresh` redraws the profile page that uses them.
function accountParts(refresh) {
  const p = data.profile;
  const u = store.currentUser();
  const setPhoto = (avatar) => { p.avatar = avatar; p.avatarAt = Date.now(); save(); refresh(); };
  const fileInput = h("input", { type: "file", accept: "image/*", hidden: true, onchange: async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try { setPhoto(await photoToDataUrl(file)); } catch { notify(T("photoFailed")); }
  } });
  const pickPhoto = () => fileInput.click();

  // Personal info: name for everyone; email and password for account holders.
  const formMsg = () => {
    const el = h("p", { class: "form-msg", role: "status" });
    el.set = (text, cls = "") => { el.className = "form-msg " + cls; el.textContent = text; };
    return el;
  };
  const nameInput = h("input", { class: "select", type: "text", maxlength: "40", autocomplete: "given-name", value: p.name || "", placeholder: T("namePh") });
  const nameMsg = formMsg();
  const saveName = () => {
    const v = nameInput.value.trim();
    if (!v) return nameMsg.set(T("namePh"), "bad");
    p.name = v; save(); refresh();
  };
  const emailInput = h("input", { class: "select", type: "email", autocomplete: "email", dir: "ltr", value: u?.email || "" });
  const passInput = withEye(h("input", { class: "select", type: "password", minlength: "6", autocomplete: "new-password", dir: "ltr", placeholder: T("newPassword") }));
  const accountMsg = formMsg();
  const accountAction = (fn) => async (e) => {
    const b = e.currentTarget;
    b.disabled = true;
    accountMsg.set(T("oneMoment"));
    try { accountMsg.set(await fn(), "good"); }
    catch (err) { console.error(err); accountMsg.set(/already|exists|registered/i.test(err?.message || "") ? T("err_exists") : /password/i.test(err?.message || "") ? T("err_password") : T("err_generic"), "bad"); }
    b.disabled = false;
  };
  const changeEmail = accountAction(async () => {
    const v = emailInput.value.trim();
    if (!emailInput.checkValidity() || !v || v === u.email) throw new Error("invalid email");
    await store.changeEmail(v);
    return T("emailChangeSent");
  });
  const changePassword = accountAction(async () => {
    if (passInput.value.length < 6) throw new Error("password too short");
    await store.changePassword(passInput.value);
    passInput.value = "";
    return T("passwordChanged");
  });

  return {
    head: h("div", { class: "profile-head" },
      h("button", { class: "avatar-btn", type: "button", "aria-label": T(p.avatar ? "changePhoto" : "addPhoto"), onclick: pickPhoto },
        avatarEl("avatar-big"), h("span", { class: "avatar-edit", "aria-hidden": "true" }, "📷")),
      fileInput,
      h("div", {}, h("h1", {}, p.name || "—"), h("p", { class: "muted" }, u ? u.email : store.accountsEnabled() ? T("guestNote") : T("deviceNote")),
        h("div", { class: "photo-actions" },
          btn(T(p.avatar ? "changePhoto" : "addPhoto"), pickPhoto, "btn secondary small"),
          p.avatar ? btn(T("removePhoto"), () => setPhoto(""), "btn ghost small") : null))),
    personal: [
      h("div", { class: "card-list" },
        h("h2", {}, T("personalInfo")),
        h("label", { class: "field" }, h("span", {}, T("name")),
          h("div", { class: "field-row" }, nameInput, btn(T("saveChanges"), saveName, "btn secondary small"))),
        nameMsg),
      u ? h("div", { class: "card-list" },
        h("h2", {}, T("account")),
        h("label", { class: "field" }, h("span", {}, T("email")),
          h("div", { class: "field-row" }, emailInput, btn(T("changeEmail"), changeEmail, "btn secondary small"))),
        h("label", { class: "field" }, h("span", {}, T("changePassword")),
          h("div", { class: "field-row" }, passInput.passBox, btn(T("saveChanges"), changePassword, "btn secondary small"))),
        accountMsg) : null
    ],
    buttons: [
      u ? btn(T("logout"), async () => { await store.signOut(); data = null; showWelcome(); }, "btn secondary")
        : store.accountsEnabled() ? btn(T("createProfileSave"), () => showAuth("signup"), "btn primary") : null,
      !u && store.accountsEnabled() ? btn(T("loginExisting"), () => showAuth("login"), "btn ghost") : null,
      u ? btn(T("acct_delete"), (e) => deleteAccount(e.currentTarget), "btn danger") : null
    ]
  };
}

// Delete the account for good, after a clear warning. Progress on this device goes too.
async function deleteAccount(button) {
  if (!(await ask(T("acct_deleteConfirm"), { ok: T("acct_deleteYes"), danger: true }))) return;
  button.disabled = true;
  try {
    await store.deleteAccount();
  } catch (err) {
    console.error("Deleting the account failed", err);
    button.disabled = false;
    return notify(T("acct_deleteFailed"));
  }
  data = null;
  showWelcome();
  notify(T("acct_deleted"));
}

function profileView() {
  const p = data.profile;
  const parts = accountParts(() => showHome());
  // A drop-down for one of the onboarding answers (why, when, daily goal).
  const answerSelect = (id) => {
    const q = ONBOARDING.find((x) => x.id === id);
    return h("select", { class: "select", onchange: (e) => { p.answers[id] = e.target.value; save(); showHome(); } },
      p.answers[id] ? null : h("option", { value: "", selected: true, disabled: true }, "—"),
      q.options.map((o) => h("option", { value: o.value, selected: o.value === p.answers[id] }, `${o.icon} ${T(q.prefix + o.value)}${o.hint ? ` (${o.hint})` : ""}`)));
  };
  const nativeSelect = h("select", { class: "select", onchange: (e) => {
    p.native = e.target.value;
    if (!placedCourses().includes(p.target)) { save(); return startOnboarding(2); }
    save(); showHome();
  } }, LANGUAGE_LIST.map((l) => h("option", { value: l.code, selected: l.code === p.native }, l.native)));
  const totalLessons = UNITS.length * LESSONS_PER_UNIT;
  return h("div", { class: "panel-page" },
    parts.head,
    h("div", { class: "stat-grid" },
      statBox("🔥", data.streak, T("dayStreak")), statBox("⭐", data.xp, T("totalXp")),
      statBox("🏅", course().level, T("levelLbl")), statBox("📚", `${Object.keys(course().completed).length}/${totalLessons}`, T("lessonsLbl"))),
    h("div", { class: "card-list" },
      h("h2", {}, T("myLanguages")),
      placedCourses().map((code) => {
        const c = data.courses[code];
        return h("div", { class: "word-row" },
          flag(code, 36), h("div", { class: "grow" }, h("strong", {}, langName(code)), h("span", { class: "muted" }, ` · ${c.level || T("notTested")} · ${c.xp || 0} XP`)),
          code === lang() ? h("span", { class: "pill" }, T("active")) : btn(T("switch"), () => { p.target = code; save(); showHome("learn"); }, "btn secondary small"));
      }),
      btn("+ " + T("addLanguage"), () => startOnboarding(2), "btn secondary")),
    ...parts.personal,
    h("div", { class: "card-list" },
      h("h2", {}, T("aboutMe")),
      h("label", { class: "kv" }, h("span", {}, T("iSpeak")), nativeSelect),
      h("label", { class: "kv" }, h("span", {}, T("learningFor")), answerSelect("reason")),
      h("label", { class: "kv" }, h("span", {}, T("practiceTime")), answerSelect("time")),
      h("label", { class: "kv" }, h("span", {}, T("dailyGoal")), answerSelect("goal"))),
    h("div", { class: "card-list" },
      h("h2", {}, T("pt_otherCourse")),
      btn("🚗 " + T("pt_switchToPatente"), () => switchTrack("patente"), "btn secondary")),
    h("div", { class: "stack" },
      ...parts.buttons,
      btn(T("reset"), async () => {
        if (!(await ask(T("resetConfirm"), { ok: T("reset"), danger: true }))) return;
        // Resets the language course only; the Patente course keeps its own progress.
        const { name, native: nat, avatar, avatarAt } = p;
        const { patente } = data;
        data = store.emptyData();
        Object.assign(data.profile, { name, native: nat, avatar, avatarAt });
        Object.assign(data, { patente, track: "lang" });
        save();
        startOnboarding(2);
      }, "btn danger")));
}

const statBox = (icon, value, label) => h("div", { class: "stat-box" }, h("span", { class: "stat-icon" }, icon), h("strong", {}, value), h("span", { class: "muted small" }, label));

function sideCards() {
  const pct = Math.min(100, Math.round((data.todayXp / goal()) * 100));
  const u = store.currentUser();
  const levelIdx = ["Pre-A1", ...LEVEL_IDS].indexOf(course().level);
  return [
    h("div", { class: "side-card" },
      h("h3", {}, T("dailyGoal")),
      h("div", { class: "goal-row" }, h("span", { class: "goal-icon" }, pct >= 100 ? "🏆" : "🎯"),
        h("div", { class: "grow" }, h("div", { class: "progress small" }, h("div", { class: "progress-fill", style: { width: pct + "%" } })),
          h("span", { class: "muted small" }, T("xpToday", { a: data.todayXp, b: goal() }))))),
    h("div", { class: "side-card" },
      h("h3", {}, T("levelOf", { lang: langName(lang()) })),
      h("div", { class: "mini-scale" }, LEVEL_IDS.map((id, i) => h("span", { class: i + 1 <= levelIdx ? "on" : "" }, id))),
      h("span", { class: "muted small" }, `${course().level} · ${levelName(course().level)}`)),
    !u && store.accountsEnabled() ? h("div", { class: "side-card accent" },
      h("h3", {}, T("saveProgress")),
      h("p", { class: "muted small" }, T("saveSideSub")),
      btn(T("createProfileBtn"), () => showAuth("signup"), "btn primary"),
      btn(T("login"), () => showAuth("login"), "btn ghost")) : null
  ];
}

// ---------- Lessons ----------
function startLesson(ui, li) {
  const id = `${UNITS[ui].id}-${li}`;
  setPage(`Language · lesson ${id}`);
  const replay = Boolean(course().completed[id]);
  runSession({
    mode: "lesson",
    title: `${unitTitle(UNITS[ui])} · ${T("lesson" + li)}`,
    exercises: buildLesson(ui, li, lang(), native()),
    onExit: () => showHome("learn"),
    onFinish: (stats) => {
      const xp = replay ? 5 : 10 + (stats.mistakes === 0 ? 5 : 0);
      course().completed[id] = true;
      addXp(xp);
      showComplete(xp, stats, () => showHome("learn"));
    }
  });
}

function startPractice() {
  setPage("Language · practice session");
  runSession({
    mode: "practice",
    title: T("nav_practice"),
    exercises: buildPractice(course(), lang()),
    onExit: () => showHome("practice"),
    onFinish: (stats) => { addXp(10); showComplete(10, stats, () => showHome("practice")); }
  });
}

function showComplete(xp, stats, onDone) {
  const acc = Math.round((stats.firstTry / stats.total) * 100);
  const secs = Math.round(stats.ms / 1000);
  const goalHit = data.todayXp >= goal() && data.todayXp - xp < goal();
  mount(h("div", { class: "result-screen" },
    h("div", { class: "result-card" },
      h("div", { class: "complete-emoji" }, acc === 100 ? "🏆" : "🎉"),
      h("h1", {}, acc === 100 ? T("perfect") : T("complete")),
      h("div", { class: "result-stats" },
        h("div", { class: "rs xp" }, h("span", {}, T("xpLbl")), h("strong", {}, "+" + xp)),
        h("div", { class: "rs acc" }, h("span", {}, T("accuracy")), h("strong", {}, acc + "%")),
        h("div", { class: "rs time" }, h("span", {}, T("time")), h("strong", { dir: "ltr" }, `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`))),
      goalHit ? h("p", { class: "goal-hit" }, T("goalReached")) : null,
      h("p", { class: "muted" }, T("streakDays", { n: data.streak })),
      btn(T("continue"), onDone, "btn primary big"))));
  if (window.confetti) window.confetti({ particleCount: acc === 100 ? 160 : 90, spread: 90, origin: { y: 0.3 } });
  keyHandler = (e) => { if (e.key === "Enter") onDone(); };
}

// The player shared by lessons, practice and the adaptive placement test.
function runSession({ mode, title, exercises, adaptive, onFinish, onExit }) {
  const placement = mode === "placement";
  const queue = adaptive ? [{ ex: adaptive.first(), retry: false }] : exercises.map((ex) => ({ ex, retry: false }));
  const total = adaptive ? 0 : exercises.length;
  const stats = { total, firstTry: 0, mistakes: 0, ms: 0 };
  const started = Date.now();
  let pos = 0, solved = 0, current = null, answered = false;

  const fill = h("div", { class: "progress-fill" });
  const levelTag = h("span", { class: "level-tag" });
  const body = h("main", { class: "lesson-body" });
  const feedback = h("div", { class: "feedback-text" });
  const mainBtn = h("button", { class: "btn primary big", type: "button" }, T("check"));
  const skipBtn = h("button", { class: "btn ghost", type: "button" }, placement ? T("dontKnow") : T("skip"));
  const footer = h("footer", { class: "lesson-foot" }, h("div", { class: "foot-inner" }, feedback, h("div", { class: "foot-actions" }, skipBtn, mainBtn)));

  mount(h("div", { class: "lesson" },
    h("header", { class: "lesson-top" },
      btn("✕", async () => { if (pos === 0 || await ask(T("quitConfirm"), { ok: T("dlg_leave") })) onExit(); }, "icon-btn", { "aria-label": T("back") }),
      h("div", { class: "progress" }, fill),
      placement ? levelTag : h("span", { class: "lesson-title hide-sm" }, title)),
    body, footer));

  keyHandler = (e) => {
    if (e.key === "Enter" && document.activeElement?.tagName !== "BUTTON" && !mainBtn.disabled) { e.preventDefault(); mainBtn.click(); }
    else if (!answered && current?.onKey && document.activeElement?.tagName !== "INPUT" && /^[1-9]$/.test(e.key)) current.onKey(e.key);
  };

  const setProgress = () => { fill.style.width = (adaptive ? adaptive.progress() : solved / total) * 100 + "%"; };

  function next() {
    if (pos >= queue.length) {
      stats.ms = Date.now() - started;
      return onFinish(stats);
    }
    answered = false;
    const item = queue[pos];
    const ctx = {
      lang: lang(), native: native(),
      ready: (ok) => { if (!answered) mainBtn.disabled = !ok; },
      done: (result) => finish(result)
    };
    current = renderExercise(item.ex, ctx);
    footer.className = "lesson-foot";
    feedback.replaceChildren();
    mainBtn.textContent = T("check");
    mainBtn.disabled = true;
    mainBtn.hidden = Boolean(current.selfChecking);
    skipBtn.hidden = false;
    if (placement) levelTag.textContent = T("testLevel", { level: item.ex.level });
    body.replaceChildren(h("div", { class: "exercise" }, item.retry ? h("span", { class: "retry-tag" }, T("prevMistake")) : null, current.el));
    setProgress();
  }

  function finish(result) {
    if (answered) return;
    answered = true;
    const item = queue[pos];
    if (result.ok) { solved++; if (!item.retry) stats.firstTry++; }
    else {
      stats.mistakes++;
      if (!placement && !item.retry) queue.push({ ex: item.ex, retry: true });
    }
    if (adaptive) {
      stats.total++;
      const nx = adaptive.next(result);
      if (nx) queue.push({ ex: nx, retry: false });
    }
    if (result.wordKey && course()) {
      const m = course().mistakes;
      m[result.wordKey] = Math.max(0, (m[result.wordKey] || 0) + (result.ok ? -1 : 1));
      if (!m[result.wordKey]) delete m[result.wordKey];
    }
    footer.className = "lesson-foot " + (result.ok ? "good" : "bad");
    feedback.replaceChildren(
      h("span", { class: "fb-icon" }, result.ok ? "✓" : "✕"),
      h("div", {},
        h("strong", {}, result.ok ? (result.note ? T("almost") : praise()) : T("notQuite")),
        result.note ? h("span", {}, result.note) : null,
        !result.ok && result.correct ? h("span", {}, h("b", {}, T("correctAnswer") + " "), h("span", langAttrs(result.correctLang || lang()), result.correct)) : null));
    if (result.speakText && result.ok) speak(result.speakText, lang());
    mainBtn.hidden = false;
    mainBtn.disabled = false;
    mainBtn.textContent = T("continue");
    skipBtn.hidden = true;
    setProgress();
    mainBtn.focus();
    save();
  }

  mainBtn.addEventListener("click", () => {
    if (answered) { pos++; return next(); }
    if (current.check) finish(current.check());
  });
  skipBtn.addEventListener("click", () => {
    if (answered) return;
    const r = current.check ? current.check() : { ok: false };
    finish({ ...r, ok: false, note: null });
  });

  next();
}

// ---------- Start ----------
initPatente({
  data: () => data,
  save, mount, logo, avatarEl, accountParts, showAuth, showTrackChoice, stepBadge,
  setKeys: (fn) => { keyHandler = fn; },
  openLanguage: () => switchTrack("lang")
});

(async function boot() {
  setUiLang(guessUiLang());
  mount(h("div", { class: "loading" }, logo(), h("p", { class: "muted" }, T("loading"))));
  await store.initStore();
  const impersonating = await store.consumeImpersonation().catch(() => false);
  store.onSaveProblem(() => toast(T("saveFailed")));
  try { data = await store.loadData(); }
  catch (err) {
    // Never start over when the account can't be read: show the problem and let the learner retry.
    console.error(err);
    // An expired or broken login can't be fixed by retrying: log out so the learner can log in again.
    if (store.isAuthError(err)) { await store.signOut().catch(() => {}); data = null; return showWelcome(); }
    const detail = [err?.code, err?.message].filter(Boolean).join(": ");
    return mount(h("div", { class: "loading" }, logo(), h("p", { class: "muted" }, T("loadFailed")),
      detail ? h("p", { class: "muted small" }, detail) : null,
      btn(T("retry"), () => location.reload(), "btn primary"),
      btn(T("logout"), async () => { await store.signOut().catch(() => {}); location.reload(); }, "btn secondary")));
  }
  if (data?.profile?.native) setUiLang(data.profile.native);
  if (impersonating) showAdminBanner();
  else startHeartbeat({ track: () => data?.track }); // don't count an admin's visit as the learner being active
  enterApp();
})();

// A clear, always-visible bar while an admin is signed in as a learner (from the dashboard). Exit signs out.
function showAdminBanner() {
  const email = store.currentUser()?.email || "";
  const bar = document.createElement("div");
  Object.assign(bar.style, {
    position: "fixed", left: "50%", bottom: "16px", transform: "translateX(-50%)", zIndex: "99999",
    background: "#8A1A2B", color: "#fff", padding: "10px 16px", borderRadius: "999px",
    boxShadow: "0 6px 24px rgba(0,0,0,.25)", display: "flex", gap: "12px", alignItems: "center",
    font: "600 14px/1.2 system-ui, -apple-system, sans-serif", maxWidth: "92vw"
  });
  const text = document.createElement("span");
  text.style.overflow = "hidden"; text.style.textOverflow = "ellipsis"; text.style.whiteSpace = "nowrap";
  text.textContent = `Admin view — ${email}`;
  const exit = document.createElement("button");
  exit.type = "button"; exit.textContent = "Exit";
  Object.assign(exit.style, {
    background: "#fff", color: "#8A1A2B", border: "0", borderRadius: "999px",
    padding: "6px 14px", font: "600 14px system-ui, sans-serif", cursor: "pointer", flex: "0 0 auto"
  });
  exit.onclick = async () => { exit.disabled = true; try { await store.signOut(); } catch {} location.replace(location.origin + location.pathname); };
  bar.append(text, exit);
  document.body.appendChild(bar);
}
