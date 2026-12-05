// Building lessons (lists of exercises), the adaptive placement test, and drawing each exercise type.
// `lang` = language being learned, `native` = language the learner speaks.

import { UNITS, ARTICLES, LEVEL_IDS } from "./content.js";
import { h, shuffle, pick, tokens, plainSentence, blankWord, grade, normalize, speak, canSpeak, langAttrs } from "./util.js";
import { T, langName } from "./i18n.js";

const allWords = () => UNITS.flatMap((u) => u.words);

function withoutArticle(text, lang) {
  const lower = text.toLowerCase();
  for (const art of ARTICLES[lang] || []) {
    if (art.endsWith("'") && lower.startsWith(art)) return text.slice(art.length);
    if (lower.startsWith(art + " ")) return text.slice(art.length + 1);
  }
  return text;
}

// Distractor words: same unit first, then the rest of the course.
function distractors(word, count, lang, needImg = false) {
  const unit = UNITS.find((u) => u.words.includes(word));
  const seen = new Set([normalize(word[lang], lang)]);
  const out = [];
  for (const w of [...shuffle(unit ? unit.words : []), ...shuffle(allWords())]) {
    if (out.length >= count) break;
    if (needImg && (!w.img || w.img === word.img || out.some((o) => o.img === w.img))) continue;
    const k = normalize(w[lang], lang);
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(w);
  }
  return out;
}

// Wrong replies for a conversation that doesn't list its own: replies from other units of the same level.
function otherReplies(dialog, lang) {
  const unit = UNITS.find((u) => u.dialogs.includes(dialog));
  const seen = new Set([normalize(dialog.reply[lang], lang)]);
  const pool = UNITS.filter((u) => u !== unit && u.level === unit?.level).flatMap((u) => u.dialogs.map((d) => d.reply));
  return shuffle(pool).filter((r) => {
    const k = normalize(r[lang], lang);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  }).slice(0, 2);
}

// ---------- Exercise makers ----------
const mk = {
  picture: (word, lang) => word.img
    ? { type: "picture", word, options: shuffle([word, ...distractors(word, 3, lang, true)]) }
    : mk.choose(word, lang),
  choose: (word, lang) => ({ type: "choose", word, options: shuffle([word, ...distractors(word, 3, lang)]) }),
  listen: (word, lang) => canSpeak(lang)
    ? { type: "listen", word, options: shuffle([word, ...distractors(word, 3, lang)]) }
    : mk.choose(word, lang),
  // Typing Persian needs a Persian keyboard, so Persian learners pick the word instead.
  type: (word, lang) => (lang === "fa" ? mk.choose(word, lang) : { type: "type", word }),
  match: (words) => ({ type: "match", words: words.slice(0, 4) }),
  fill: (sentence, lang) => {
    const correct = blankWord(sentence[lang]);
    const unit = UNITS.find((u) => u.sentences.includes(sentence));
    const candidates = (u) => [...u.sentences.map((s) => blankWord(s[lang])), ...u.words.map((w) => withoutArticle(w[lang], lang))];
    const seen = new Set([normalize(correct, lang, { keepArticles: true, keepAccents: true })]);
    const others = [];
    for (const w of [...shuffle(candidates(unit)), ...shuffle(UNITS.filter((u) => u.level === unit.level).flatMap(candidates)), ...shuffle(UNITS.flatMap(candidates))]) {
      if (others.length >= 3) break;
      const k = w && normalize(w, lang, { keepArticles: true, keepAccents: true });
      if (!k || seen.has(k)) continue;
      seen.add(k);
      others.push(w);
    }
    return { type: "fill", sentence, options: shuffle([correct, ...others]) };
  },
  build: (sentence, outLang, toTarget) => {
    const answer = tokens(sentence[outLang]);
    const unit = UNITS.find((u) => u.sentences.includes(sentence));
    const pool = [...unit.sentences, ...UNITS.flatMap((u) => u.sentences)].filter((s) => s !== sentence);
    const extra = shuffle(tokens(pool.map((s) => s[outLang]).join(" ")))
      .filter((w, i, arr) => !answer.some((a) => a.toLowerCase() === w.toLowerCase()) && arr.findIndex((x) => x.toLowerCase() === w.toLowerCase()) === i)
      .slice(0, answer.length > 9 ? 3 : Math.max(2, 7 - answer.length));
    return { type: "build", sentence, toTarget, tiles: shuffle([...answer, ...extra]) };
  },
  dialog: (dialog, lang) => ({ type: "dialog", dialog, options: shuffle([dialog.reply, ...(dialog.wrong || otherReplies(dialog, lang))]) })
};

