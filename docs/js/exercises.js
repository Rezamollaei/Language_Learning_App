// Building lessons (lists of exercises) and drawing each exercise type.

import { UNITS, ARTICLES } from "./content.js";

function withoutArticle(text, lang) {
  const lower = text.toLowerCase();
  for (const art of ARTICLES[lang] || []) {
    if (art.endsWith("'") && lower.startsWith(art)) return text.slice(art.length);
    if (lower.startsWith(art + " ")) return text.slice(art.length + 1);
  }
  return text;
}
import { h, shuffle, pick, tokens, plainSentence, blankWord, grade, normalize, speak, canSpeak } from "./util.js";

const allWords = () => UNITS.flatMap((u) => u.words);
const allSentences = () => UNITS.flatMap((u) => u.sentences);

// Distractor words: same unit first, then the rest of the course.
function distractors(word, count, { needImg = false, lang } = {}) {
  const unit = UNITS.find((u) => u.words.includes(word));
  const seen = new Set([normalize(word[lang] || word.en, lang)]);
  const out = [];
  for (const w of [...shuffle(unit ? unit.words : []), ...shuffle(allWords())]) {
    if (out.length >= count) break;
    if (needImg && !w.img) continue;
    const k = normalize(w[lang] || w.en, lang);
    if (seen.has(k) || (needImg && out.some((o) => o.img === w.img)) || (needImg && w.img === word.img)) continue;
    seen.add(k);
    out.push(w);
  }
  return out;
}

// ---------- Exercise makers ----------
const mk = {
  picture: (word, lang) => word.img
    ? { type: "picture", word, options: shuffle([word, ...distractors(word, 3, { needImg: true, lang })]) }
    : mk.choose(word, lang),
  choose: (word, lang) => ({ type: "choose", word, options: shuffle([word, ...distractors(word, 3, { lang })]) }),
  listen: (word, lang) => canSpeak()
    ? { type: "listen", word, options: shuffle([word, ...distractors(word, 3, { lang })]) }
    : mk.choose(word, lang),
  type: (word) => ({ type: "type", word }),
  match: (words) => ({ type: "match", words: words.slice(0, 4) }),
  fill: (sentence, lang) => {
    const correct = blankWord(sentence[lang]);
    // Distractors: other blank words and vocabulary (without article), same unit first.
    const unit = UNITS.find((u) => u.sentences.includes(sentence));
    const candidates = (u) => [...u.sentences.map((s) => blankWord(s[lang])), ...u.words.map((w) => withoutArticle(w[lang], lang))];
    const seen = new Set([correct.toLowerCase()]);
    const others = [];
    for (const w of [...shuffle(candidates(unit)), ...shuffle(UNITS.flatMap(candidates))]) {
      if (others.length >= 3) break;
      if (!w || seen.has(w.toLowerCase())) continue;
      seen.add(w.toLowerCase());
      others.push(w);
    }
    return { type: "fill", sentence, options: shuffle([correct, ...others]) };
  },
  build: (sentence, lang, toTarget = true) => {
    const outLang = toTarget ? lang : "en";
    const answer = tokens(sentence[outLang]);
    const extra = shuffle(tokens(allSentences().filter((s) => s !== sentence).map((s) => s[outLang]).join(" ")))
      .filter((w, i, arr) => !answer.some((a) => a.toLowerCase() === w.toLowerCase()) && arr.findIndex((x) => x.toLowerCase() === w.toLowerCase()) === i)
      .slice(0, Math.min(4, Math.max(2, 7 - answer.length)));
    return { type: "build", sentence, toTarget, tiles: shuffle([...answer, ...extra]) };
  },
  dialog: (dialog) => ({ type: "dialog", dialog, options: shuffle([dialog.reply, ...dialog.wrong]) })
};

