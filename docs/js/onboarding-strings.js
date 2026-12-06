// Interface texts of the set-up steps (account → what to study → course questions) and of deleting
// the account, in every interface language.
// Registered with addStrings() in app.js.
export const ONBOARDING_STRINGS = {
  en: {
    ob_step: "Step {n} of {t}",
    ob_createTitle: "Create your account", ob_createSub: "First your account, then you choose what to study.",
    ob_createAccount: "Create account", ob_password: "Password", ob_showPass: "Show password", ob_hidePass: "Hide password", ob_confirm: "Confirm password",
    ob_rule: "At least 8 characters, with a letter and a number.",
    ob_badEmail: "Enter a valid email address.", ob_weakPassword: "Use at least 8 characters, with a letter and a number.",
    ob_mismatch: "The passwords don't match.", ob_needName: "Please enter your name.",
    ob_accountReady: "Your account is ready", ob_signedInAs: "Signed in as {email}", ob_notYou: "Not you? Log out",
    acct_delete: "Delete account", acct_deleteConfirm: "Delete your account? Your progress in every course is erased for good. This can't be undone.", acct_deleteYes: "Delete",
    acct_deleteFailed: "Your account couldn't be deleted. Please try again later.", acct_deleted: "Your account and progress were deleted."
  },
  it: {
    ob_step: "Passo {n} di {t}",
    ob_createTitle: "Crea il tuo account", ob_createSub: "Prima l'account, poi scegli cosa studiare.",
    ob_createAccount: "Crea account", ob_password: "Password", ob_showPass: "Mostra password", ob_hidePass: "Nascondi password", ob_confirm: "Conferma password",
    ob_rule: "Almeno 8 caratteri, con una lettera e un numero.",
    ob_badEmail: "Inserisci un indirizzo email valido.", ob_weakPassword: "Usa almeno 8 caratteri, con una lettera e un numero.",
    ob_mismatch: "Le password non coincidono.", ob_needName: "Inserisci il tuo nome.",
    ob_accountReady: "Il tuo account è pronto", ob_signedInAs: "Accesso effettuato come {email}", ob_notYou: "Non sei tu? Esci",
    acct_delete: "Elimina account", acct_deleteConfirm: "Eliminare il tuo account? I progressi di tutti i corsi verranno cancellati per sempre. Non si può annullare.", acct_deleteYes: "Elimina",
    acct_deleteFailed: "Non è stato possibile eliminare l'account. Riprova più tardi.", acct_deleted: "Il tuo account e i tuoi progressi sono stati eliminati."
  },
  fa: {
    ob_step: "مرحله {n} از {t}",
    ob_createTitle: "حساب کاربری‌ات را بساز", ob_createSub: "اول حساب کاربری، بعد انتخاب می‌کنی چه چیزی بخوانی.",
    ob_createAccount: "ساخت حساب", ob_password: "رمز عبور", ob_showPass: "نمایش رمز عبور", ob_hidePass: "پنهان کردن رمز عبور", ob_confirm: "تکرار رمز عبور",
    ob_rule: "دست‌کم ۸ نویسه، با یک حرف و یک عدد.",
    ob_badEmail: "یک نشانی ایمیل درست وارد کن.", ob_weakPassword: "دست‌کم ۸ نویسه، با یک حرف و یک عدد، به کار ببر.",
    ob_mismatch: "دو رمز عبور یکی نیستند.", ob_needName: "لطفاً نامت را وارد کن.",
    ob_accountReady: "حساب کاربری‌ات آماده است", ob_signedInAs: "وارد شده با {email}", ob_notYou: "خودت نیستی؟ خروج",
    acct_delete: "حذف حساب", acct_deleteConfirm: "حسابت حذف شود؟ پیشرفتت در همه دوره‌ها برای همیشه پاک می‌شود. این کار برگشت‌پذیر نیست.", acct_deleteYes: "حذف",
    acct_deleteFailed: "حذف حساب انجام نشد. لطفاً بعداً دوباره امتحان کن.", acct_deleted: "حساب و پیشرفتت حذف شد."
  },
  de: {
    ob_step: "Schritt {n} von {t}",
    ob_createTitle: "Erstelle dein Konto", ob_createSub: "Zuerst dein Konto, dann wählst du, was du lernen möchtest.",
    ob_createAccount: "Konto erstellen", ob_password: "Passwort", ob_showPass: "Passwort anzeigen", ob_hidePass: "Passwort verbergen", ob_confirm: "Passwort bestätigen",
    ob_rule: "Mindestens 8 Zeichen, mit einem Buchstaben und einer Zahl.",
    ob_badEmail: "Gib eine gültige E-Mail-Adresse ein.", ob_weakPassword: "Verwende mindestens 8 Zeichen, mit einem Buchstaben und einer Zahl.",
    ob_mismatch: "Die Passwörter stimmen nicht überein.", ob_needName: "Bitte gib deinen Namen ein.",
    ob_accountReady: "Dein Konto ist bereit", ob_signedInAs: "Angemeldet als {email}", ob_notYou: "Nicht du? Abmelden",
    acct_delete: "Konto löschen", acct_deleteConfirm: "Dein Konto löschen? Dein Fortschritt in allen Kursen wird endgültig gelöscht. Das kann nicht rückgängig gemacht werden.", acct_deleteYes: "Löschen",
    acct_deleteFailed: "Dein Konto konnte nicht gelöscht werden. Bitte versuche es später noch einmal.", acct_deleted: "Dein Konto und dein Fortschritt wurden gelöscht."
  },
  fr: {
    ob_step: "Étape {n} sur {t}",
    ob_createTitle: "Crée ton compte", ob_createSub: "D'abord ton compte, ensuite tu choisis ce que tu veux étudier.",
    ob_createAccount: "Créer le compte", ob_password: "Mot de passe", ob_showPass: "Afficher le mot de passe", ob_hidePass: "Masquer le mot de passe", ob_confirm: "Confirmer le mot de passe",
    ob_rule: "Au moins 8 caractères, avec une lettre et un chiffre.",
    ob_badEmail: "Saisis une adresse e-mail valide.", ob_weakPassword: "Utilise au moins 8 caractères, avec une lettre et un chiffre.",
    ob_mismatch: "Les mots de passe ne correspondent pas.", ob_needName: "Indique ton prénom.",
    ob_accountReady: "Ton compte est prêt", ob_signedInAs: "Connecté·e en tant que {email}", ob_notYou: "Ce n'est pas toi ? Se déconnecter",
    acct_delete: "Supprimer le compte", acct_deleteConfirm: "Supprimer ton compte ? Ta progression dans tous les cours sera effacée définitivement. C'est irréversible.", acct_deleteYes: "Supprimer",
    acct_deleteFailed: "Ton compte n'a pas pu être supprimé. Réessaie plus tard.", acct_deleted: "Ton compte et ta progression ont été supprimés."
  },
  tr: {
    ob_step: "Adım {n}/{t}",
    ob_createTitle: "Hesabını oluştur", ob_createSub: "Önce hesabın, sonra ne çalışacağını seçersin.",
    ob_createAccount: "Hesap oluştur", ob_password: "Şifre", ob_showPass: "Şifreyi göster", ob_hidePass: "Şifreyi gizle", ob_confirm: "Şifreyi onayla",
    ob_rule: "En az 8 karakter; bir harf ve bir rakam içersin.",
    ob_badEmail: "Geçerli bir e-posta adresi gir.", ob_weakPassword: "En az 8 karakter kullan; bir harf ve bir rakam içersin.",
    ob_mismatch: "Şifreler aynı değil.", ob_needName: "Lütfen adını gir.",
    ob_accountReady: "Hesabın hazır", ob_signedInAs: "{email} olarak giriş yapıldı", ob_notYou: "Sen değil misin? Çıkış yap",
    acct_delete: "Hesabı sil", acct_deleteConfirm: "Hesabın silinsin mi? Tüm kurslardaki ilerlemen kalıcı olarak silinir. Bu işlem geri alınamaz.", acct_deleteYes: "Sil",
    acct_deleteFailed: "Hesabın silinemedi. Lütfen daha sonra tekrar dene.", acct_deleted: "Hesabın ve ilerlemen silindi."
  },
  ru: {
    ob_step: "Шаг {n} из {t}",
    ob_createTitle: "Создай аккаунт", ob_createSub: "Сначала аккаунт, потом выберешь, что изучать.",
    ob_createAccount: "Создать аккаунт", ob_password: "Пароль", ob_showPass: "Показать пароль", ob_hidePass: "Скрыть пароль", ob_confirm: "Повтори пароль",
    ob_rule: "Не меньше 8 символов, с буквой и цифрой.",
    ob_badEmail: "Введи правильный адрес электронной почты.", ob_weakPassword: "Используй не меньше 8 символов, с буквой и цифрой.",
    ob_mismatch: "Пароли не совпадают.", ob_needName: "Пожалуйста, введи имя.",
    ob_accountReady: "Твой аккаунт готов", ob_signedInAs: "Ты вошёл(а) как {email}", ob_notYou: "Это не ты? Выйти",
    acct_delete: "Удалить аккаунт", acct_deleteConfirm: "Удалить аккаунт? Твой прогресс во всех курсах будет стёрт навсегда. Это нельзя отменить.", acct_deleteYes: "Удалить",
    acct_deleteFailed: "Не удалось удалить аккаунт. Попробуй позже.", acct_deleted: "Твой аккаунт и прогресс удалены."
  },
  es: {
    ob_step: "Paso {n} de {t}",
    ob_createTitle: "Crea tu cuenta", ob_createSub: "Primero tu cuenta, luego eliges qué estudiar.",
    ob_createAccount: "Crear cuenta", ob_password: "Contraseña", ob_showPass: "Mostrar contraseña", ob_hidePass: "Ocultar contraseña", ob_confirm: "Confirmar contraseña",
    ob_rule: "Al menos 8 caracteres, con una letra y un número.",
    ob_badEmail: "Escribe un correo electrónico válido.", ob_weakPassword: "Usa al menos 8 caracteres, con una letra y un número.",
    ob_mismatch: "Las contraseñas no coinciden.", ob_needName: "Escribe tu nombre.",
    ob_accountReady: "Tu cuenta está lista", ob_signedInAs: "Sesión iniciada como {email}", ob_notYou: "¿No eres tú? Cerrar sesión",
    acct_delete: "Eliminar cuenta", acct_deleteConfirm: "¿Eliminar tu cuenta? Tu progreso en todos los cursos se borrará para siempre. No se puede deshacer.", acct_deleteYes: "Eliminar",
    acct_deleteFailed: "No se pudo eliminar tu cuenta. Inténtalo más tarde.", acct_deleted: "Tu cuenta y tu progreso se eliminaron."
  }
};
