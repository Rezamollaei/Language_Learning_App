import { UNITS, LANGUAGES, NATIVE_LANGUAGES, LEVELS, ONBOARDING, LESSONS_PER_UNIT, LESSON_NAMES } from "./content.js";
import { APP_NAME } from "./config.js";
import { h, flag, today, speak } from "./util.js";
import { buildLesson, buildPlacement, buildPractice, renderExercise } from "./exercises.js";
import * as store from "./store.js";

const app = document.getElementById("app");
let data = null;
let tab = "learn";
let keyHandler = null;

document.addEventListener("keydown", (e) => keyHandler?.(e));
// Close lesson pop-ups and the language menu when clicking elsewhere.
document.addEventListener("click", (e) => {
  if (!e.target.closest(".node-pop, .node")) document.querySelectorAll(".node-pop").forEach((p) => (p.hidden = true));
  if (!e.target.closest(".course-switch")) document.querySelectorAll(".course-menu").forEach((m) => (m.hidden = true));
});

// ---------- helpers ----------
function mount(...children) {
  keyHandler = null;
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  app.replaceChildren(...children);
  window.scrollTo({ top: 0 });
}
const save = () => store.saveData(data);
const course = () => data.courses[data.profile.target];
const lang = () => data.profile.target;
const langName = (code = lang()) => LANGUAGES[code]?.name || code;
const goal = () => Number(data.profile.answers.goal || 20);

function refreshDay() {
  const t = today();
  if (data.todayDate !== t) { data.todayDate = t; data.todayXp = 0; }
  const yesterday = new Date(Date.now() - 86400000).toLocaleDateString("en-CA");
  if (data.lastDay && data.lastDay !== t && data.lastDay !== yesterday) data.streak = 0;
}

function addXp(amount) {
  refreshDay();
  const t = today();
  const yesterday = new Date(Date.now() - 86400000).toLocaleDateString("en-CA");
  if (data.lastDay !== t) data.streak = data.lastDay === yesterday ? data.streak + 1 : 1;
  data.lastDay = t;
  data.xp += amount;
  data.todayXp += amount;
  course().xp = (course().xp || 0) + amount;
  save();
}

const logo = () => h("div", { class: "logo" }, h("span", { class: "logo-mark" }, "💬"), h("span", {}, APP_NAME));

const btn = (label, onclick, cls = "btn primary", attrs = {}) => h("button", { class: cls, type: "button", onclick, ...attrs }, label);

// ---------- Welcome ----------
function showWelcome() {
  mount(h("div", { class: "welcome" },
    h("header", { class: "welcome-top" }, logo()),
    h("div", { class: "welcome-body" },
      h("div", { class: "welcome-art", "aria-hidden": "true" },
        h("span", { class: "bubble-art b1" }, "Ciao!"), h("span", { class: "bubble-art b2" }, "¡Hola!"),
        h("span", { class: "bubble-art b3" }, "Bonjour"), h("span", { class: "bubble-art b4" }, "Hallo"),
        h("span", { class: "welcome-emoji" }, "🌍")),
      h("div", { class: "welcome-text" },
        h("h1", {}, "Learn a new language, a few minutes a day."),
        h("p", { class: "muted" }, "Short, fun lessons with pictures, conversations and sentence puzzles — starting at exactly your level."),
        h("div", { class: "stack" },
          btn("Get started", () => startOnboarding(), "btn primary big"),
          store.accountsEnabled() ? btn("I already have an account", () => showAuth("login"), "btn secondary big") : null))))
  );
}

// ---------- Onboarding ----------
function startOnboarding(fromStep = 0) {
  if (!data) data = store.emptyData();
  const u = store.currentUser();
  if (u && !data.profile.name) data.profile.name = u.user_metadata?.name || "";
  showStep(fromStep);
}

// Steps: 0 name, 1 native language, 2 target language, 3.. questions, then placement choice.
const QUESTION_START = 3;
const TOTAL_STEPS = QUESTION_START + ONBOARDING.length + 1;