export function buildLesson(unitIndex, lessonIndex, lang) {
  const u = UNITS[unitIndex];
  const [a, b] = [u.words.slice(0, 4), u.words.slice(4, 8)];
  const s = u.sentences;
  const d = u.dialogs;
  if (lessonIndex === 0) {
    return [mk.picture(a[0], lang), mk.choose(a[1], lang), mk.listen(a[2], lang), mk.picture(a[3], lang),
      mk.match(a), mk.type(a[0]), mk.choose(a[2], lang), mk.type(a[1]), mk.fill(s[0], lang)];
  }
  if (lessonIndex === 1) {
    return [mk.picture(b[0], lang), mk.choose(b[1], lang), mk.listen(b[2], lang), mk.match(b),
      mk.fill(s[1], lang), mk.build(s[2], lang, true), mk.type(b[3]), mk.build(s[1], lang, false), mk.fill(s[3], lang)];
  }
  return [mk.dialog(d[0]), mk.build(s[3], lang, true), mk.fill(s[2], lang), mk.dialog(d[1]),
    mk.type(pick(u.words)), mk.match(shuffle(u.words)), mk.build(s[0], lang, false), mk.listen(pick(u.words), lang), mk.build(pick(s), lang, true)];
}

// Practice: words the learner got wrong before, topped up with words from finished units.
export function buildPractice(course, lang) {
  const finishedUnits = UNITS.filter((u, i) => i < (course.startUnit || 0) || course.completed?.[`${u.id}-0`]);
  const pool = (finishedUnits.length ? finishedUnits : [UNITS[0]]).flatMap((u) => u.words);
  const weak = Object.entries(course.mistakes || {}).sort((x, y) => y[1] - x[1]).map(([k]) => allWords().find((w) => w.key === k)).filter(Boolean);
  const words = [...weak, ...shuffle(pool)].filter((w, i, arr) => arr.indexOf(w) === i).slice(0, 8);
  const makers = [mk.choose, mk.type, mk.listen, mk.picture];
  const list = words.map((w, i) => makers[i % makers.length](w, lang));
  if (words.length >= 4) list.splice(4, 0, mk.match(words.slice(0, 4)));
  return list;
}

// Placement test: three blocks that get harder (units 1–2, 3–4, 5–6).
export function buildPlacement(lang) {
  const tiers = [[0, 1], [2, 3], [4, 5]];
  return tiers.flatMap(([x, y], tier) => {
    const ux = UNITS[x], uy = UNITS[y];
    return [mk.choose(pick(ux.words), lang), mk.fill(pick(uy.sentences), lang), mk.dialog(pick([...ux.dialogs, ...uy.dialogs]))]
      .map((ex) => ({ ...ex, tier }));
  });
}

// ---------- Rendering ----------
// Each renderer returns { el, check(), onKey? }. ctx.ready(bool) turns the Check button on/off;
// ctx.done(result) is for exercises that finish themselves (matching pairs).

const speakBtn = (text, lang, big = false) => h("button", {
  class: big ? "speak-big" : "speak-btn", type: "button", "aria-label": "Listen", title: "Listen",
  onclick: (e) => { e.stopPropagation(); speak(text, lang); }
}, big ? "🔊" : "🔊");

