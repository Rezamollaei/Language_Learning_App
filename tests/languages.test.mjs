import { test } from "node:test";
import assert from "node:assert/strict";
import { LANGUAGE_LIST, LANGUAGE_CODES, LANGUAGES, textDir } from "../docs/js/languages.js";
import { TEXT_ORDER } from "../docs/js/units/helpers.js";
import { ARTICLES, UNITS } from "../docs/js/content.js";
import { PATENTE_STRINGS } from "../docs/js/patente/strings.js";
import { ONBOARDING_STRINGS } from "../docs/js/onboarding-strings.js";

test("languages: the agreed order and fields", () => {
  assert.deepEqual(LANGUAGE_CODES, ["en", "it", "fa", "de", "fr", "tr", "ru", "es"]);
  assert.deepEqual(LANGUAGE_LIST.map((l) => l.native), ["English", "Italiano", "فارسی", "Deutsch", "Français", "Türkçe", "Русский", "Español"]);
  assert.deepEqual(LANGUAGE_LIST.map((l) => l.name), ["English", "Italian", "Persian", "German", "French", "Turkish", "Russian", "Spanish"]);
  for (const l of LANGUAGE_LIST) {
    assert.match(l.flag, /^<(rect|path|circle)/, l.code + " flag");
    assert.match(l.speech, new RegExp("^" + l.code + "-"), l.code + " voice");
    assert.equal(LANGUAGES[l.code], l);
  }
});

test("languages: only Persian is right-to-left", () => {
  assert.deepEqual(LANGUAGE_LIST.filter((l) => l.dir === "rtl").map((l) => l.code), ["fa"]);
  assert.equal(textDir("fa"), "rtl");
  assert.equal(textDir("en"), "ltr");
  assert.equal(textDir("xx"), "ltr");
});

const same = (codes) => assert.deepEqual([...codes].sort(), [...LANGUAGE_CODES].sort());

test("languages: every language has course texts, articles and interface texts", () => {
  same(TEXT_ORDER);
  same(Object.keys(ARTICLES));
  same(Object.keys(PATENTE_STRINGS));
  same(Object.keys(ONBOARDING_STRINGS));
  for (const code of LANGUAGE_CODES) {
    assert.ok(UNITS[0].title[code], "unit title in " + code);
    assert.deepEqual(Object.keys(ONBOARDING_STRINGS[code]).sort(), Object.keys(ONBOARDING_STRINGS.en).sort(), "set-up texts in " + code);
  }
});