function onboardingFrame(step, title, sub, body, { canContinue = true, onContinue, continueLabel = "Continue" } = {}) {
  const cont = btn(continueLabel, onContinue, "btn primary big", { disabled: !canContinue });
  const frame = h("div", { class: "onboard" },
    h("header", { class: "onboard-top" },
      btn("←", () => goBack(step), "icon-btn", { "aria-label": "Back" }),
      h("div", { class: "progress" }, h("div", { class: "progress-fill", style: { width: ((step + 1) / TOTAL_STEPS) * 100 + "%" } }))),
    h("main", { class: "onboard-body" },
      h("div", { class: "guide" }, h("span", { class: "guide-face" }, "🦊"), h("div", { class: "guide-bubble" }, h("strong", {}, title), sub ? h("span", {}, sub) : null)),
      body),
    h("footer", { class: "onboard-foot" }, cont));
  keyHandler = (e) => { if (e.key === "Enter" && !cont.disabled && document.activeElement?.tagName !== "BUTTON") cont.click(); };
  return { frame, cont };
}

// Back from the first step (or from "pick a language" when adding one) leaves onboarding.
function goBack(step) {
  const placed = Object.keys(data.courses).filter((c) => data.courses[c].placementDone);
  if (step === 0 || (step === 2 && placed.length)) {
    if (!placed.length) return showWelcome();
    if (!placed.includes(data.profile.target)) data.profile.target = placed[0];
    save();
    return showHome();
  }
  showStep(step - 1);
}

function optionGrid(options, current, onPick, cls = "option") {
  return h("div", { class: "option-grid" }, options.map((o) => h("button", {
    class: cls + (current === o.value ? " selected" : "") + (o.disabled ? " disabled" : ""),
    type: "button", disabled: o.disabled,
    onclick: () => onPick(o.value)
  }, o.iconEl || (o.icon ? h("span", { class: "option-icon" }, o.icon) : null), h("span", { class: "option-label" }, o.label), o.hint ? h("span", { class: "option-hint" }, o.hint) : null)));
}

function showStep(step) {
  const p = data.profile;
  if (step === 0) {
    const input = h("input", { class: "text-answer", type: "text", value: p.name, placeholder: "Your first name", maxlength: "40", autocomplete: "given-name" });
    const { frame, cont } = onboardingFrame(step, "Hi! I'm Fenna, your guide.", "What should I call you?", h("div", { class: "narrow" }, input), {
      canContinue: Boolean(p.name.trim()),
      onContinue: () => { p.name = input.value.trim(); save(); showStep(1); }
    });
    input.addEventListener("input", () => (cont.disabled = !input.value.trim()));
    mount(frame);
    input.focus();
    return;
  }
  if (step === 1) {
    const opts = NATIVE_LANGUAGES.map((l) => ({ value: l.code, label: l.name, hint: l.available ? null : "Coming soon", disabled: !l.available, iconEl: flag(l.code, 40) }));
    const { frame } = onboardingFrame(step, `Nice to meet you, ${p.name}!`, "Which language do you speak?", optionGrid(opts, p.native, (v) => { p.native = v; save(); showStep(1); }), {
      canContinue: Boolean(p.native), onContinue: () => showStep(2)
    });
    return mount(frame);
  }
  if (step === 2) {
    const opts = Object.values(LANGUAGES).map((l) => ({ value: l.code, label: l.name, hint: l.native, iconEl: flag(l.code, 56) }));
    const { frame } = onboardingFrame(step, "What do you want to learn?", "You can add more languages later.", optionGrid(opts, p.target, (v) => { p.target = v; save(); showStep(2); }, "option lang"), {
      canContinue: Boolean(p.target), onContinue: () => showStep(3)
    });
    return mount(frame);
  }
  const qi = step - QUESTION_START;
  if (qi < ONBOARDING.length) {
    const q = ONBOARDING[qi];
    const title = q.id === "experience" ? `How much ${langName()} do you know?` : q.title;
    const { frame } = onboardingFrame(step, title, q.sub, optionGrid(q.options, p.answers[q.id], (v) => { p.answers[q.id] = v; save(); showStep(step); }), {
      canContinue: Boolean(p.answers[q.id]), onContinue: () => showStep(step + 1)
    });
    return mount(frame);
  }
  // Last step: placement test or start from zero
  const isNew = p.answers.experience === "none";
  const { frame } = onboardingFrame(step, "Let's find your level!", isNew ? "Since you're new, you can start right away — or try the test anyway." : "A quick 9-question test tells us where to start.",
    h("div", { class: "option-grid two" },
      h("button", { class: "option tall", type: "button", onclick: () => startPlacement() },
        h("span", { class: "option-icon big" }, "🧭"), h("span", { class: "option-label" }, "Take the placement test"), h("span", { class: "option-hint" }, "About 2 minutes")),
      h("button", { class: "option tall", type: "button", onclick: () => finishPlacement(0) },
        h("span", { class: "option-icon big" }, "🌱"), h("span", { class: "option-label" }, "Start from scratch"), h("span", { class: "option-hint" }, "Begin with lesson 1"))),
    { canContinue: false, continueLabel: "Choose an option above" });
  mount(frame);
}

