// The languages of the app, in the order they are shown everywhere.
// This is the only list: every language picker (mother tongue, language to learn, interface language,
// Patente translation language, profile settings) reads it, filtering it when it needs fewer languages.
//
// For each language:
//   code            ISO 639-1 code
//   name / native   English name, and the name in the language itself
//   dir             text direction ("rtl" flips the layout)
//   speech          voice used for listening exercises
//   lowercaseNames  in running text this interface language writes language names in lower case ("l'inglese")
//   commonVoice     most computers have a voice for it (used before the browser's voice list has loaded)
//   flag            SVG drawing in a 60×30 box (Windows has no flag emoji)
//
// Adding a language here also needs its texts: one more part in every course text (js/content.js, js/units/)
// and its interface texts (js/i18n.js, js/patente/strings.js, js/onboarding-strings.js).

export const LANGUAGE_LIST = Object.freeze([
  {
    code: "en", name: "English", native: "English", dir: "ltr", speech: "en-GB",
    lowercaseNames: false, commonVoice: true,
    flag: '<rect width="60" height="30" fill="#012169"/><path d="M0,0 60,30 M60,0 0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 60,30 M60,0 0,30" stroke="#C8102E" stroke-width="2"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/>'
  },
  {
    code: "it", name: "Italian", native: "Italiano", dir: "ltr", speech: "it-IT",
    lowercaseNames: true, commonVoice: true,
    flag: '<rect width="20" height="30" fill="#009246"/><rect x="20" width="20" height="30" fill="#fff"/><rect x="40" width="20" height="30" fill="#CE2B37"/>'
  },
  {
    code: "fa", name: "Persian", native: "فارسی", dir: "rtl", speech: "fa-IR",
    lowercaseNames: false, commonVoice: false,
    flag: '<rect width="60" height="10" fill="#239F40"/><rect y="10" width="60" height="10" fill="#fff"/><rect y="20" width="60" height="10" fill="#DA0000"/>'
  },
  {
    code: "de", name: "German", native: "Deutsch", dir: "ltr", speech: "de-DE",
    lowercaseNames: false, commonVoice: true,
    flag: '<rect width="60" height="10" fill="#000"/><rect y="10" width="60" height="10" fill="#DD0000"/><rect y="20" width="60" height="10" fill="#FFCE00"/>'
  },
  {
    code: "fr", name: "French", native: "Français", dir: "ltr", speech: "fr-FR",
    lowercaseNames: true, commonVoice: true,
    flag: '<rect width="20" height="30" fill="#0055A4"/><rect x="20" width="20" height="30" fill="#fff"/><rect x="40" width="20" height="30" fill="#EF4135"/>'
  },
  {
    code: "tr", name: "Turkish", native: "Türkçe", dir: "ltr", speech: "tr-TR",
    lowercaseNames: false, commonVoice: false,
    flag: '<rect width="60" height="30" fill="#E30A17"/><circle cx="22" cy="15" r="7.5" fill="#fff"/><circle cx="24" cy="15" r="6" fill="#E30A17"/><polygon fill="#fff" points="30.5,15 34.6,13.7 34.6,9.4 37.1,12.9 41.2,11.6 38.7,15 41.2,18.4 37.1,17.1 34.6,20.6 34.6,16.3"/>'
  },
  {
    code: "ru", name: "Russian", native: "Русский", dir: "ltr", speech: "ru-RU",
    lowercaseNames: true, commonVoice: false,
    flag: '<rect width="60" height="10" fill="#fff"/><rect y="10" width="60" height="10" fill="#0039A6"/><rect y="20" width="60" height="10" fill="#D52B1E"/>'
  },
  {
    code: "es", name: "Spanish", native: "Español", dir: "ltr", speech: "es-ES",
    lowercaseNames: true, commonVoice: true,
    flag: '<rect width="60" height="30" fill="#AA151B"/><rect y="7.5" width="60" height="15" fill="#F1BF00"/>'
  }
]);

export const LANGUAGE_CODES = LANGUAGE_LIST.map((l) => l.code);
export const LANGUAGES = Object.fromEntries(LANGUAGE_LIST.map((l) => [l.code, l]));
export const isLanguage = (code) => Boolean(LANGUAGES[code]);
export const textDir = (code) => LANGUAGES[code]?.dir || "ltr";