export function buildLesson(unitIndex, lessonIndex, lang, native) {
  const u = UNITS[unitIndex];
  const [a, b] = [u.words.slice(0, 4), u.words.slice(4, 8)];
  const s = u.sentences;
  const d = u.dialogs;
  const toT = (x) => mk.build(x, lang, true);
  const toN = (x) => mk.build(x, native, false);
  if (lessonIndex === 0) {
    return [mk.picture(a[0], lang), mk.choose(a[1], lang), mk.listen(a[2], lang), mk.picture(a[3], lang),
      mk.match(a), mk.type(a[0], lang), mk.choose(a[2], lang), mk.type(a[1], lang), mk.fill(s[0], lang)];
  }
  if (lessonIndex === 1) {
    return [mk.picture(b[0], lang), mk.choose(b[1], lang), mk.listen(b[2], lang), mk.match(b),
      mk.fill(s[1], lang), toT(s[2]), mk.type(b[3], lang), toN(s[1]), mk.fill(s[3], lang)];
  }
  return [mk.dialog(d[0], lang), toT(s[3]), mk.fill(s[2], lang), mk.dialog(d[1], lang),
    mk.type(pick(u.words), lang), mk.match(shuffle(u.words)), toN(s[0]), mk.listen(pick(u.words), lang), toT(pick(s))];
}

// Practice: words the learner got wrong before, topped up with words from reached units.
export function buildPractice(course, lang) {
  const reached = UNITS.filter((u, i) => i < (course.startUnit || 0) || course.completed?.[`${u.id}-0`]);
  const pool = (reached.length ? reached : [UNITS[0]]).flatMap((u) => u.words);
  const weak = Object.entries(course.mistakes || {}).sort((x, y) => y[1] - x[1]).map(([k]) => allWords().find((w) => w.key === k)).filter(Boolean);
  const words = [...weak, ...shuffle(pool)].filter((w, i, arr) => arr.indexOf(w) === i).slice(0, 8);
  const makers = [mk.choose, mk.type, mk.listen, mk.picture];
  const list = words.map((w, i) => makers[i % makers.length](w, lang));
  if (words.length >= 4) list.splice(4, 0, mk.match(words.slice(0, 4)));
  return list;
}

// ---------- Adaptive placement test ----------
// Start at the learner's own estimate. Two right answers at a level = level passed, move up.
// Two wrong answers = level failed: step down once if the level below hasn't been checked, otherwise stop.
export function createPlacement(lang, startLevel = 0) {
  let level = startLevel, right = 0, wrong = 0, passed = -1, asked = 0, done = false;
  const tested = new Set([level]);
  const used = new Set();
  const counts = {};

  function question(lv) {
    const units = UNITS.filter((u) => u.level === LEVEL_IDS[lv]);
    const n = counts[lv] = (counts[lv] || 0) + 1;
    // Lower levels start with vocabulary; higher levels go straight to grammar in context.
    const order = lv <= 1 ? ["choose", "fill", "dialog"] : ["fill", "dialog", "fill"];
    const kind = order[(n - 1) % order.length];
    const pool = kind === "choose" ? units.flatMap((u) => u.words) : kind === "fill" ? units.flatMap((u) => u.sentences) : units.flatMap((u) => u.dialogs);
    const item = shuffle(pool).find((x) => !used.has(x)) || pick(pool);
    used.add(item);
    asked++;
    const ex = kind === "choose" ? mk.choose(item, lang) : kind === "fill" ? mk.fill(item, lang) : mk.dialog(item, lang);
    return { ...ex, level: LEVEL_IDS[lv] };
  }

  return {
    first: () => question(level),
    next(result) {
      if (done) return null;
      result.ok ? right++ : wrong++;
      if (right >= 2) {
        passed = Math.max(passed, level);
        right = wrong = 0;
        if (level === LEVEL_IDS.length - 1 || tested.has(level + 1)) { done = true; return null; }
        level++;
        tested.add(level);
      } else if (wrong >= 2) {
        right = wrong = 0;
        if (level > 0 && level - 1 > passed && !tested.has(level - 1)) {
          level--;
          tested.add(level);
        } else { done = true; return null; }
      }
      return question(level);
    },
    result: () => passed, // -1 = Pre-A1, 0 = A1 … 5 = C2
    progress: () => (done ? 1 : Math.min(0.92, asked / (asked + 2 * (LEVEL_IDS.length - level)))),
    currentLevel: () => LEVEL_IDS[level]
  };
}