function ensureCourse(code) {
  if (!data.courses[code]) data.courses[code] = { level: null, startUnit: 0, placementDone: false, completed: {}, mistakes: {}, xp: 0 };
  return data.courses[code];
}

// ---------- Placement test ----------
function startPlacement() {
  ensureCourse(lang());
  runSession({
    mode: "placement",
    title: "Placement test",
    exercises: buildPlacement(lang()),
    onExit: () => (course().placementDone ? showHome() : showStep(TOTAL_STEPS - 1)),
    onFinish: (results) => {
      const tiers = [0, 1, 2].map((t) => results.filter((r) => r.tier === t && r.ok).length);
      let passed = 0;
      for (const n of tiers) { if (n >= 2) passed++; else break; }
      finishPlacement(passed);
    }
  });
}

function finishPlacement(passed) {
  const c = ensureCourse(lang());
  const level = LEVELS[passed];
  c.level = level.id;
  c.startUnit = Math.min(passed * 2, UNITS.length - 2);
  c.placementDone = true;
  save();
  const startUnit = UNITS[c.startUnit];
  mount(h("div", { class: "result-screen" },
    h("div", { class: "result-card" },
      h("div", { class: "level-badge" }, h("span", { class: "level-id" }, level.id), h("span", {}, level.name)),
      h("h1", {}, `${data.profile.name}, your ${langName()} level is ${level.name}!`),
      h("p", { class: "muted" }, level.text),
      h("div", { class: "start-at" }, flag(lang(), 36), h("div", {}, h("strong", {}, `You'll start at Unit ${c.startUnit + 1}: ${startUnit.title}`), h("span", { class: "muted" }, startUnit.desc))),
      btn("Let's start! 🚀", () => afterPlacement(), "btn primary big"))));
  if (passed >= 1 && window.confetti) window.confetti({ particleCount: 120, spread: 80, origin: { y: 0.35 } });
}

function afterPlacement() {
  if (store.accountsEnabled() && !store.currentUser()) showAuth("signup", true);
  else showHome();
}

