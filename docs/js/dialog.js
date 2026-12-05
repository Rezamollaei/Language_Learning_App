// In-app questions and messages. The browser's confirm() and alert() freeze the whole page while they are open
// (which browsers report as a slow click), so the app uses these instead. Both return a Promise.
import { h } from "./util.js";
import { T, addStrings } from "./i18n.js";

addStrings({
  en: { dlg_ok: "OK", dlg_cancel: "Cancel", dlg_leave: "Leave" },
  it: { dlg_ok: "OK", dlg_cancel: "Annulla", dlg_leave: "Esci" },
  es: { dlg_ok: "Aceptar", dlg_cancel: "Cancelar", dlg_leave: "Salir" },
  tr: { dlg_ok: "Tamam", dlg_cancel: "İptal", dlg_leave: "Çık" },
  fa: { dlg_ok: "باشه", dlg_cancel: "انصراف", dlg_leave: "خروج" },
  fr: { dlg_ok: "OK", dlg_cancel: "Annuler", dlg_leave: "Quitter" },
  de: { dlg_ok: "OK", dlg_cancel: "Abbrechen", dlg_leave: "Verlassen" },
  ru: { dlg_ok: "ОК", dlg_cancel: "Отмена", dlg_leave: "Выйти" }
});

let close = null; // closes the open dialog (answer: false)

export const dialogOpen = () => Boolean(close);
export const closeDialog = () => close?.(false);

// ask("Quit?", { ok: "Leave" }) → true if the learner confirms, false if they cancel, press Esc or tap outside.
export function ask(message, { ok = T("dlg_ok"), cancel = T("dlg_cancel"), danger = false } = {}) {
  closeDialog();
  return new Promise((resolve) => {
    const before = document.activeElement;
    const okBtn = h("button", { class: "btn " + (danger ? "danger-solid" : "primary"), type: "button", onclick: () => done(true) }, ok);
    const cancelBtn = cancel ? h("button", { class: "btn secondary", type: "button", onclick: () => done(false) }, cancel) : null;
    const msg = h("p", { class: "dialog-msg", id: "dialog-msg" }, message);
    const box = h("div", { class: "dialog", role: "alertdialog", "aria-modal": "true", "aria-describedby": "dialog-msg" },
      msg, h("div", { class: "dialog-actions" }, cancelBtn, okBtn));
    const backdrop = h("div", { class: "dialog-backdrop", onclick: (e) => { if (e.target === backdrop) done(false); } }, box);
    const buttons = [cancelBtn, okBtn].filter(Boolean);
    const onKey = (e) => {
      if (e.key === "Escape") { e.preventDefault(); done(false); }
      else if (e.key === "Tab") { // keep the focus inside the dialog
        e.preventDefault();
        const i = buttons.indexOf(document.activeElement);
        buttons[(i + (e.shiftKey ? buttons.length - 1 : 1)) % buttons.length].focus();
      }
    };
    function done(answer) {
      if (close !== done) return;
      close = null;
      backdrop.remove();
      document.removeEventListener("keydown", onKey, true);
      if (before?.isConnected) before.focus();
      resolve(answer);
    }
    close = done;
    document.addEventListener("keydown", onKey, true);
    document.body.append(backdrop);
    buttons[0].focus(); // the safe choice (Cancel) has the focus
  });
}

// A message with a single OK button.
export const notify = (message) => ask(message, { cancel: null });
