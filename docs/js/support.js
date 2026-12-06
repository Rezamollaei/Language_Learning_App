// The Support page (a tab under Profile in both courses) and the support address used elsewhere.

import { h } from "./util.js";
import { T, addStrings } from "./i18n.js";

export const SUPPORT_EMAIL = "support@lingora.club";

addStrings({
  en: {
    nav_support: "Support", sup_title: "Support", sup_sub: "Questions, a problem with your account, or an idea for Lingora? Write to us and we'll answer by email.",
    sup_write: "Write to us", sup_copy: "Copy address", sup_copied: "Copied!", sup_tips: "To help us answer faster, please include:",
    sup_tip1: "The email address of your Lingora account", sup_tip2: "Which course and lesson it's about", sup_tip3: "A screenshot, if something looks wrong",
    sup_subject: "Lingora support", sup_help: "Need help? {email}"
  },
  it: {
    nav_support: "Assistenza", sup_title: "Assistenza", sup_sub: "Domande, un problema con il tuo account o un'idea per Lingora? Scrivici e ti risponderemo via email.",
    sup_write: "Scrivici", sup_copy: "Copia indirizzo", sup_copied: "Copiato!", sup_tips: "Per aiutarci a risponderti prima, indica:",
    sup_tip1: "L'indirizzo email del tuo account Lingora", sup_tip2: "Il corso e la lezione di cui si tratta", sup_tip3: "Uno screenshot, se qualcosa non funziona",
    sup_subject: "Assistenza Lingora", sup_help: "Serve aiuto? {email}"
  },
  fa: {
    nav_support: "پشتیبانی", sup_title: "پشتیبانی", sup_sub: "سؤالی داری، مشکلی در حسابت هست یا ایده‌ای برای لینگورا داری؟ برای ما بنویس تا از طریق ایمیل پاسخ بدهیم.",
    sup_write: "برای ما بنویس", sup_copy: "کپی آدرس", sup_copied: "کپی شد!", sup_tips: "برای اینکه سریع‌تر پاسخ بدهیم، لطفاً این‌ها را بنویس:",
    sup_tip1: "آدرس ایمیل حساب لینگورای تو", sup_tip2: "دوره و درسی که موضوع درباره‌ی آن است", sup_tip3: "اگر چیزی درست نیست، یک اسکرین‌شات",
    sup_subject: "پشتیبانی لینگورا", sup_help: "کمک لازم داری؟ {email}"
  },
  de: {
    nav_support: "Hilfe", sup_title: "Hilfe & Kontakt", sup_sub: "Fragen, ein Problem mit deinem Konto oder eine Idee für Lingora? Schreib uns, wir antworten per E-Mail.",
    sup_write: "Schreib uns", sup_copy: "Adresse kopieren", sup_copied: "Kopiert!", sup_tips: "Damit wir schneller antworten können, gib bitte an:",
    sup_tip1: "Die E-Mail-Adresse deines Lingora-Kontos", sup_tip2: "Um welchen Kurs und welche Lektion es geht", sup_tip3: "Einen Screenshot, wenn etwas nicht stimmt",
    sup_subject: "Lingora-Hilfe", sup_help: "Brauchst du Hilfe? {email}"
  },
  fr: {
    nav_support: "Assistance", sup_title: "Assistance", sup_sub: "Une question, un problème de compte ou une idée pour Lingora ? Écris-nous, nous te répondrons par email.",
    sup_write: "Nous écrire", sup_copy: "Copier l'adresse", sup_copied: "Copié !", sup_tips: "Pour que nous répondions plus vite, indique :",
    sup_tip1: "L'adresse email de ton compte Lingora", sup_tip2: "Le cours et la leçon concernés", sup_tip3: "Une capture d'écran, si quelque chose ne va pas",
    sup_subject: "Assistance Lingora", sup_help: "Besoin d'aide ? {email}"
  },
  tr: {
    nav_support: "Destek", sup_title: "Destek", sup_sub: "Bir sorun, hesabınla ilgili bir problem ya da Lingora için bir fikrin mi var? Bize yaz, e-postayla yanıt verelim.",
    sup_write: "Bize yaz", sup_copy: "Adresi kopyala", sup_copied: "Kopyalandı!", sup_tips: "Daha hızlı yanıt verebilmemiz için lütfen şunları yaz:",
    sup_tip1: "Lingora hesabının e-posta adresi", sup_tip2: "Hangi kurs ve ders olduğu", sup_tip3: "Bir şey yanlış görünüyorsa ekran görüntüsü",
    sup_subject: "Lingora destek", sup_help: "Yardım mı lazım? {email}"
  },
  ru: {
    nav_support: "Поддержка", sup_title: "Поддержка", sup_sub: "Есть вопрос, проблема с аккаунтом или идея для Lingora? Напишите нам, и мы ответим по почте.",
    sup_write: "Написать нам", sup_copy: "Скопировать адрес", sup_copied: "Скопировано!", sup_tips: "Чтобы мы ответили быстрее, укажите:",
    sup_tip1: "Адрес почты вашего аккаунта Lingora", sup_tip2: "О каком курсе и уроке идёт речь", sup_tip3: "Скриншот, если что-то выглядит неправильно",
    sup_subject: "Поддержка Lingora", sup_help: "Нужна помощь? {email}"
  },
  es: {
    nav_support: "Ayuda", sup_title: "Ayuda y contacto", sup_sub: "¿Tienes una pregunta, un problema con tu cuenta o una idea para Lingora? Escríbenos y te responderemos por email.",
    sup_write: "Escríbenos", sup_copy: "Copiar dirección", sup_copied: "¡Copiado!", sup_tips: "Para responderte antes, indica:",
    sup_tip1: "El email de tu cuenta de Lingora", sup_tip2: "El curso y la lección de que se trata", sup_tip3: "Una captura de pantalla, si algo no se ve bien",
    sup_subject: "Ayuda de Lingora", sup_help: "¿Necesitas ayuda? {email}"
  }
});

const mailto = () => `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(T("sup_subject"))}`;

// A small "Need help? support@…" line for the log-in and sign-up pages.
export function supportLine() {
  const [before, after] = T("sup_help").split("{email}");
  return h("p", { class: "support-line muted small" }, before, h("a", { href: mailto(), dir: "ltr" }, SUPPORT_EMAIL), after);
}

export function supportView() {
  const copyBtn = h("button", { class: "btn secondary", type: "button" }, T("sup_copy"));
  copyBtn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(SUPPORT_EMAIL); } catch { return; }
    copyBtn.textContent = T("sup_copied");
    setTimeout(() => (copyBtn.textContent = T("sup_copy")), 2000);
  });
  return h("div", { class: "panel-page" },
    h("div", { class: "card-list support-card" },
      h("div", { class: "support-icon", "aria-hidden": "true" }, "💬"),
      h("h1", {}, T("sup_title")),
      h("p", { class: "muted" }, T("sup_sub")),
      h("a", { class: "support-email", href: mailto(), dir: "ltr" }, SUPPORT_EMAIL),
      h("div", { class: "support-actions" },
        h("a", { class: "btn primary", href: mailto() }, "✉️ " + T("sup_write")),
        copyBtn)),
    h("div", { class: "card-list" },
      h("h2", {}, T("sup_tips")),
      h("ul", { class: "support-tips" }, h("li", {}, T("sup_tip1")), h("li", {}, T("sup_tip2")), h("li", {}, T("sup_tip3")))));
}