// ---------- Log in / sign up ----------
function showAuth(mode = "login", fromOnboarding = false) {
  const isSignup = mode === "signup";
  const msg = h("p", { class: "form-msg", role: "status" });
  const name = h("input", { type: "text", required: true, placeholder: "Name", autocomplete: "given-name", value: data?.profile.name || "" });
  const email = h("input", { type: "email", required: true, placeholder: "Email", autocomplete: "email" });
  const pass = h("input", { type: "password", required: true, minlength: "6", placeholder: "Password (6+ characters)", autocomplete: isSignup ? "new-password" : "current-password" });
  const submit = h("button", { class: "btn primary big", type: "submit" }, isSignup ? "Create my profile" : "Log in");
  const form = h("form", { class: "auth-form", onsubmit: async (e) => {
    e.preventDefault();
    submit.disabled = true;
    msg.className = "form-msg";
    msg.textContent = "One moment…";
    try {
      if (isSignup) {
        if (data) data.profile.name = name.value.trim() || data.profile.name;
        const { needsConfirmation } = await store.signUp(email.value.trim(), pass.value, name.value.trim());
        if (needsConfirmation) {
          if (data) save();
          msg.className = "form-msg good";
          msg.textContent = "Almost done! We sent you an email — click the link in it, then log in here. Your progress is kept on this device until then.";
          submit.disabled = false;
          return;
        }
        save();
        showHome();
      } else {
        await store.signIn(email.value.trim(), pass.value);
        data = await store.loadData();
        if (!data || !data.profile?.target || !data.courses?.[data.profile.target]?.placementDone) { data = data || store.emptyData(); startOnboarding(data.profile?.name ? 1 : 0); }
        else showHome();
      }
    } catch (err) {
      msg.className = "form-msg bad";
      msg.textContent = friendlyAuthError(err);
      submit.disabled = false;
    }
  } },
    isSignup ? name : null, email, pass, msg, submit);

  mount(h("div", { class: "auth" },
    h("header", { class: "welcome-top" }, btn("←", () => (fromOnboarding || !data?.profile?.target ? (fromOnboarding ? showHome() : showWelcome()) : showHome()), "icon-btn", { "aria-label": "Back" }), logo()),
    h("main", { class: "auth-card" },
      h("h1", {}, isSignup ? "Save your progress" : "Welcome back!"),
      h("p", { class: "muted" }, isSignup ? "Create a free profile so your level and progress follow you to any device." : "Log in to continue where you left off."),
      form,
      !isSignup ? h("button", { class: "link-btn", type: "button", onclick: async () => {
        if (!email.value) { msg.className = "form-msg bad"; msg.textContent = "Type your email above first."; return; }
        try { await store.resetPassword(email.value.trim()); msg.className = "form-msg good"; msg.textContent = "Check your email for a link to reset your password."; }
        catch (err) { msg.className = "form-msg bad"; msg.textContent = friendlyAuthError(err); }
      } }, "Forgot password?") : null,
      h("div", { class: "auth-switch" },
        isSignup ? h("span", {}, "Already have an account? ", h("button", { class: "link-btn", type: "button", onclick: () => showAuth("login", fromOnboarding) }, "Log in"))
          : h("span", {}, "New here? ", h("button", { class: "link-btn", type: "button", onclick: () => (data?.profile?.target ? showAuth("signup") : startOnboarding()) }, "Get started"))),
      isSignup && fromOnboarding ? h("button", { class: "btn ghost", type: "button", onclick: () => showHome() }, "Maybe later — continue as guest") : null)));
  (isSignup ? name : email).focus();
}

function friendlyAuthError(err) {
  const m = (err?.message || "").toLowerCase();
  if (m.includes("invalid login")) return "That email and password don't match. Try again?";
  if (m.includes("already registered")) return "There's already an account with this email. Try logging in.";
  if (m.includes("email not confirmed")) return "Please confirm your email first — check your inbox.";
  if (m.includes("password")) return "Please use a password with at least 6 characters.";
  return err?.message || "Something went wrong. Please try again.";
}

// ---------- Home ----------
function showHome(newTab) {
  if (newTab) tab = newTab;
  if (!data?.profile?.target || !course()?.placementDone) return startOnboarding(data?.profile?.name ? 1 : 0);
  refreshDay();
  const main = tab === "learn" ? learnView() : tab === "practice" ? practiceView() : profileView();
  const navItem = (id, icon, label) => h("button", { class: "nav-item" + (tab === id ? " active" : ""), type: "button", onclick: () => showHome(id) }, h("span", { class: "nav-icon" }, icon), h("span", {}, label));
  mount(h("div", { class: "home" },
    h("aside", { class: "sidenav" }, logo(), h("nav", {}, navItem("learn", "🏠", "Learn"), navItem("practice", "🎯", "Practice"), navItem("profile", "👤", "Profile"))),
    h("div", { class: "home-main" },
      topStats(),
      main),
    h("aside", { class: "home-side" }, sideCards()),
    h("nav", { class: "bottomnav" }, navItem("learn", "🏠", "Learn"), navItem("practice", "🎯", "Practice"), navItem("profile", "👤", "Profile"))));
}

function topStats() {
  const menu = h("div", { class: "course-menu", hidden: true },
    ...Object.keys(data.courses).filter((c) => LANGUAGES[c]).map((code) => h("button", { type: "button", class: "course-item" + (code === lang() ? " active" : ""), onclick: () => { data.profile.target = code; save(); showHome(); } },
      flag(code, 28), h("span", {}, langName(code)), h("span", { class: "muted small" }, data.courses[code].level || ""))),
    h("button", { type: "button", class: "course-item add", onclick: () => startOnboarding(2) }, h("span", { class: "plus" }, "+"), h("span", {}, "Add a language")));
  return h("div", { class: "top-stats" },
    h("div", { class: "course-switch" },
      h("button", { class: "stat-chip", type: "button", "aria-label": "Change language", onclick: () => (menu.hidden = !menu.hidden) }, flag(lang(), 30), h("span", { class: "hide-sm" }, langName()), h("span", { class: "caret" }, "▾")),
      menu),
    h("span", { class: "stat-chip streak" + (data.streak ? "" : " off"), title: "Day streak" }, "🔥 ", data.streak),
    h("span", { class: "stat-chip xp", title: "Total XP" }, "⭐ ", data.xp));
}

