// The Support page (a tab under Profile in both courses): a message form with attachments, sent by
// api/support.js to the support mailbox. Also the support address and the "Need help?" line.

import { h } from "./util.js";
import { T, addStrings, uiLang } from "./i18n.js";
import * as store from "./store.js";

export const SUPPORT_EMAIL = "support@lingora.club";

addStrings({
  en: {
    nav_support: "Support", sup_title: "Support",
    sup_sub: "Questions, a problem with your account, or an idea for Lingora? Send us a message and we'll answer by email.", sup_email: "Your email",
    sup_replyTo: "We'll reply to {email}", sup_subjectLbl: "Subject", sup_subjectPh: "What is it about?", sup_messageLbl: "Message",
    sup_messagePh: "Tell us what happened, or what you'd like…", sup_attach: "Attach files",
    sup_attachHint: "Up to 3 files (pictures, PDF or text), 3 MB in total.", sup_remove: "Remove {name}", sup_send: "Send message",
    sup_sending: "Sending…", sup_sentTitle: "Message sent!", sup_sentSub: "Thanks for writing. We'll answer at {email}.",
    sup_another: "Send another message", sup_needSubject: "Please write a subject.", sup_needMessage: "Please write your message.",
    sup_tooMany: "You can attach up to 3 files.", sup_tooBig: "The files are too big together. The limit is 3 MB.",
    sup_badType: "This file type can't be attached. Use a picture, a PDF or a text file.",
    sup_failed: "Your message couldn't be sent. Please try again in a moment.",
    sup_slowDown: "You've sent several messages just now. Please wait a few minutes.", sup_direct: "You can also write to us directly at {email}",
    sup_tips: "To help us answer faster, please include:", sup_tip1: "What you did and what happened", sup_tip2: "Which course and lesson it's about",
    sup_tip3: "A screenshot, if something looks wrong", sup_help: "Need help? {email}"
  },
  it: {
    nav_support: "Assistenza", sup_title: "Assistenza",
    sup_sub: "Domande, un problema con il tuo account o un'idea per Lingora? Mandaci un messaggio e ti risponderemo via email.",
    sup_email: "La tua email", sup_replyTo: "Ti risponderemo a {email}", sup_subjectLbl: "Oggetto", sup_subjectPh: "Di cosa si tratta?",
    sup_messageLbl: "Messaggio", sup_messagePh: "Raccontaci cosa è successo o cosa vorresti…", sup_attach: "Allega file",
    sup_attachHint: "Fino a 3 file (immagini, PDF o testo), 3 MB in totale.", sup_remove: "Rimuovi {name}", sup_send: "Invia messaggio",
    sup_sending: "Invio in corso…", sup_sentTitle: "Messaggio inviato!", sup_sentSub: "Grazie per averci scritto. Ti risponderemo a {email}.",
    sup_another: "Invia un altro messaggio", sup_needSubject: "Scrivi un oggetto.", sup_needMessage: "Scrivi il tuo messaggio.",
    sup_tooMany: "Puoi allegare al massimo 3 file.", sup_tooBig: "I file insieme sono troppo grandi. Il limite è 3 MB.",
    sup_badType: "Questo tipo di file non si può allegare. Usa un'immagine, un PDF o un file di testo.",
    sup_failed: "Non è stato possibile inviare il messaggio. Riprova tra poco.",
    sup_slowDown: "Hai inviato diversi messaggi poco fa. Aspetta qualche minuto.", sup_direct: "Puoi anche scriverci direttamente a {email}",
    sup_tips: "Per aiutarci a risponderti prima, indica:", sup_tip1: "Cosa hai fatto e cosa è successo",
    sup_tip2: "Il corso e la lezione di cui si tratta", sup_tip3: "Uno screenshot, se qualcosa non funziona", sup_help: "Serve aiuto? {email}"
  },
  fa: {
    nav_support: "پشتیبانی", sup_title: "پشتیبانی",
    sup_sub: "سؤالی داری، مشکلی در حسابت هست یا ایده‌ای برای لینگورا داری؟ برای ما پیام بفرست تا از طریق ایمیل پاسخ بدهیم.", sup_email: "ایمیل تو",
    sup_replyTo: "پاسخ را به {email} می‌فرستیم", sup_subjectLbl: "موضوع", sup_subjectPh: "درباره‌ی چیست؟", sup_messageLbl: "پیام",
    sup_messagePh: "بنویس چه اتفاقی افتاد یا چه چیزی می‌خواهی…", sup_attach: "پیوست فایل",
    sup_attachHint: "حداکثر ۳ فایل (تصویر، PDF یا متن)، روی هم ۳ مگابایت.", sup_remove: "حذف {name}", sup_send: "ارسال پیام",
    sup_sending: "در حال ارسال…", sup_sentTitle: "پیام فرستاده شد!", sup_sentSub: "ممنون که نوشتی. پاسخ را به {email} می‌فرستیم.",
    sup_another: "ارسال پیام دیگر", sup_needSubject: "لطفاً موضوع را بنویس.", sup_needMessage: "لطفاً پیامت را بنویس.",
    sup_tooMany: "حداکثر ۳ فایل می‌توانی پیوست کنی.", sup_tooBig: "فایل‌ها روی هم خیلی بزرگ‌اند. حداکثر ۳ مگابایت.",
    sup_badType: "این نوع فایل را نمی‌شود پیوست کرد. تصویر، PDF یا فایل متنی بفرست.",
    sup_failed: "پیامت فرستاده نشد. چند لحظه‌ی دیگر دوباره امتحان کن.", sup_slowDown: "همین حالا چند پیام فرستادی. لطفاً چند دقیقه صبر کن.",
    sup_direct: "می‌توانی مستقیم هم به {email} ایمیل بزنی", sup_tips: "برای اینکه سریع‌تر پاسخ بدهیم، لطفاً این‌ها را بنویس:",
    sup_tip1: "چه کاری کردی و چه اتفاقی افتاد", sup_tip2: "دوره و درسی که موضوع درباره‌ی آن است", sup_tip3: "اگر چیزی درست نیست، یک اسکرین‌شات",
    sup_help: "کمک لازم داری؟ {email}"
  },
  de: {
    nav_support: "Hilfe", sup_title: "Hilfe & Kontakt",
    sup_sub: "Fragen, ein Problem mit deinem Konto oder eine Idee für Lingora? Schick uns eine Nachricht, wir antworten per E-Mail.",
    sup_email: "Deine E-Mail", sup_replyTo: "Wir antworten an {email}", sup_subjectLbl: "Betreff", sup_subjectPh: "Worum geht es?",
    sup_messageLbl: "Nachricht", sup_messagePh: "Erzähl uns, was passiert ist oder was du dir wünschst…", sup_attach: "Dateien anhängen",
    sup_attachHint: "Bis zu 3 Dateien (Bilder, PDF oder Text), zusammen 3 MB.", sup_remove: "{name} entfernen", sup_send: "Nachricht senden",
    sup_sending: "Wird gesendet…", sup_sentTitle: "Nachricht gesendet!", sup_sentSub: "Danke für deine Nachricht. Wir antworten an {email}.",
    sup_another: "Weitere Nachricht senden", sup_needSubject: "Bitte gib einen Betreff ein.", sup_needMessage: "Bitte schreib deine Nachricht.",
    sup_tooMany: "Du kannst bis zu 3 Dateien anhängen.", sup_tooBig: "Die Dateien sind zusammen zu groß. Die Grenze ist 3 MB.",
    sup_badType: "Dieser Dateityp kann nicht angehängt werden. Nimm ein Bild, ein PDF oder eine Textdatei.",
    sup_failed: "Deine Nachricht konnte nicht gesendet werden. Bitte versuch es gleich noch einmal.",
    sup_slowDown: "Du hast gerade mehrere Nachrichten gesendet. Bitte warte ein paar Minuten.",
    sup_direct: "Du kannst uns auch direkt an {email} schreiben", sup_tips: "Damit wir schneller antworten können, gib bitte an:",
    sup_tip1: "Was du gemacht hast und was passiert ist", sup_tip2: "Um welchen Kurs und welche Lektion es geht",
    sup_tip3: "Einen Screenshot, wenn etwas nicht stimmt", sup_help: "Brauchst du Hilfe? {email}"
  },
  fr: {
    nav_support: "Assistance", sup_title: "Assistance",
    sup_sub: "Une question, un problème de compte ou une idée pour Lingora ? Envoie-nous un message, nous te répondrons par email.",
    sup_email: "Ton email", sup_replyTo: "Nous répondrons à {email}", sup_subjectLbl: "Objet", sup_subjectPh: "De quoi s'agit-il ?",
    sup_messageLbl: "Message", sup_messagePh: "Raconte-nous ce qui s'est passé ou ce que tu souhaites…", sup_attach: "Joindre des fichiers",
    sup_attachHint: "Jusqu'à 3 fichiers (images, PDF ou texte), 3 Mo au total.", sup_remove: "Retirer {name}", sup_send: "Envoyer le message",
    sup_sending: "Envoi…", sup_sentTitle: "Message envoyé !", sup_sentSub: "Merci de nous avoir écrit. Nous répondrons à {email}.",
    sup_another: "Envoyer un autre message", sup_needSubject: "Écris un objet.", sup_needMessage: "Écris ton message.",
    sup_tooMany: "Tu peux joindre 3 fichiers au maximum.", sup_tooBig: "Les fichiers sont trop lourds ensemble. La limite est de 3 Mo.",
    sup_badType: "Ce type de fichier ne peut pas être joint. Utilise une image, un PDF ou un fichier texte.",
    sup_failed: "Ton message n'a pas pu être envoyé. Réessaie dans un instant.",
    sup_slowDown: "Tu viens d'envoyer plusieurs messages. Attends quelques minutes.", sup_direct: "Tu peux aussi nous écrire directement à {email}",
    sup_tips: "Pour que nous répondions plus vite, indique :", sup_tip1: "Ce que tu as fait et ce qui s'est passé",
    sup_tip2: "Le cours et la leçon concernés", sup_tip3: "Une capture d'écran, si quelque chose ne va pas", sup_help: "Besoin d'aide ? {email}"
  },
  tr: {
    nav_support: "Destek", sup_title: "Destek",
    sup_sub: "Bir sorun, hesabınla ilgili bir problem ya da Lingora için bir fikrin mi var? Bize mesaj gönder, e-postayla yanıt verelim.",
    sup_email: "E-postan", sup_replyTo: "{email} adresine yanıt vereceğiz", sup_subjectLbl: "Konu", sup_subjectPh: "Ne hakkında?",
    sup_messageLbl: "Mesaj", sup_messagePh: "Ne olduğunu ya da ne istediğini anlat…", sup_attach: "Dosya ekle",
    sup_attachHint: "En fazla 3 dosya (resim, PDF veya metin), toplam 3 MB.", sup_remove: "{name} dosyasını kaldır", sup_send: "Mesajı gönder",
    sup_sending: "Gönderiliyor…", sup_sentTitle: "Mesaj gönderildi!", sup_sentSub: "Yazdığın için teşekkürler. {email} adresine yanıt vereceğiz.",
    sup_another: "Başka bir mesaj gönder", sup_needSubject: "Lütfen bir konu yaz.", sup_needMessage: "Lütfen mesajını yaz.",
    sup_tooMany: "En fazla 3 dosya ekleyebilirsin.", sup_tooBig: "Dosyalar toplamda çok büyük. Sınır 3 MB.",
    sup_badType: "Bu dosya türü eklenemez. Resim, PDF veya metin dosyası kullan.", sup_failed: "Mesajın gönderilemedi. Lütfen biraz sonra tekrar dene.",
    sup_slowDown: "Az önce birkaç mesaj gönderdin. Lütfen birkaç dakika bekle.", sup_direct: "Bize doğrudan {email} adresinden de yazabilirsin",
    sup_tips: "Daha hızlı yanıt verebilmemiz için lütfen şunları yaz:", sup_tip1: "Ne yaptığını ve ne olduğunu", sup_tip2: "Hangi kurs ve ders olduğu",
    sup_tip3: "Bir şey yanlış görünüyorsa ekran görüntüsü", sup_help: "Yardım mı lazım? {email}"
  },
  ru: {
    nav_support: "Поддержка", sup_title: "Поддержка",
    sup_sub: "Есть вопрос, проблема с аккаунтом или идея для Lingora? Отправьте нам сообщение, и мы ответим по почте.", sup_email: "Ваша почта",
    sup_replyTo: "Мы ответим на {email}", sup_subjectLbl: "Тема", sup_subjectPh: "О чём речь?", sup_messageLbl: "Сообщение",
    sup_messagePh: "Расскажите, что случилось или чего бы вам хотелось…", sup_attach: "Прикрепить файлы",
    sup_attachHint: "До 3 файлов (картинки, PDF или текст), всего до 3 МБ.", sup_remove: "Убрать {name}", sup_send: "Отправить",
    sup_sending: "Отправляем…", sup_sentTitle: "Сообщение отправлено!", sup_sentSub: "Спасибо, что написали. Мы ответим на {email}.",
    sup_another: "Отправить ещё одно сообщение", sup_needSubject: "Укажите тему.", sup_needMessage: "Напишите сообщение.",
    sup_tooMany: "Можно прикрепить не больше 3 файлов.", sup_tooBig: "Файлы вместе слишком большие. Предел — 3 МБ.",
    sup_badType: "Такой файл прикрепить нельзя. Используйте картинку, PDF или текстовый файл.",
    sup_failed: "Не удалось отправить сообщение. Попробуйте ещё раз чуть позже.",
    sup_slowDown: "Вы только что отправили несколько сообщений. Подождите несколько минут.", sup_direct: "Можно также написать нам напрямую: {email}",
    sup_tips: "Чтобы мы ответили быстрее, укажите:", sup_tip1: "Что вы делали и что произошло", sup_tip2: "О каком курсе и уроке идёт речь",
    sup_tip3: "Скриншот, если что-то выглядит неправильно", sup_help: "Нужна помощь? {email}"
  },
  es: {
    nav_support: "Ayuda", sup_title: "Ayuda y contacto",
    sup_sub: "¿Tienes una pregunta, un problema con tu cuenta o una idea para Lingora? Envíanos un mensaje y te responderemos por email.",
    sup_email: "Tu email", sup_replyTo: "Te responderemos a {email}", sup_subjectLbl: "Asunto", sup_subjectPh: "¿De qué se trata?",
    sup_messageLbl: "Mensaje", sup_messagePh: "Cuéntanos qué pasó o qué te gustaría…", sup_attach: "Adjuntar archivos",
    sup_attachHint: "Hasta 3 archivos (imágenes, PDF o texto), 3 MB en total.", sup_remove: "Quitar {name}", sup_send: "Enviar mensaje",
    sup_sending: "Enviando…", sup_sentTitle: "¡Mensaje enviado!", sup_sentSub: "Gracias por escribirnos. Te responderemos a {email}.",
    sup_another: "Enviar otro mensaje", sup_needSubject: "Escribe un asunto.", sup_needMessage: "Escribe tu mensaje.",
    sup_tooMany: "Puedes adjuntar hasta 3 archivos.", sup_tooBig: "Los archivos juntos son demasiado grandes. El límite es 3 MB.",
    sup_badType: "Este tipo de archivo no se puede adjuntar. Usa una imagen, un PDF o un archivo de texto.",
    sup_failed: "No se pudo enviar tu mensaje. Inténtalo de nuevo en un momento.",
    sup_slowDown: "Acabas de enviar varios mensajes. Espera unos minutos.", sup_direct: "También puedes escribirnos directamente a {email}",
    sup_tips: "Para responderte antes, indica:", sup_tip1: "Qué hiciste y qué pasó", sup_tip2: "El curso y la lección de que se trata",
    sup_tip3: "Una captura de pantalla, si algo no se ve bien", sup_help: "¿Necesitas ayuda? {email}"
  }
});