// ---------- Rendering ----------
// Each renderer returns { el, check(), onKey? }. ctx.ready(bool) turns the Check button on/off;
// ctx.done(result) is for exercises that finish themselves (matching pairs).

const speakBtn = (text, lang) => canSpeak(lang) ? h("button", {
  class: "speak-btn", type: "button", "aria-label": T("listen"), title: T("listen"),
  onclick: (e) => { e.stopPropagation(); speak(text, lang); }
}, "🔊") : null;

function choiceList(options, ctx, contentOf, cls = "choice") {
  let selected = null;
  const buttons = options.map((opt, i) => h("button", { class: cls, type: "button", onclick: () => select(i) },
    h("span", { class: "key" }, i + 1), contentOf(opt)));
  function select(i) {
    selected = options[i];
    buttons.forEach((b, j) => b.classList.toggle("selected", i === j));
    ctx.ready(true);
    ctx.onSelect?.(options[i]);
  }
  return {
    buttons,
    get selected() { return selected; },
    onKey(key) { const n = Number(key); if (n >= 1 && n <= options.length) select(n - 1); },
    mark(correctOpt) {
      buttons.forEach((b, j) => {
        b.disabled = true;
        if (options[j] === correctOpt) b.classList.add("right");
        else if (options[j] === selected) b.classList.add("wrong");
      });
    }
  };
}

// Buttons for letters that are hard to type. Russian gets the whole Cyrillic alphabet in keyboard order,
// for learners without a Russian keyboard.
function accentKeys(input, lang) {
  const letters = { es: "áéíóúñü¿¡", it: "àèéìòù", fr: "àâçéèêëîïôûùœ", de: "äöüß", tr: "çğıİöşü", ru: "йцукенгшщзхъфывапролджэячсмитьбюё" }[lang] || "";
  if (!letters) return null;
  return h("div", { class: "accent-keys" }, [...letters].map((ch) => h("button", {
    type: "button", tabindex: "-1",
    onclick: () => {
      const s = input.selectionStart ?? input.value.length, e = input.selectionEnd ?? s;
      input.value = input.value.slice(0, s) + ch + input.value.slice(e);
      input.focus();
      input.setSelectionRange(s + 1, s + 1);
      input.dispatchEvent(new Event("input"));
    }
  }, ch)));
}

const textIn = (code, text, cls = "label") => h("span", { class: cls, ...langAttrs(code) }, text);