function lessonState(ui, li) {
  const c = course();
  const idx = ui * LESSONS_PER_UNIT + li;
  const start = c.startUnit * LESSONS_PER_UNIT;
  const id = `${UNITS[ui].id}-${li}`;
  const done = Boolean(c.completed[id]);
  const prevId = idx > 0 ? `${UNITS[Math.floor((idx - 1) / LESSONS_PER_UNIT)].id}-${(idx - 1) % LESSONS_PER_UNIT}` : null;
  const unlocked = done || idx <= start || (prevId && c.completed[prevId]);
  return { id, idx, done, unlocked, testedOut: idx < start && !done };
}

function currentLesson() {
  for (let ui = course().startUnit; ui < UNITS.length; ui++)
    for (let li = 0; li < LESSONS_PER_UNIT; li++) {
      const s = lessonState(ui, li);
      if (!s.done && s.unlocked) return { ui, li };
    }
  return null;
}

function learnView() {
  const cur = currentLesson();
  const offsets = [0, -70, 50];
  let openPop = null;
  return h("div", { class: "path" }, UNITS.map((u, ui) => {
    const unitDone = [0, 1, 2].every((li) => lessonState(ui, li).done);
    const testedOut = ui < course().startUnit;
    return h("section", { class: "unit" },
      h("div", { class: "unit-banner", style: { background: u.color } },
        h("div", {},
          h("span", { class: "unit-kicker" }, `Unit ${ui + 1} · ${u.level}`),
          h("h2", {}, u.title),
          h("p", {}, u.desc)),
        h("span", { class: "unit-badge" }, unitDone ? "✓ Done" : testedOut ? "Tested out" : `${u.words.length} words`)),
      h("div", { class: "nodes" }, [0, 1, 2].map((li) => {
        const s = lessonState(ui, li);
        const isCur = cur && cur.ui === ui && cur.li === li;
        const icon = s.done ? "✓" : !s.unlocked ? "🔒" : li === 2 ? "💬" : li === 1 ? "🧩" : "⭐";
        const pop = h("div", { class: "node-pop", hidden: true, style: { "--accent": u.color } },
          h("strong", {}, LESSON_NAMES[li]),
          h("span", { class: "muted" }, s.unlocked ? `Lesson ${li + 1} of 3 · ${u.title}` : "Finish the lesson before this one to unlock it."),
          s.unlocked ? btn(s.done ? "Practise again +5 XP" : isCur ? "Start +15 XP" : "Start", () => startLesson(ui, li), "btn primary") : null);
        const node = h("button", {
          class: "node" + (s.done ? " done" : "") + (!s.unlocked ? " locked" : "") + (isCur ? " current" : "") + (s.testedOut ? " tested" : ""),
          type: "button", style: { "--accent": u.color },
          "aria-label": `${u.title}, ${LESSON_NAMES[li]}${s.done ? ", done" : !s.unlocked ? ", locked" : ""}`,
          onclick: (e) => {
            e.stopPropagation();
            if (openPop && openPop !== pop) openPop.hidden = true;
            pop.hidden = !pop.hidden;
            openPop = pop.hidden ? null : pop;
          }
        }, h("span", {}, icon));
        return h("div", { class: "node-wrap", style: { transform: `translateX(${offsets[li]}px)` } },
          isCur ? h("span", { class: "start-flag" }, "START") : null, node, pop);
      })));
  }), h("p", { class: "path-end muted" }, "More units are on the way! 🚧"));
}

