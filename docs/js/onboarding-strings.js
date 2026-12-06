// Interface texts of the set-up steps (account → what to study → course questions) and of deleting
// the account, in every interface language.
// Registered with addStrings() in app.js.
export const ONBOARDING_STRINGS = {
  en: {
    ob_step: "Step {n} of {t}",
    ver_title: "Check your email", ver_sub: "We sent a 6-digit code to {email}. Enter it here to confirm your account.", ver_code: "Confirmation code", ver_button: "Confirm", ver_resend: "Send a new code", ver_resendIn: "Send a new code ({s})", ver_sent: "A new code is on its way.", ver_wait: "You can ask for a new code in {s} seconds.", ver_bad: "That code is wrong or has expired. Check it, or ask for a new one.", ver_needCode: "Enter the 6-digit code from the email.", ver_spam: "Can't find it? Look in your spam or promotions folder.", ver_wrongEmail: "Wrong email? Sign up again",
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
    ver_title: "Controlla la tua email", ver_sub: "Ti abbiamo inviato un codice di 6 cifre a {email}. Inseriscilo qui per confermare il tuo account.", ver_code: "Codice di conferma", ver_button: "Conferma", ver_resend: "Invia un nuovo codice", ver_resendIn: "Invia un nuovo codice ({s})", ver_sent: "Un nuovo codice è in arrivo.", ver_wait: "Puoi chiedere un nuovo codice tra {s} secondi.", ver_bad: "Il codice è sbagliato o scaduto. Controllalo o chiedine uno nuovo.", ver_needCode: "Inserisci il codice di 6 cifre dell'email.", ver_spam: "Non lo trovi? Guarda nella cartella spam o promozioni.", ver_wrongEmail: "Email sbagliata? Registrati di nuovo",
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
    ver_title: "ایمیلت را بررسی کن", ver_sub: "یک کد ۶ رقمی به {email} فرستادیم. برای تأیید حسابت آن را اینجا وارد کن.", ver_code: "کد تأیید", ver_button: "تأیید", ver_resend: "ارسال کد جدید", ver_resendIn: "ارسال کد جدید ({s})", ver_sent: "کد جدید در راه است.", ver_wait: "{s} ثانیه‌ی دیگر می‌توانی کد جدید بخواهی.", ver_bad: "این کد اشتباه است یا منقضی شده. آن را بررسی کن یا کد جدید بخواه.", ver_needCode: "کد ۶ رقمی ایمیل را وارد کن.", ver_spam: "پیدایش نمی‌کنی؟ پوشه‌ی اسپم یا تبلیغات را ببین.", ver_wrongEmail: "ایمیل اشتباه است؟ دوباره ثبت‌نام کن",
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
    ver_title: "Prüfe deine E-Mails", ver_sub: "Wir haben einen 6-stelligen Code an {email} geschickt. Gib ihn hier ein, um dein Konto zu bestätigen.", ver_code: "Bestätigungscode", ver_button: "Bestätigen", ver_resend: "Neuen Code senden", ver_resendIn: "Neuen Code senden ({s})", ver_sent: "Ein neuer Code ist unterwegs.", ver_wait: "Du kannst in {s} Sekunden einen neuen Code anfordern.", ver_bad: "Der Code ist falsch oder abgelaufen. Prüfe ihn oder fordere einen neuen an.", ver_needCode: "Gib den 6-stelligen Code aus der E-Mail ein.", ver_spam: "Nicht gefunden? Sieh im Spam- oder Werbeordner nach.", ver_wrongEmail: "Falsche E-Mail? Neu registrieren",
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
    ver_title: "Vérifie tes emails", ver_sub: "Nous avons envoyé un code à 6 chiffres à {email}. Saisis-le ici pour confirmer ton compte.", ver_code: "Code de confirmation", ver_button: "Confirmer", ver_resend: "Envoyer un nouveau code", ver_resendIn: "Envoyer un nouveau code ({s})", ver_sent: "Un nouveau code est en route.", ver_wait: "Tu pourras demander un nouveau code dans {s} secondes.", ver_bad: "Ce code est faux ou a expiré. Vérifie-le ou demande-en un nouveau.", ver_needCode: "Saisis le code à 6 chiffres reçu par email.", ver_spam: "Tu ne le trouves pas ? Regarde dans les spams ou les promotions.", ver_wrongEmail: "Mauvaise adresse ? Inscris-toi à nouveau",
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
    ver_title: "E-postanı kontrol et", ver_sub: "{email} adresine 6 haneli bir kod gönderdik. Hesabını onaylamak için kodu buraya gir.", ver_code: "Onay kodu", ver_button: "Onayla", ver_resend: "Yeni kod gönder", ver_resendIn: "Yeni kod gönder ({s})", ver_sent: "Yeni bir kod yolda.", ver_wait: "{s} saniye sonra yeni kod isteyebilirsin.", ver_bad: "Kod yanlış ya da süresi dolmuş. Kontrol et veya yeni bir kod iste.", ver_needCode: "E-postadaki 6 haneli kodu gir.", ver_spam: "Bulamıyor musun? Spam veya promosyonlar klasörüne bak.", ver_wrongEmail: "E-posta yanlış mı? Yeniden kaydol",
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
    ver_title: "Проверьте почту", ver_sub: "Мы отправили 6-значный код на {email}. Введите его здесь, чтобы подтвердить аккаунт.", ver_code: "Код подтверждения", ver_button: "Подтвердить", ver_resend: "Отправить новый код", ver_resendIn: "Отправить новый код ({s})", ver_sent: "Новый код уже в пути.", ver_wait: "Новый код можно запросить через {s} с.", ver_bad: "Код неверный или устарел. Проверьте его или запросите новый.", ver_needCode: "Введите 6-значный код из письма.", ver_spam: "Не можете найти? Загляните в «Спам» или «Промоакции».", ver_wrongEmail: "Ошибка в адресе? Зарегистрируйтесь заново",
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
    ver_title: "Revisa tu email", ver_sub: "Te enviamos un código de 6 dígitos a {email}. Escríbelo aquí para confirmar tu cuenta.", ver_code: "Código de confirmación", ver_button: "Confirmar", ver_resend: "Enviar un código nuevo", ver_resendIn: "Enviar un código nuevo ({s})", ver_sent: "Un código nuevo va en camino.", ver_wait: "Podrás pedir un código nuevo en {s} segundos.", ver_bad: "El código es incorrecto o ha caducado. Revísalo o pide uno nuevo.", ver_needCode: "Escribe el código de 6 dígitos del email.", ver_spam: "¿No lo encuentras? Mira en spam o promociones.", ver_wrongEmail: "¿Email incorrecto? Regístrate de nuevo",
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
