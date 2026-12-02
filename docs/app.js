(() => {
  "use strict";

  const CATEGORIES = window.WORD_CATEGORIES || [];
  const STORAGE_KEY = "spanish-flashcards-v1";
  const $ = (id) => document.getElementById(id);

  // ---------- Saved data (browser localStorage) ----------
  const defaultSave = {
    theme: null,
    selected: ["basics"],
    settings: { direction: "es-en", mode: "type", count: "10" },
    stats: { quizzes: 0, best: 0, learned: [], streak: 0, lastDay: null }
  };

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!raw) return structuredClone(defaultSave);
      return {
        ...structuredClone(defaultSave),
        ...raw,
        settings: { ...defaultSave.settings, ...raw.settings },
        stats: { ...defaultSave.stats, ...raw.stats }
      };
    } catch {
      return structuredClone(defaultSave);
    }
  }
  const save = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch { /* private mode etc. */ }
  };
  let data = load();

  // ---------- Helpers ----------
  function shuffle(list) {
    const a = list.slice(); // copy, so the original list is never reordered
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const stripAccents = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "");

  // Make answers comparable: lower case, no punctuation, no extra spaces, no leading articles.
  function normalize(text, lang, { keepAccents = false } = {}) {
    let s = text.toLowerCase().trim();
    if (!keepAccents) s = stripAccents(s);
    s = s.replace(/[¡!¿?.,;:"()]/g, "").replace(/’/g, "'").replace(/\s+/g, " ").trim();
    if (lang === "en") s = s.replace(/^(the|a|an|to) /, "");
    if (lang === "es") s = s.replace(/^(el|la|los|las|un|una) /, "");
    return s;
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

  // Returns "exact", "accent" (right but accents missing), "typo" (close enough), or "wrong".
  function grade(userAnswer, accepted, lang) {
    const plain = normalize(userAnswer, lang);
    if (!plain) return "wrong";
    for (const ans of accepted) {
      if (normalize(userAnswer, lang, { keepAccents: true }) === normalize(ans, lang, { keepAccents: true })) return "exact";
    }
    for (const ans of accepted) {
      if (plain === normalize(ans, lang)) return "accent";
    }
    for (const ans of accepted) {
      const target = normalize(ans, lang);
      const allowed = target.length >= 8 ? 2 : target.length >= 4 ? 1 : 0;
      if (allowed && levenshtein(plain, target) <= allowed) return "typo";
    }
    return "wrong";
  }

  const allWords = () => CATEGORIES.flatMap((c) => c.words);
  const today = () => new Date().toISOString().slice(0, 10);

  // ---------- Text-to-speech (built into the browser) ----------
  let spanishVoice = null;
  function pickVoice() {
    if (!("speechSynthesis" in window)) return;
    const voices = speechSynthesis.getVoices();
    spanishVoice = voices.find((v) => v.lang === "es-ES") || voices.find((v) => v.lang.startsWith("es")) || null;
  }
  if ("speechSynthesis" in window) {
    pickVoice();
    speechSynthesis.onvoiceschanged = pickVoice;
  }
  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "es-ES";
    if (spanishVoice) u.voice = spanishVoice;
    u.rate = 0.85;
    speechSynthesis.speak(u);
  }

  // ---------- Screens ----------
  function show(screen) {
    for (const s of ["home", "quiz", "results"]) $("screen-" + s).hidden = s !== screen;
    window.scrollTo({ top: 0 });
  }

  // ---------- Theme ----------
  function applyTheme() {
    const theme = data.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
    $("theme-toggle").textContent = theme === "dark" ? "☀️" : "🌙";
  }
  $("theme-toggle").addEventListener("click", () => {
    data.theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    save();
    applyTheme();
  });

  // ---------- Home ----------
  function renderStats() {
    const s = data.stats;
    const total = allWords().length;
    const items = [
      [`${s.learned.length}/${total}`, "words learned"],
      [s.quizzes, "quizzes done"],
      [`${s.best}%`, "best score"],
      [`${s.streak} 🔥`, "day streak"]
    ];
    $("stats").replaceChildren(...items.map(([value, label]) => {
      const div = document.createElement("div");
      div.className = "stat";
      const strong = document.createElement("strong");
      strong.textContent = value;
      const span = document.createElement("span");
      span.textContent = label;
      div.append(strong, span);
      return div;
    }));
  }

  function renderCategories() {
    $("categories").replaceChildren(...CATEGORIES.map((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "category";
      btn.setAttribute("aria-pressed", data.selected.includes(cat.id));
      const learned = cat.words.filter((w) => data.stats.learned.includes(w.es)).length;
      btn.innerHTML = `<span class="category-icon"></span><span class="category-name"></span><span class="category-meta"></span>`;
      btn.children[0].textContent = cat.icon;
      btn.children[1].textContent = cat.name;
      btn.children[2].textContent = `${cat.words.length} words · ${learned} learned`;
      btn.addEventListener("click", () => {
        data.selected = data.selected.includes(cat.id)
          ? data.selected.filter((id) => id !== cat.id)
          : [...data.selected, cat.id];
        save();
        renderCategories();
      });
      return btn;
    }));
    updateStartButton();
  }

  function updateStartButton() {
    const n = CATEGORIES.filter((c) => data.selected.includes(c.id)).reduce((sum, c) => sum + c.words.length, 0);
    $("start-btn").disabled = n === 0;
    $("start-hint").textContent = n === 0 ? "Pick at least one topic to start." : `${n} words in your selection.`;
  }

  function restoreSettings() {
    for (const [name, value] of Object.entries(data.settings)) {
      const input = document.querySelector(`input[name="${name}"][value="${value}"]`);
      if (input) input.checked = true;
    }
  }
  document.querySelectorAll(".options input").forEach((input) => {
    input.addEventListener("change", () => {
      data.settings[input.name] = input.value;
      save();
    });
  });

  function goHome() {
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    renderStats();
    renderCategories();
    show("home");
  }

  // ---------- Quiz ----------
  let quiz = null;

  function startQuiz(words) {
    const { direction, mode, count } = data.settings;
    let list = shuffle(words);
    if (count !== "all") list = list.slice(0, Number(count));
    quiz = { direction, mode, list, index: 0, score: 0, results: [], answered: false, hintLevel: 0 };
    show("quiz");
    renderQuestion();
  }

  $("start-btn").addEventListener("click", () => {
    const words = CATEGORIES.filter((c) => data.selected.includes(c.id)).flatMap((c) => c.words);
    if (words.length) startQuiz(words);
  });

  const current = () => quiz.list[quiz.index];
  const promptText = (w) => (quiz.direction === "es-en" ? w.es : w.en[0]);
  const answers = (w) => (quiz.direction === "es-en" ? w.en : [w.es]);
  const answerLang = () => (quiz.direction === "es-en" ? "en" : "es");

  function renderQuestion() {
    const w = current();
    quiz.answered = false;
    quiz.hintLevel = 0;

    const card = $("card");
    card.classList.remove("pop", "shake");
    void card.offsetWidth; // restart animation
    card.classList.add("pop");

    const esToEn = quiz.direction === "es-en";
    $("card-label").textContent = esToEn ? "Translate to English" : "Translate to Spanish";
    $("card-word").textContent = promptText(w);
    $("card-word").lang = esToEn ? "es" : "en";
    $("speak-btn").hidden = !esToEn; // in English→Spanish it would give the answer away
    $("card-count").textContent = `Question ${quiz.index + 1} of ${quiz.list.length}`;

    const pct = (quiz.index / quiz.list.length) * 100;
    $("progress-fill").style.width = pct + "%";
    $("progress").setAttribute("aria-valuemax", quiz.list.length);
    $("progress").setAttribute("aria-valuenow", quiz.index);
    $("score-pill").textContent = `${quiz.score} ✓`;

    $("feedback").hidden = true;
    $("next-btn").hidden = true;

    const typing = quiz.mode === "type";
    $("answer-form").hidden = !typing;
    $("choices").hidden = typing;
    $("kbd-choice-hint").hidden = typing;
    $("accent-keys").hidden = esToEn;

    if (typing) {
      const input = $("answer-input");
      input.value = "";
      input.disabled = false;
      $("check-btn").disabled = false;
      $("hint-btn").disabled = false;
      input.placeholder = esToEn ? "Type the English word…" : "Escribe la palabra…";
      input.focus();
    } else {
      renderChoices(w);
    }
  }

  function renderChoices(w) {
    const correct = answers(w)[0];
    const pool = shuffle(quiz.list.length >= 4 ? quiz.list : allWords())
      .map((x) => answers(x)[0])
      .filter((a, i, arr) => a !== correct && arr.indexOf(a) === i);
    // top up from all words if the topic is small
    for (const x of shuffle(allWords())) {
      if (pool.length >= 3) break;
      const a = answers(x)[0];
      if (a !== correct && !pool.includes(a)) pool.push(a);
    }
    const options = shuffle([correct, ...pool.slice(0, 3)]);
    $("choices").replaceChildren(...options.map((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice";
      btn.dataset.value = opt;
      const key = document.createElement("span");
      key.className = "choice-key";
      key.textContent = i + 1;
      const label = document.createElement("span");
      label.textContent = opt;
      btn.append(key, label);
      btn.addEventListener("click", () => submitAnswer(opt));
      return btn;
    }));
  }

  function submitAnswer(userAnswer) {
    if (quiz.answered) return;
    const w = current();
    if (quiz.mode === "type" && !userAnswer.trim()) {
      $("answer-input").focus();
      return;
    }
    quiz.answered = true;

    const result = grade(userAnswer, answers(w), answerLang());
    const ok = result !== "wrong";
    const shown = answers(w)[0];
    if (ok) quiz.score++;
    quiz.results.push({ word: w, ok, userAnswer, hinted: quiz.hintLevel > 0 });

    if (ok && !data.stats.learned.includes(w.es)) data.stats.learned.push(w.es);

    // Feedback
    const fb = $("feedback");
    fb.hidden = false;
    fb.className = "feedback " + (ok ? "good" : "bad");
    const praise = ["¡Muy bien! 🎉", "¡Correcto! ✨", "¡Excelente! 🌟", "¡Perfecto! 👏", "Nice one! 💪"];
    const title = document.createElement("span");
    const note = document.createElement("small");
    if (result === "exact") {
      title.textContent = praise[Math.floor(Math.random() * praise.length)];
    } else if (result === "accent") {
      title.textContent = "Correct! ✅";
      note.textContent = `Watch the accents: “${shown}”`;
    } else if (result === "typo") {
      title.textContent = "Almost perfect! ✅";
      note.textContent = `Small typo — it's spelled “${shown}”`;
    } else {
      title.textContent = "Not quite — keep going! 💪";
      note.textContent = `The answer is “${shown}”`;
    }
    if (quiz.direction === "es-en" && w.en.length > 1 && ok) {
      note.textContent = (note.textContent ? note.textContent + " · " : "") + `Also: ${w.en.filter((e) => normalize(e, "en") !== normalize(userAnswer, "en")).join(", ")}`;
    }
    fb.replaceChildren(title, note);

    const card = $("card");
    card.classList.remove("pop", "shake");
    void card.offsetWidth;
    if (!ok) card.classList.add("shake");

    // Lock inputs
    if (quiz.mode === "type") {
      $("answer-input").disabled = true;
      $("check-btn").disabled = true;
      $("hint-btn").disabled = true;
    } else {
      document.querySelectorAll(".choice").forEach((btn) => {
        btn.disabled = true;
        if (btn.dataset.value === shown) btn.classList.add("correct");
        else if (btn.dataset.value === userAnswer) btn.classList.add("wrong");
      });
    }

    $("speak-btn").hidden = false;
    $("score-pill").textContent = `${quiz.score} ✓`;
    $("progress-fill").style.width = ((quiz.index + 1) / quiz.list.length) * 100 + "%";
    $("next-btn").textContent = quiz.index + 1 < quiz.list.length ? "Next →" : "See results";
    $("next-btn").hidden = false;
    $("next-btn").focus();
  }

  $("answer-form").addEventListener("submit", (e) => {
    e.preventDefault();
    submitAnswer($("answer-input").value);
  });

  $("hint-btn").addEventListener("click", () => {
    const target = answers(current())[0];
    quiz.hintLevel = Math.min(quiz.hintLevel + 1, Math.max(1, target.length - 1));
    const revealed = target
      .split("")
      .map((ch, i) => (i < quiz.hintLevel || ch === " " ? ch : "_"))
      .join("");
    const fb = $("feedback");
    fb.hidden = false;
    fb.className = "feedback";
    fb.textContent = `💡 ${revealed}`;
    $("answer-input").focus();
  });

  $("accent-keys").addEventListener("click", (e) => {
    if (e.target.tagName !== "BUTTON") return;
    const input = $("answer-input");
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? input.value.length;
    input.value = input.value.slice(0, start) + e.target.textContent + input.value.slice(end);
    input.focus();
    input.setSelectionRange(start + 1, start + 1);
  });

  $("speak-btn").addEventListener("click", () => speak(current().es));

  $("next-btn").addEventListener("click", () => {
    quiz.index++;
    if (quiz.index < quiz.list.length) renderQuestion();
    else finishQuiz();
  });

  $("quit-btn").addEventListener("click", () => {
    if (quiz.results.length === 0 || confirm("Quit this quiz? Your progress in this round will be lost.")) goHome();
  });

  document.addEventListener("keydown", (e) => {
    if ($("screen-quiz").hidden || !quiz) return;
    if (e.key === "Enter" && quiz.answered && document.activeElement !== $("next-btn")) {
      e.preventDefault();
      $("next-btn").click();
    } else if (quiz.mode === "choice" && !quiz.answered && /^[1-4]$/.test(e.key)) {
      const btn = document.querySelectorAll(".choice")[Number(e.key) - 1];
      if (btn) btn.click();
    }
  });

  // ---------- Results ----------
  function finishQuiz() {
    const total = quiz.list.length;
    const pct = Math.round((quiz.score / total) * 100);

    const s = data.stats;
    s.quizzes++;
    s.best = Math.max(s.best, pct);
    const t = today();
    if (s.lastDay !== t) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      s.streak = s.lastDay === yesterday ? s.streak + 1 : 1;
      s.lastDay = t;
    }
    save();

    $("results-score").textContent = quiz.score;
    $("results-total").textContent = total;
    let emoji, title, msg;
    if (pct === 100) { emoji = "🏆"; title = "¡Perfecto!"; msg = "A perfect score. You're on fire!"; }
    else if (pct >= 80) { emoji = "🎉"; title = "¡Muy bien!"; msg = "Great work — just a few to polish."; }
    else if (pct >= 50) { emoji = "👍"; title = "Good effort!"; msg = "You're getting there. Practise your mistakes to lock them in."; }
    else { emoji = "🌱"; title = "Keep practising!"; msg = "Every expert started here. Try your mistakes again."; }
    $("results-emoji").textContent = emoji;
    $("results-title").textContent = title;
    $("results-message").textContent = msg;

    const mistakes = quiz.results.filter((r) => !r.ok);
    $("retry-mistakes-btn").hidden = mistakes.length === 0;

    // Review list: mistakes first
    const review = $("review");
    const heading = document.createElement("h2");
    heading.textContent = "Review";
    const items = [...mistakes, ...quiz.results.filter((r) => r.ok)].map((r) => {
      const row = document.createElement("div");
      row.className = "review-item " + (r.ok ? "ok" : "miss");
      const left = document.createElement("div");
      const main = document.createElement("strong");
      main.textContent = `${r.word.es} — ${r.word.en[0]}`;
      left.append(main);
      if (!r.ok) {
        const you = document.createElement("div");
        you.className = "you";
        you.textContent = `You answered: ${r.userAnswer || "(nothing)"}`;
        left.append(you);
      }
      const speakBtn = document.createElement("button");
      speakBtn.className = "icon-btn";
      speakBtn.type = "button";
      speakBtn.textContent = "🔊";
      speakBtn.setAttribute("aria-label", `Hear ${r.word.es}`);
      speakBtn.addEventListener("click", () => speak(r.word.es));
      row.append(left, speakBtn);
      return row;
    });
    review.replaceChildren(heading, ...items);

    show("results");
    if (pct >= 80 && typeof window.confetti === "function") {
      window.confetti({ particleCount: 140, spread: 80, origin: { y: 0.3 } });
    }
  }

  $("retry-mistakes-btn").addEventListener("click", () => {
    const mistakes = quiz.results.filter((r) => !r.ok).map((r) => r.word);
    if (!mistakes.length) return;
    const saved = data.settings.count;
    data.settings.count = "all";
    startQuiz(mistakes);
    data.settings.count = saved;
  });
  $("again-btn").addEventListener("click", goHome);
  $("brand").addEventListener("click", () => {
    if (!$("screen-quiz").hidden && quiz && quiz.results.length && !confirm("Leave this quiz?")) return;
    goHome();
  });

  // ---------- Start ----------
  applyTheme();
  restoreSettings();
  goHome();
})();