function practiceView() {
  const c = course();
  const weak = Object.entries(c.mistakes).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]);
  const words = UNITS.flatMap((u) => u.words);
  return h("div", { class: "panel-page" },
    h("h1", {}, "Practice"),
    h("p", { class: "muted" }, "Review the words you find hardest. Practice sessions give 10 XP."),
    h("div", { class: "practice-cards" },
      h("button", { class: "practice-card", type: "button", onclick: () => startPractice() },
        h("span", { class: "pc-icon" }, "🎯"), h("strong", {}, "Practise weak words"), h("span", { class: "muted" }, weak.length ? `${weak.length} words to review` : "Mixed review of what you've learned")),
      h("button", { class: "practice-card", type: "button", onclick: () => startPlacementRetake() },
        h("span", { class: "pc-icon" }, "🧭"), h("strong", {}, "Retake placement test"), h("span", { class: "muted" }, `Current level: ${c.level}`))),
    weak.length ? h("div", { class: "card-list" },
      h("h2", {}, "Words to review"),
      weak.slice(0, 12).map(([key, n]) => {
        const w = words.find((x) => x.key === key);
        if (!w) return null;
        return h("div", { class: "word-row" },
          h("span", { class: "word-emoji" }, w.img || "🔤"),
          h("div", { class: "grow" }, h("strong", { lang: lang() }, w[lang()]), h("span", { class: "muted" }, " — " + w.en)),
          h("span", { class: "muted small" }, `${n}× missed`),
          btn("🔊", () => speak(w[lang()], lang()), "icon-btn", { "aria-label": "Listen" }));
      })) : null);
}

function profileView() {
  const p = data.profile;
  const u = store.currentUser();
  const answerLabel = (id) => ONBOARDING.find((q) => q.id === id)?.options.find((o) => o.value === p.answers[id])?.label || "—";
  const goalSelect = h("select", { class: "select", onchange: (e) => { p.answers.goal = e.target.value; save(); showHome(); } },
    ONBOARDING.find((q) => q.id === "goal").options.map((o) => h("option", { value: o.value, selected: o.value === p.answers.goal }, `${o.label} (${o.hint})`)));
  const totalLessons = UNITS.length * LESSONS_PER_UNIT;
  return h("div", { class: "panel-page" },
    h("div", { class: "profile-head" },
      h("div", { class: "avatar-big" }, (p.name || "?").slice(0, 1).toUpperCase()),
      h("div", {}, h("h1", {}, p.name || "Learner"), h("p", { class: "muted" }, u ? u.email : store.accountsEnabled() ? "Guest — progress saved on this device only" : "Progress saved on this device"))),
    h("div", { class: "stat-grid" },
      statBox("🔥", data.streak, "day streak"), statBox("⭐", data.xp, "total XP"),
      statBox("🏅", course().level, "level"), statBox("📚", `${Object.keys(course().completed).length}/${totalLessons}`, "lessons")),
    h("div", { class: "card-list" },
      h("h2", {}, "My languages"),
      Object.entries(data.courses).filter(([c]) => LANGUAGES[c]).map(([code, c]) => h("div", { class: "word-row" },
        flag(code, 36), h("div", { class: "grow" }, h("strong", {}, langName(code)), h("span", { class: "muted" }, ` · ${c.level || "not tested"} · ${c.xp || 0} XP`)),
        code === lang() ? h("span", { class: "pill" }, "Active") : btn("Switch", () => { p.target = code; save(); showHome("learn"); }, "btn secondary small"))),
      btn("+ Add a language", () => startOnboarding(2), "btn secondary")),
    h("div", { class: "card-list" },
      h("h2", {}, "About me"),
      h("div", { class: "kv" }, h("span", {}, "I speak"), h("strong", {}, NATIVE_LANGUAGES.find((l) => l.code === p.native)?.name || "English")),
      h("div", { class: "kv" }, h("span", {}, "Learning for"), h("strong", {}, answerLabel("reason"))),
      h("div", { class: "kv" }, h("span", {}, "Practice time"), h("strong", {}, answerLabel("time"))),
      h("label", { class: "kv" }, h("span", {}, "Daily goal"), goalSelect)),
    h("div", { class: "stack" },
      u ? btn("Log out", async () => { await store.signOut(); data = null; showWelcome(); }, "btn secondary")
        : store.accountsEnabled() ? btn("Create a profile to save progress", () => showAuth("signup"), "btn primary") : null,
      !u && store.accountsEnabled() ? btn("Log in to an existing account", () => showAuth("login"), "btn ghost") : null,
      btn("Reset all progress", () => {
        if (!confirm("Delete all your progress and answers? This can't be undone.")) return;
        const name = p.name;
        data = store.emptyData();
        data.profile.name = name;
        save();
        startOnboarding(1);
      }, "btn danger")));
}