function choiceList(options, labelOf, ctx, { cls = "choice", contentOf } = {}) {
  let selected = null;
  const buttons = options.map((opt, i) => h("button", {
    class: cls, type: "button",
    onclick: () => select(i)
  }, h("span", { class: "key" }, i + 1), contentOf ? contentOf(opt) : h("span", { class: "label" }, labelOf(opt))));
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

function accentKeys(input, lang) {
  const letters = { es: "áéíóúñü¿¡", it: "àèéìòù", fr: "àâçéèêëîïôûùœ", de: "äöüß" }[lang] || "";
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

const renderers = {
  picture(ex, ctx) {
    const { word } = ex, lang = ctx.lang;
    const list = choiceList(ex.options, null, ctx, {
      cls: "choice picture",
      contentOf: (w) => h("span", { class: "pic", "aria-label": w.en }, w.img)
    });
    if (ctx.autoSpeak) setTimeout(() => speak(word[lang], lang), 300);
    return {
      el: h("div", {},
        h("h2", { class: "ex-title" }, "Select the correct picture"),
        h("div", { class: "prompt-row" }, speakBtn(word[lang], lang), h("span", { class: "prompt-word", lang }, word[lang])),
        h("div", { class: "picture-grid" }, list.buttons)),
      onKey: list.onKey,
      check() {
        list.mark(word);
        return { ok: list.selected === word, correct: `${word[lang]} = ${word.en}`, wordKey: word.key };
      }
    };
  },

  choose(ex, ctx) {
    const { word } = ex, lang = ctx.lang;
    const list = choiceList(ex.options, (w) => w[lang], ctx, { contentOf: (w) => h("span", { class: "label", lang }, w[lang]) });
    ctx.onSelect = (w) => ctx.autoSpeak && speak(w[lang], lang);
    return {
      el: h("div", {},
        h("h2", { class: "ex-title" }, `How do you say “${word.en}”?`),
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
    const { word } = ex, lang = ctx.lang;
    const list = choiceList(ex.options, null, ctx, { contentOf: (w) => h("span", { class: "label", lang }, w[lang]) });
    setTimeout(() => speak(word[lang], lang), 300);
    return {
      el: h("div", {},
        h("h2", { class: "ex-title" }, "What do you hear?"),
        h("div", { class: "listen-row" },
          h("button", { class: "speak-big", type: "button", onclick: () => speak(word[lang], lang), "aria-label": "Play again" }, "🔊"),
          h("button", { class: "speak-slow", type: "button", onclick: () => speak(word[lang], lang, true), "aria-label": "Play slowly" }, "🐢")),
        h("div", { class: "choice-list" }, list.buttons)),
      onKey: list.onKey,
      check() {
        list.mark(word);
        return { ok: list.selected === word, correct: `${word[lang]} (${word.en})`, wordKey: word.key };
      }
    };
  },

  type(ex, ctx) {
    const { word } = ex, lang = ctx.lang;
    const input = h("input", {
      class: "text-answer", type: "text", lang, autocomplete: "off", autocapitalize: "off", spellcheck: "false",
      placeholder: `Type in ${ctx.langName}`, "aria-label": "Your answer",
      oninput: () => ctx.ready(input.value.trim().length > 0)
    });
    setTimeout(() => input.focus(), 50);
    return {
      el: h("div", {},
        h("h2", { class: "ex-title" }, "Write this in " + ctx.langName),
        h("div", { class: "prompt-card" }, word.img ? h("span", { class: "big-emoji small" }, word.img) : null, h("span", { class: "prompt-word" }, word.en)),
        input, accentKeys(input, lang)),
      check() {
        input.disabled = true;
        const g = grade(input.value, word[lang], lang);
        const note = g === "accent" ? `Mind the accents: ${word[lang]}` : g === "typo" ? `Watch the spelling: ${word[lang]}` : null;
        return { ok: g !== "wrong", correct: word[lang], note, wordKey: word.key, speakText: word[lang] };
      }
    };
  },

  match(ex, ctx) {
    const lang = ctx.lang;
    let left = null, right = null, matched = 0, mistakes = 0;
    const mkBtn = (w, side) => h("button", {
      class: "match-btn", type: "button", lang: side === "l" ? lang : "en",
      onclick: (e) => tap(e.currentTarget, w, side)
    }, side === "l" ? w[lang] : w.en);
    const leftBtns = shuffle(ex.words).map((w) => mkBtn(w, "l"));
    const rightBtns = shuffle(ex.words).map((w) => mkBtn(w, "r"));
    function tap(btn, w, side) {
      if (btn.disabled) return;
      if (side === "l") { speak(w[lang], lang); leftBtns.forEach((b) => b.classList.remove("selected")); left = { btn, w }; }
      else { rightBtns.forEach((b) => b.classList.remove("selected")); right = { btn, w }; }
      btn.classList.add("selected");
      if (left && right) {
        if (left.w === right.w) {
          for (const b of [left.btn, right.btn]) { b.classList.remove("selected"); b.classList.add("right"); b.disabled = true; }
          matched++;
          if (matched === ex.words.length) ctx.done({ ok: true, perfect: mistakes === 0 });
        } else {
          mistakes++;
          for (const b of [left.btn, right.btn]) {
            b.classList.remove("selected"); b.classList.add("wrong");
            setTimeout(() => b.classList.remove("wrong"), 500);
          }
        }
        left = right = null;
      }
    }
    return {
      el: h("div", {},
        h("h2", { class: "ex-title" }, "Tap the matching pairs"),
        h("div", { class: "match-grid" }, h("div", { class: "match-col" }, leftBtns), h("div", { class: "match-col" }, rightBtns))),
      selfChecking: true
    };
  },

  fill(ex, ctx) {
    const lang = ctx.lang, s = ex.sentence[lang];
    const correct = blankWord(s);
    const [before, after] = s.split(/\{[^}]+\}/);
    const blank = h("span", { class: "blank" }, " ");
    const list = choiceList(ex.options, (o) => o, ctx, { cls: "chip", contentOf: (o) => h("span", { lang }, o) });
    ctx.onSelect = (o) => { blank.textContent = o; blank.classList.add("filled"); };
    return {
      el: h("div", {},
        h("h2", { class: "ex-title" }, "Complete the sentence"),
        h("p", { class: "fill-sentence", lang }, before, blank, after),
        h("p", { class: "translation" }, "“" + ex.sentence.en + "”"),
        h("div", { class: "chip-row" }, list.buttons)),
      onKey: list.onKey,
      check() {
        list.mark(list.buttons.length ? ex.options.find((o) => o === correct) : null);
        return { ok: list.selected === correct, correct: plainSentence(s), speakText: s };
      }
    };
  },

  build(ex, ctx) {
    const lang = ctx.lang, outLang = ex.toTarget ? lang : "en";
    const fromText = plainSentence(ex.sentence[ex.toTarget ? "en" : lang]);
    const answerZone = h("div", { class: "build-answer" });
    const bank = h("div", { class: "build-bank" });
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
          if (outLang !== "en") speak(word, lang);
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
        h("h2", { class: "ex-title" }, "Translate this sentence"),
        h("div", { class: "speech-row" },
          h("div", { class: "avatar" }, ex.toTarget ? "🧑" : "👩‍🦰"),
          h("div", { class: "bubble" }, ex.toTarget ? null : speakBtn(fromText, lang), h("span", { lang: ex.toTarget ? "en" : lang }, fromText))),
        answerZone, bank),
      check() {
        tiles.forEach((t) => (t.disabled = true));
        const expected = tokens(ex.sentence[outLang]).join(" ");
        const g = grade(chosen.join(" "), expected, outLang);
        return {
          ok: g === "exact" || g === "accent",
          correct: plainSentence(ex.sentence[outLang]),
          speakText: ex.sentence[lang]
        };
      }
    };
  },

  dialog(ex, ctx) {
    const lang = ctx.lang, { dialog } = ex;
    const translation = h("p", { class: "translation", hidden: true }, "“" + dialog.line.en + "”");
    const list = choiceList(ex.options, null, ctx, { contentOf: (o) => h("span", { class: "label", lang }, o[lang]) });
    const replyRow = h("div", { class: "speech-row me", hidden: true });
    setTimeout(() => speak(dialog.line[lang], lang), 300);
    return {
      el: h("div", {},
        h("h2", { class: "ex-title" }, "Choose the best reply"),
        h("div", { class: "chat" },
          h("div", { class: "speech-row" },
            h("div", { class: "avatar" }, "👩‍🦰"),
            h("div", { class: "bubble" }, speakBtn(dialog.line[lang], lang), h("span", { lang }, dialog.line[lang]))),
          h("button", { class: "link-btn", type: "button", onclick: (e) => { translation.hidden = !translation.hidden; e.currentTarget.textContent = translation.hidden ? "Show translation" : "Hide translation"; } }, "Show translation"),
          translation,
          replyRow),
        h("div", { class: "choice-list" }, list.buttons)),
      onKey: list.onKey,
      check() {
        list.mark(dialog.reply);
        replyRow.hidden = false;
        replyRow.replaceChildren(h("div", { class: "bubble mine", lang }, dialog.reply[lang]), h("div", { class: "avatar" }, "🙂"));
        return { ok: list.selected === dialog.reply, correct: `${dialog.reply[lang]} (${dialog.reply.en})`, speakText: dialog.reply[lang] };
      }
    };
  }
};

export function renderExercise(ex, ctx) {
  return renderers[ex.type](ex, ctx);
}