const renderers = {
  picture(ex, ctx) {
    const { word } = ex, { lang, native } = ctx;
    const list = choiceList(ex.options, ctx, (w) => h("span", { class: "pic", role: "img", "aria-label": w[native] }, w.img), "choice picture");
    setTimeout(() => speak(word[lang], lang), 300);
    return {
      el: h("div", {},
        h("h2", { class: "ex-title" }, T("selectPicture")),
        h("div", { class: "prompt-row" }, speakBtn(word[lang], lang), textIn(lang, word[lang], "prompt-word")),
        h("div", { class: "picture-grid" }, list.buttons)),
      onKey: list.onKey,
      check() {
        list.mark(word);
        return { ok: list.selected === word, correct: `${word[lang]} = ${word[native]}`, wordKey: word.key };
      }
    };
  },

  choose(ex, ctx) {
    const { word } = ex, { lang, native } = ctx;
    const list = choiceList(ex.options, ctx, (w) => textIn(lang, w[lang]));
    ctx.onSelect = (w) => speak(w[lang], lang);
    return {
      el: h("div", {},
        h("h2", { class: "ex-title" }, T("howSay", { w: word[native] })),
        word.img ? h("div", { class: "big-emoji" }, word.img) : null,
        h("div", { class: "choice-list" }, list.buttons)),
      onKey: list.onKey,
      check() {
        list.mark(word);
        return { ok: list.selected === word, correct: word[lang], wordKey: word.key };
      }
    };
  },

  listen(ex, ctx) {
    const { word } = ex, { lang, native } = ctx;
    const list = choiceList(ex.options, ctx, (w) => textIn(lang, w[lang]));
    setTimeout(() => speak(word[lang], lang), 300);
    return {
      el: h("div", {},
        h("h2", { class: "ex-title" }, T("whatHear")),
        h("div", { class: "listen-row" },
          h("button", { class: "speak-big", type: "button", onclick: () => speak(word[lang], lang), "aria-label": T("listen") }, "🔊"),
          h("button", { class: "speak-slow", type: "button", onclick: () => speak(word[lang], lang, true), "aria-label": T("slow") }, "🐢")),
        h("div", { class: "choice-list" }, list.buttons)),
      onKey: list.onKey,
      check() {
        list.mark(word);
        return { ok: list.selected === word, correct: `${word[lang]} (${word[native]})`, wordKey: word.key };
      }
    };
  },

  type(ex, ctx) {
    const { word } = ex, { lang, native } = ctx;
    const input = h("input", {
      class: "text-answer", type: "text", ...langAttrs(lang), autocomplete: "off", autocapitalize: "off", spellcheck: "false",
      placeholder: T("typeIn", { lang: langName(lang, { inText: true }) }), "aria-label": T("typeIn", { lang: langName(lang, { inText: true }) }),
      oninput: () => ctx.ready(input.value.trim().length > 0)
    });
    setTimeout(() => input.focus(), 50);
    return {
      el: h("div", {},
        h("h2", { class: "ex-title" }, T("writeIn", { lang: langName(lang, { inText: true }) })),
        h("div", { class: "prompt-card" }, word.img ? h("span", { class: "big-emoji small" }, word.img) : null, textIn(native, word[native], "prompt-word")),
        input, accentKeys(input, lang)),
      check() {
        input.disabled = true;
        const g = grade(input.value, word[lang], lang);
        const note = g === "accent" ? T("mindAccents", { w: word[lang] }) : g === "typo" ? T("watchSpelling", { w: word[lang] }) : null;
        return { ok: g !== "wrong", correct: word[lang], note, wordKey: word.key, speakText: word[lang] };
      }
    };
  },

  match(ex, ctx) {
    const { lang, native } = ctx;
    let left = null, right = null, matched = 0, mistakes = 0;
    const mkBtn = (w, side) => h("button", {
      class: "match-btn", type: "button", ...langAttrs(side === "l" ? lang : native),
      onclick: (e) => tap(e.currentTarget, w, side)
    }, side === "l" ? w[lang] : w[native]);
    const leftBtns = shuffle(ex.words).map((w) => mkBtn(w, "l"));
    const rightBtns = shuffle(ex.words).map((w) => mkBtn(w, "r"));
    function tap(btn, w, side) {
      if (btn.disabled) return;
      if (side === "l") { speak(w[lang], lang); leftBtns.forEach((b) => b.classList.remove("selected")); left = { btn, w }; }
      else { rightBtns.forEach((b) => b.classList.remove("selected")); right = { btn, w }; }
      btn.classList.add("selected");
      if (!left || !right) return;
      if (left.w === right.w) {
        for (const b of [left.btn, right.btn]) { b.classList.remove("selected"); b.classList.add("right"); b.disabled = true; }
        if (++matched === ex.words.length) ctx.done({ ok: true, perfect: mistakes === 0 });
      } else {
        mistakes++;
        for (const b of [left.btn, right.btn]) {
          b.classList.remove("selected"); b.classList.add("wrong");
          setTimeout(() => b.classList.remove("wrong"), 500);
        }
      }
      left = right = null;
    }
    return {
      el: h("div", {},
        h("h2", { class: "ex-title" }, T("tapPairs")),
        h("div", { class: "match-grid" }, h("div", { class: "match-col" }, leftBtns), h("div", { class: "match-col" }, rightBtns))),
      selfChecking: true
    };
  },

  fill(ex, ctx) {
    const { lang, native } = ctx, s = ex.sentence[lang];
    const correct = blankWord(s);
    const [before, after] = s.split(/\{[^}]+\}/);
    const blank = h("span", { class: "blank" }, " ");
    const list = choiceList(ex.options, ctx, (o) => textIn(lang, o, ""), "chip");
    ctx.onSelect = (o) => { blank.textContent = o; blank.classList.add("filled"); };
    return {
      el: h("div", {},
        h("h2", { class: "ex-title" }, T("completeSentence")),
        h("p", { class: "fill-sentence", ...langAttrs(lang) }, before, blank, after),
        h("p", { class: "translation", ...langAttrs(native) }, plainSentence(ex.sentence[native])),
        h("div", { class: "chip-row" }, list.buttons)),
      onKey: list.onKey,
      check() {
        list.mark(correct);
        return { ok: list.selected === correct, correct: plainSentence(s), speakText: s };
      }
    };
  },

  build(ex, ctx) {
    const { lang, native } = ctx;
    const outLang = ex.toTarget ? lang : native;
    const inLang = ex.toTarget ? native : lang;
    const fromText = plainSentence(ex.sentence[inLang]);
    const answerZone = h("div", { class: "build-answer", ...langAttrs(outLang) });
    const bank = h("div", { class: "build-bank", ...langAttrs(outLang) });
    const chosen = [];
    const tiles = ex.tiles.map((word) => {
      const tile = h("button", { class: "tile", type: "button", lang: outLang }, word);
      tile.addEventListener("click", () => {
        if (tile.parentElement === bank) {
          const ghost = h("span", { class: "tile ghost" }, word);
          bank.replaceChild(ghost, tile);
          tile._ghost = ghost;
          answerZone.append(tile);
          chosen.push(word);
          if (outLang === lang) speak(word, lang);
        } else if (tile.parentElement === answerZone) {
          chosen.splice([...answerZone.children].indexOf(tile), 1);
          bank.replaceChild(tile, tile._ghost);
        }
        ctx.ready(chosen.length > 0);
      });
      return tile;
    });
    bank.append(...tiles);
    return {
      el: h("div", {},
        h("h2", { class: "ex-title" }, T("translateSentence")),
        h("div", { class: "speech-row" },
          h("div", { class: "avatar" }, ex.toTarget ? "🧑" : "👩‍🦰"),
          h("div", { class: "bubble" }, ex.toTarget ? null : speakBtn(fromText, lang), textIn(inLang, fromText, ""))),
        answerZone, bank),
      check() {
        tiles.forEach((t) => (t.disabled = true));
        const expected = tokens(ex.sentence[outLang]).join(" ");
        const g = grade(chosen.join(" "), expected, outLang);
        return { ok: g === "exact" || g === "accent", correct: plainSentence(ex.sentence[outLang]), correctLang: outLang, speakText: ex.sentence[lang] };
      }
    };
  },

  dialog(ex, ctx) {
    const { lang, native } = ctx, { dialog } = ex;
    const translation = h("p", { class: "translation", hidden: true, ...langAttrs(native) }, dialog.line[native]);
    const list = choiceList(ex.options, ctx, (o) => textIn(lang, o[lang]));
    const replyRow = h("div", { class: "speech-row me", hidden: true });
    setTimeout(() => speak(dialog.line[lang], lang), 300);
    return {
      el: h("div", {},
        h("h2", { class: "ex-title" }, T("bestReply")),
        h("div", { class: "chat" },
          h("div", { class: "speech-row" },
            h("div", { class: "avatar" }, "👩‍🦰"),
            h("div", { class: "bubble" }, speakBtn(dialog.line[lang], lang), textIn(lang, dialog.line[lang], ""))),
          h("button", { class: "link-btn", type: "button", onclick: (e) => { translation.hidden = !translation.hidden; e.currentTarget.textContent = T(translation.hidden ? "showTr" : "hideTr"); } }, T("showTr")),
          translation,
          replyRow),
        h("div", { class: "choice-list" }, list.buttons)),
      onKey: list.onKey,
      check() {
        list.mark(dialog.reply);
        replyRow.hidden = false;
        replyRow.replaceChildren(h("div", { class: "bubble mine", ...langAttrs(lang) }, dialog.reply[lang]), h("div", { class: "avatar" }, "🙂"));
        return { ok: list.selected === dialog.reply, correct: dialog.reply[lang], speakText: dialog.reply[lang] };
      }
    };
  }
};

export function renderExercise(ex, ctx) {
  return renderers[ex.type](ex, ctx);
}