const statBox = (icon, value, label) => h("div", { class: "stat-box" }, h("span", { class: "stat-icon" }, icon), h("strong", {}, value), h("span", { class: "muted small" }, label));

function sideCards() {
  const pct = Math.min(100, Math.round((data.todayXp / goal()) * 100));
  const u = store.currentUser();
  return [
    h("div", { class: "side-card" },
      h("h3", {}, "Daily goal"),
      h("div", { class: "goal-row" }, h("span", { class: "goal-icon" }, pct >= 100 ? "🏆" : "🎯"),
        h("div", { class: "grow" }, h("div", { class: "progress small" }, h("div", { class: "progress-fill", style: { width: pct + "%" } })),
          h("span", { class: "muted small" }, `${data.todayXp} / ${goal()} XP today`)))),
    h("div", { class: "side-card" },
      h("h3", {}, `${langName()} level`),
      h("div", { class: "goal-row" }, h("span", { class: "level-mini" }, course().level), h("span", { class: "muted" }, LEVELS.find((l) => l.id === course().level)?.name))),
    !u && store.accountsEnabled() ? h("div", { class: "side-card accent" },
      h("h3", {}, "Save your progress"),
      h("p", { class: "muted small" }, "Create a free profile so you never lose your streak."),
      btn("Create profile", () => showAuth("signup"), "btn primary"),
      btn("Log in", () => showAuth("login"), "btn ghost")) : null
  ];
}

// ---------- Lessons ----------
function startLesson(ui, li) {
  const id = `${UNITS[ui].id}-${li}`;
  const replay = Boolean(course().completed[id]);
  runSession({
    mode: "lesson",
    title: `${UNITS[ui].title} · ${LESSON_NAMES[li]}`,
    exercises: buildLesson(ui, li, lang()),
    onExit: () => showHome("learn"),
    onFinish: (results, stats) => {
      const xp = replay ? 5 : 10 + (stats.mistakes === 0 ? 5 : 0);
      course().completed[id] = true;
      addXp(xp);
      showComplete(xp, stats, () => showHome("learn"));
    }
  });
}

function startPractice() {
  runSession({
    mode: "practice",
    title: "Practice",
    exercises: buildPractice(course(), lang()),
    onExit: () => showHome("practice"),
    onFinish: (results, stats) => { addXp(10); showComplete(10, stats, () => showHome("practice")); }
  });
}

function startPlacementRetake() {
  if (confirm("Retake the placement test? Your starting unit will be set by the new result (finished lessons stay finished).")) startPlacement();
}

function showComplete(xp, stats, onDone) {
  const acc = Math.round((stats.firstTry / stats.total) * 100);
  const secs = Math.round(stats.ms / 1000);
  const goalHit = data.todayXp >= goal() && data.todayXp - xp < goal();
  mount(h("div", { class: "result-screen" },
    h("div", { class: "result-card" },
      h("div", { class: "complete-emoji" }, acc === 100 ? "🏆" : "🎉"),
      h("h1", {}, acc === 100 ? "Perfect lesson!" : "Lesson complete!"),
      h("div", { class: "result-stats" },
        h("div", { class: "rs xp" }, h("span", {}, "Total XP"), h("strong", {}, "+" + xp)),
        h("div", { class: "rs acc" }, h("span", {}, "Accuracy"), h("strong", {}, acc + "%")),
        h("div", { class: "rs time" }, h("span", {}, "Time"), h("strong", {}, `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`))),
      goalHit ? h("p", { class: "goal-hit" }, "🎯 You reached your daily goal!") : null,
      h("p", { class: "muted" }, `🔥 ${data.streak} day streak`),
      btn("Continue", onDone, "btn primary big", { autofocus: true }))));
  if (window.confetti) window.confetti({ particleCount: acc === 100 ? 160 : 90, spread: 90, origin: { y: 0.3 } });
  keyHandler = (e) => { if (e.key === "Enter") onDone(); };
}

