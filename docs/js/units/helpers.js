// Compact helpers for writing course units.
// Every text is one string with the 8 translations separated by "|", always in this order:
//   english | spanish | italian | french | german | turkish | persian | russian
// In sentences, {curly braces} mark the word that is blanked out in "complete the sentence".

const ORDER = ["en", "es", "it", "fr", "de", "tr", "fa", "ru"];

export function L(text) {
  const parts = text.split("|").map((p) => p.trim());
  if (parts.length !== ORDER.length) throw new Error(`Expected ${ORDER.length} translations, got ${parts.length}: ${text}`);
  return Object.fromEntries(ORDER.map((code, i) => [code, parts[i]]));
}

// A word: key (unique id), an emoji picture (or "" for none) and the 8 translations.
export const W = (key, img, text) => ({ key, ...(img ? { img } : {}), ...L(text) });

// A conversation: a line and the right reply. Wrong replies are taken from other units of the same level.
export const D = (line, reply) => ({ line: L(line), reply: L(reply) });

export const U = ({ title, desc, sentences, dialogs, ...rest }) => ({
  ...rest,
  title: L(title),
  desc: L(desc),
  sentences: sentences.map(L),
  dialogs
});