// A small "Need help? support@…" line for pages outside the courses (log-in, sign-up, code check).
// Tapping the address opens the Support form (onOpen), not an email app.
export function supportLine(onOpen) {
  const [before, after] = T("sup_help").split("{email}");
  return h("p", { class: "support-line muted small" }, before,
    h("button", { class: "link-btn support-link", type: "button", dir: "ltr", onclick: onOpen }, SUPPORT_EMAIL), after);
}

const MAX_FILES = 3;
const MAX_BYTES = 3 * 1024 * 1024; // keep in step with api/_support.js
const FILE_TYPES = ["image/png", "image/jpeg", "image/gif", "image/webp", "image/heic", "image/heif", "application/pdf", "text/plain"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const toBase64 = (file) => new Promise((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => resolve(String(r.result).split(",")[1] || "");
  r.onerror = () => reject(r.error);
  r.readAsDataURL(file);
});
const sizeText = (n) => (n < 1024 * 1024 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`);

// The Support page: a message form that is sent by our server (api/support.js) to the support mailbox.
// info: { name, course } from the course that opened it, added to the message for context.
export function supportView(info = {}) {
  const account = store.currentUser();
  const page = h("div", { class: "panel-page" });
  const msg = h("p", { class: "form-msg", role: "status" });
  const setMsg = (text, cls = "") => { msg.className = "form-msg " + cls; msg.textContent = text; };

  const email = account?.email ? null : h("input", { type: "email", required: true, autocomplete: "email", dir: "ltr", maxlength: "200" });
  const subject = h("input", { type: "text", required: true, maxlength: "150", placeholder: T("sup_subjectPh") });
  const message = h("textarea", { class: "support-message", required: true, maxlength: "5000", rows: "6", placeholder: T("sup_messagePh") });
  const trap = h("input", { type: "text", name: "website", tabindex: "-1", autocomplete: "off", class: "hp-field", "aria-hidden": "true" });

  let files = [];
  const fileList = h("ul", { class: "file-list" });
  const picker = h("input", { type: "file", multiple: true, accept: FILE_TYPES.join(",") + ",.heic,.heif,.txt", hidden: true });
  const drawFiles = () => fileList.replaceChildren(...files.map((f, i) => h("li", {},
    h("span", { class: "file-name", dir: "auto" }, "📎 " + f.name), h("span", { class: "muted small" }, sizeText(f.size)),
    h("button", { class: "file-remove", type: "button", "aria-label": T("sup_remove", { name: f.name }), onclick: () => { files.splice(i, 1); drawFiles(); setMsg(""); } }, "✕"))));
  picker.addEventListener("change", () => {
    const added = [...picker.files];
    picker.value = "";
    const typeOk = (f) => FILE_TYPES.includes(f.type) || /\.(heic|heif)$/i.test(f.name);
    if (added.some((f) => !typeOk(f))) return setMsg(T("sup_badType"), "bad");
    const next = [...files, ...added];
    if (next.length > MAX_FILES) return setMsg(T("sup_tooMany"), "bad");
    if (next.reduce((n, f) => n + f.size, 0) > MAX_BYTES) return setMsg(T("sup_tooBig"), "bad");
    files = next;
    setMsg("");
    drawFiles();
  });
  const attachBtn = h("button", { class: "btn secondary small attach-btn", type: "button", onclick: () => picker.click() }, "📎 " + T("sup_attach"));

  const submit = h("button", { class: "btn primary big", type: "submit" }, T("sup_send"));
  const field = (label, input) => h("label", { class: "field-block" }, h("span", { class: "field-hint" }, label), input);

  const form = h("form", { class: "auth-form support-form", novalidate: true, onsubmit: async (e) => {
    e.preventDefault();
    const replyTo = account?.email || email.value.trim();
    if (email && !EMAIL_RE.test(replyTo)) { setMsg(T("ob_badEmail"), "bad"); return email.focus(); }
    if (!subject.value.trim()) { setMsg(T("sup_needSubject"), "bad"); return subject.focus(); }
    if (!message.value.trim()) { setMsg(T("sup_needMessage"), "bad"); return message.focus(); }
    submit.disabled = true;
    submit.textContent = T("sup_sending");
    setMsg("");
    try {
      const attachments = await Promise.all(files.map(async (f) => ({
        name: f.name, type: f.type || (/\.heif$/i.test(f.name) ? "image/heif" : "image/heic"), data: await toBase64(f)
      })));
      const token = await store.accessToken().catch(() => null);
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify({
          email: replyTo, name: info.name || "", subject: subject.value, message: message.value, attachments,
          website: trap.value, lang: uiLang(), course: info.course || "", agent: navigator.userAgent
        })
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.ok) throw Object.assign(new Error(out.error || res.status), { code: out.error });
      showSent(replyTo);
    } catch (err) {
      console.error("Support message failed", err);
      const c = err.code;
      setMsg(c === "rate_limit" ? T("sup_slowDown") : c === "too_big" ? T("sup_tooBig") : c === "too_many" ? T("sup_tooMany") : c === "file_type" ? T("sup_badType") : T("sup_failed"), "bad");
      submit.disabled = false;
      submit.textContent = T("sup_send");
    }
  } },
    email ? field(T("sup_email"), email) : h("p", { class: "muted small support-reply" }, T("sup_replyTo", { email: account.email })),
    field(T("sup_subjectLbl"), subject),
    field(T("sup_messageLbl"), message),
    trap,
    h("div", { class: "attach-row" }, attachBtn, h("span", { class: "muted small" }, T("sup_attachHint"))),
    picker, fileList, msg, submit);

  function showForm() {
    page.replaceChildren(
      h("div", { class: "card-list support-card" },
        h("div", { class: "support-icon", "aria-hidden": "true" }, "💬"),
        h("h1", {}, T("sup_title")),
        h("p", { class: "muted" }, T("sup_sub")),
        form),
      h("div", { class: "card-list" },
        h("h2", {}, T("sup_tips")),
        h("ul", { class: "support-tips" }, h("li", {}, T("sup_tip1")), h("li", {}, T("sup_tip2")), h("li", {}, T("sup_tip3"))),
        directLine()));
  }

  function showSent(replyTo) {
    const [before, after] = T("sup_sentSub").split("{email}");
    page.replaceChildren(h("div", { class: "card-list support-card" },
      h("div", { class: "support-icon", "aria-hidden": "true" }, "✅"),
      h("h1", {}, T("sup_sentTitle")),
      h("p", { class: "muted" }, before, h("strong", { dir: "ltr" }, replyTo), after),
      h("button", { class: "btn secondary", type: "button", onclick: () => { subject.value = ""; message.value = ""; files = []; drawFiles(); submit.disabled = false; submit.textContent = T("sup_send"); setMsg(""); showForm(); } }, T("sup_another"))));
  }

  showForm();
  return page;
}

// "You can also write to us directly at support@…": plain text that can be selected and copied.
function directLine() {
  const [before, after] = T("sup_direct").split("{email}");
  return h("p", { class: "muted small" }, before, h("span", { class: "support-address", dir: "ltr" }, SUPPORT_EMAIL), after);
}