// The lesson player shared by lessons, practice and the placement test.
function runSession({ mode, title, exercises, onFinish, onExit }) {
  const placement = mode === "placement";
  const queue = exercises.map((ex) => ({ ex, retry: false }));
  const total = exercises.length;
  const results = [];
  const stats = { total, firstTry: 0, mistakes: 0, ms: 0 };
  const started = Date.now();
  let pos = 0, solved = 0, current = null, answered = false;

  const fill = h("div", { class: "progress-fill" });
  const body = h("main", { class: "lesson-body" });
  const feedback = h("div", { class: "feedback-text" });
  const mainBtn = h("button", { class: "btn primary big", type: "button" }, "Check");
  const skipBtn = h("button", { class: "btn ghost", type: "button" }, placement ? "I don't know" : "Skip");
  const footer = h("footer", { class: "lesson-foot" }, h("div", { class: "foot-inner" }, feedback, h("div", { class: "foot-actions" }, skipBtn, mainBtn)));

  mount(h("div", { class: "lesson" },
    h("header", { class: "lesson-top" },
      btn("✕", () => { if (pos === 0 || confirm("Quit? Your progress in this lesson will be lost.")) onExit(); }, "icon-btn", { "aria-label": "Quit lesson" }),
      h("div", { class: "progress" }, fill),
      h("span", { class: "lesson-title hide-sm" }, title)),
    body, footer));

  keyHandler = (e) => {
    if (e.key === "Enter" && document.activeElement?.tagName !== "BUTTON" && !mainBtn.disabled) { e.preventDefault(); mainBtn.click(); }
    else if (!answered && current?.onKey && document.activeElement?.tagName !== "INPUT" && /^[1-9]$/.test(e.key)) current.onKey(e.key);
  };

  function setProgress() {
    fill.style.width = ((placement ? pos : solved) / total) * 100 + "%";
  }

  function next() {
    if (pos >= queue.length) {
      stats.ms = Date.now() - started;
      return onFinish(results, stats);
    }
    answered = false;
    const item = queue[pos];
    const ctx = {
      lang: lang(), langName: langName(), autoSpeak: true,
      ready: (ok) => { if (!answered) mainBtn.disabled = !ok; },
      done: (result) => finish(result)
    };
    current = renderExercise(item.ex, ctx);
    footer.className = "lesson-foot";
    feedback.replaceChildren();
    mainBtn.textContent = "Check";
    mainBtn.disabled = true;
    mainBtn.hidden = Boolean(current.selfChecking);
    skipBtn.hidden = false;
    body.replaceChildren(h("div", { class: "exercise" }, item.retry ? h("span", { class: "retry-tag" }, "↻ Previous mistake") : null, current.el));
    setProgress();
  }

  function finish(result) {
    if (answered) return;
    answered = true;
    const item = queue[pos];
    if (result.ok) {
      solved++;
      if (!item.retry) stats.firstTry++;
    } else {
      stats.mistakes++;
      if (!placement && !item.retry) queue.push({ ex: item.ex, retry: true });
      if (placement) solved++;
    }
    if (!item.retry) results.push({ ...result, tier: item.ex.tier });
    if (result.wordKey && course()) {
      const m = course().mistakes;
      m[result.wordKey] = Math.max(0, (m[result.wordKey] || 0) + (result.ok ? -1 : 1));
      if (!m[result.wordKey]) delete m[result.wordKey];
    }

    const good = result.ok;
    footer.className = "lesson-foot " + (good ? "good" : "bad");
    const praise = ["Great job!", "Nicely done!", "Excellent!", "You got it!", "Correct!"];
    feedback.replaceChildren(
      h("span", { class: "fb-icon" }, good ? "✓" : "✕"),
      h("div", {},
        h("strong", {}, good ? (result.note ? "Correct, almost perfect!" : praise[Math.floor(Math.random() * praise.length)]) : "Not quite"),
        result.note ? h("span", {}, result.note) : null,
        !good && result.correct ? h("span", {}, h("b", {}, "Correct answer: "), h("span", { lang: lang() }, result.correct)) : null));
    if (result.speakText && good) speak(result.speakText, lang());
    mainBtn.hidden = false;
    mainBtn.disabled = false;
    mainBtn.textContent = "Continue";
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
    finish({ ...r, ok: false });
  });

  next();
}

// ---------- Start ----------
(async function boot() {
  mount(h("div", { class: "loading" }, logo(), h("p", { class: "muted" }, "Loading…")));
  await store.initStore();
  data = await store.loadData();
  if (data?.profile?.target && data.courses?.[data.profile.target]?.placementDone) showHome();
  else if (data?.profile?.name) startOnboarding(1);
  else showWelcome();
})();
