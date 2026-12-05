// Course content. Every text has a translation in each of the 8 languages:
//   t(english, spanish, italian, french, german, turkish, persian, russian)
// In sentences, {curly braces} mark the word that is blanked out in "complete the sentence".
// To add a language: add it to LANGUAGE_CODES / LANGUAGES and one more argument to every t(...).
// The first 14 units are below; the other 46 are in js/units/ (one file per level).

import { A1 } from "./units/a1.js";
import { A2 } from "./units/a2.js";
import { B1 } from "./units/b1.js";
import { B2 } from "./units/b2.js";
import { C1 } from "./units/c1.js";
import { C2 } from "./units/c2.js";

const t = (en, es, it, fr, de, tr, fa, ru) => ({ en, es, it, fr, de, tr, fa, ru });

export const LANGUAGE_CODES = ["en", "it", "es", "tr", "fa", "fr", "de", "ru"];

export const LANGUAGES = {
  en: { code: "en", self: "English", speech: "en-GB", dir: "ltr" },
  it: { code: "it", self: "Italiano", speech: "it-IT", dir: "ltr" },
  es: { code: "es", self: "Español", speech: "es-ES", dir: "ltr" },
  tr: { code: "tr", self: "Türkçe", speech: "tr-TR", dir: "ltr" },
  fa: { code: "fa", self: "فارسی", speech: "fa-IR", dir: "rtl" },
  fr: { code: "fr", self: "Français", speech: "fr-FR", dir: "ltr" },
  de: { code: "de", self: "Deutsch", speech: "de-DE", dir: "ltr" },
  ru: { code: "ru", self: "Русский", speech: "ru-RU", dir: "ltr" }
};

// Leading articles that may be left out when typing an answer.
export const ARTICLES = {
  en: ["the", "a", "an", "to"],
  es: ["el", "la", "los", "las", "un", "una"],
  it: ["il", "lo", "la", "i", "gli", "le", "un", "uno", "una", "l'", "un'"],
  fr: ["le", "la", "les", "un", "une", "des", "l'"],
  de: ["der", "die", "das", "ein", "eine", "den", "dem", "sich"],
  tr: [],
  fa: [],
  ru: []
};

// CEFR levels. "Pre-A1" means the placement test found no level yet.
export const LEVEL_IDS = ["A1", "A2", "B1", "B2", "C1", "C2"];

// Phrases reused as wrong answers in conversations.
const P = {
  goodNight: t("Good night.", "Buenas noches.", "Buonanotte.", "Bonne nuit.", "Gute Nacht.", "İyi geceler.", "شب بخیر.", "Спокойной ночи."),
  noPlease: t("No, please.", "No, por favor.", "No, per favore.", "Non, s'il vous plaît.", "Nein, bitte.", "Hayır, lütfen.", "نه، لطفاً.", "Нет, пожалуйста."),
  goodMorning: t("Good morning!", "¡Buenos días!", "Buongiorno!", "Bonjour !", "Guten Morgen!", "Günaydın!", "صبح بخیر!", "Доброе утро!"),
  yesPlease: t("Yes, please.", "Sí, por favor.", "Sì, per favore.", "Oui, s'il vous plaît.", "Ja, bitte.", "Evet, lütfen.", "بله، لطفاً.", "Да, пожалуйста."),
  iAmAnna: t("I am Anna.", "Soy Anna.", "Sono Anna.", "Je suis Anna.", "Ich bin Anna.", "Ben Anna'yım.", "من آنا هستم.", "Я Анна."),
  goodbye: t("Goodbye!", "¡Adiós!", "Arrivederci!", "Au revoir !", "Tschüss!", "Hoşça kal!", "خداحافظ!", "До свидания!"),
  drinkWater: t("I drink water.", "Bebo agua.", "Bevo acqua.", "Je bois de l'eau.", "Ich trinke Wasser.", "Su içiyorum.", "من آب می‌نوشم.", "Я пью воду."),
  catBlack: t("The cat is black.", "El gato es negro.", "Il gatto è nero.", "Le chat est noir.", "Die Katze ist schwarz.", "Kedi siyah.", "گربه سیاه است.", "Кошка чёрная."),
  coffeePlease: t("A coffee, please.", "Un café, por favor.", "Un caffè, per favore.", "Un café, s'il te plaît.", "Einen Kaffee, bitte.", "Bir kahve, lütfen.", "یک قهوه، لطفاً.", "Кофе, пожалуйста."),
  myNameLuca: t("My name is Luca.", "Me llamo Luca.", "Mi chiamo Luca.", "Je m'appelle Luca.", "Ich heiße Luca.", "Benim adım Luca.", "اسم من لوکا است.", "Меня зовут Лука."),
  eatApple: t("I eat an apple.", "Como una manzana.", "Mangio una mela.", "Je mange une pomme.", "Ich esse einen Apfel.", "Bir elma yiyorum.", "من یک سیب می‌خورم.", "Я ем яблоко."),
  haveBrother: t("I have a brother.", "Tengo un hermano.", "Ho un fratello.", "J'ai un frère.", "Ich habe einen Bruder.", "Bir erkek kardeşim var.", "من یک برادر دارم.", "У меня есть брат."),
  houseBig: t("The house is big.", "La casa es grande.", "La casa è grande.", "La maison est grande.", "Das Haus ist groß.", "Ev büyük.", "خانه بزرگ است.", "Дом большой."),
  yesThanks: t("Yes, thank you!", "Sí, ¡gracias!", "Sì, grazie!", "Oui, merci !", "Ja, danke!", "Evet, teşekkürler!", "بله، ممنون!", "Да, спасибо!"),
  sleepNight: t("I sleep at night.", "Duermo por la noche.", "Dormo di notte.", "Je dors la nuit.", "Ich schlafe in der Nacht.", "Gece uyurum.", "من شب می‌خوابم.", "Я сплю ночью."),
  closed: t("No, it is closed.", "No, está cerrada.", "No, è chiuso.", "Non, il est fermé.", "Nein, es ist geschlossen.", "Hayır, kapalı.", "نه، بسته است.", "Нет, закрыто."),
  takeTrain: t("I take the train.", "Tomo el tren.", "Prendo il treno.", "Je prends le train.", "Ich nehme den Zug.", "Trene biniyorum.", "من سوار قطار می‌شوم.", "Я еду на поезде."),
  morningAnna: t("Good morning, Anna.", "Buenos días, Anna.", "Buongiorno, Anna.", "Bonjour, Anna.", "Guten Morgen, Anna.", "Günaydın, Anna.", "صبح بخیر، آنا.", "Доброе утро, Анна."),
  threeNights: t("Three nights, please.", "Tres noches, por favor.", "Tre notti, per favore.", "Trois nuits, s'il vous plaît.", "Drei Nächte, bitte.", "Üç gece, lütfen.", "سه شب، لطفاً.", "Три ночи, пожалуйста."),
  onLeft: t("It's on the left.", "Está a la izquierda.", "È a sinistra.", "C'est à gauche.", "Er ist links.", "Solda.", "سمت چپ است.", "Это слева."),
  hereYouAre: t("Here you are.", "Aquí tiene.", "Ecco a lei.", "Voilà.", "Hier, bitte.", "Buyurun.", "بفرمایید.", "Вот, пожалуйста."),
  beach: t("I'm going to the beach.", "Voy a la playa.", "Vado in spiaggia.", "Je vais à la plage.", "Ich gehe an den Strand.", "Plaja gidiyorum.", "به ساحل می‌روم.", "Я иду на пляж."),
  trainLate: t("Because the train is late.", "Porque el tren llega tarde.", "Perché il treno è in ritardo.", "Parce que le train est en retard.", "Weil der Zug Verspätung hat.", "Çünkü tren gecikti.", "چون قطار دیر کرده است.", "Потому что поезд опаздывает."),
  haveSister: t("Yes, I have a sister.", "Sí, tengo una hermana.", "Sì, ho una sorella.", "Oui, j'ai une sœur.", "Ja, ich habe eine Schwester.", "Evet, bir kız kardeşim var.", "بله، یک خواهر دارم.", "Да, у меня есть сестра."),
  better: t("Better than I expected!", "¡Mejor de lo que esperaba!", "Meglio di quanto mi aspettassi!", "Mieux que prévu !", "Besser als erwartet!", "Beklediğimden iyi!", "بهتر از چیزی که انتظار داشتم!", "Лучше, чем я ожидал!"),
  tuesday: t("Of course. Is Tuesday morning OK?", "Claro. ¿Le va bien el martes por la mañana?", "Certo. Martedì mattina va bene?", "Bien sûr. Mardi matin, ça vous va ?", "Natürlich. Passt Ihnen Dienstagvormittag?", "Tabii. Salı sabahı uygun mu?", "حتماً. سه‌شنبه صبح خوب است؟", "Конечно. Вам подходит вторник утром?"),
  stress: t("I didn't sleep well because of stress.", "No he dormido bien por el estrés.", "Non ho dormito bene per lo stress.", "Je n'ai pas bien dormi à cause du stress.", "Ich habe wegen des Stresses schlecht geschlafen.", "Stres yüzünden iyi uyuyamadım.", "به خاطر استرس خوب نخوابیدم.", "Я плохо спал из-за стресса."),
  depends: t("It depends: it saves time, but you can feel isolated.", "Depende: ahorras tiempo, pero puedes sentirte aislado.", "Dipende: risparmi tempo, ma puoi sentirti isolato.", "Ça dépend : on gagne du temps, mais on peut se sentir isolé.", "Kommt darauf an: Man spart Zeit, kann sich aber isoliert fühlen.", "Duruma göre değişir: zaman kazandırır ama insan yalnız hissedebilir.", "بستگی دارد: در وقت صرفه‌جویی می‌شود، اما ممکن است احساس تنهایی کنی.", "Смотря как: это экономит время, но можно почувствовать себя одиноким."),
  appointment: t("I'd like to make an appointment with the doctor.", "Quisiera pedir una cita con el médico.", "Vorrei prendere un appuntamento con il medico.", "Je voudrais prendre rendez-vous avec le médecin.", "Ich möchte einen Termin beim Arzt vereinbaren.", "Doktordan randevu almak istiyorum.", "می‌خواهم از دکتر نوبت بگیرم.", "Я хотел бы записаться к врачу."),
  internet: t("Probably the internet, since it changed how we communicate.", "Probablemente internet, ya que cambió nuestra forma de comunicarnos.", "Probabilmente internet, perché ha cambiato il modo in cui comunichiamo.", "Sans doute Internet, puisqu'il a changé notre façon de communiquer.", "Wahrscheinlich das Internet, weil es unsere Kommunikation verändert hat.", "Muhtemelen internet, çünkü iletişim kurma şeklimizi değiştirdi.", "احتمالاً اینترنت، چون شیوه ارتباط ما را تغییر داد.", "Наверное, интернет, ведь он изменил то, как мы общаемся."),
  provided: t("Yes, provided that patients' data is protected.", "Sí, siempre que se protejan los datos de los pacientes.", "Sì, a patto che i dati dei pazienti siano protetti.", "Oui, à condition que les données des patients soient protégées.", "Ja, vorausgesetzt, die Daten der Patienten werden geschützt.", "Evet, hastaların verileri korunduğu sürece.", "بله، به شرطی که داده‌های بیماران محافظت شود.", "Да, при условии, что данные пациентов защищены."),
  admittedly: t("Admittedly, it costs more at first, but it pays off within two years.", "Es cierto que al principio cuesta más, pero se amortiza en dos años.", "È vero che all'inizio costa di più, ma si ripaga in due anni.", "Certes, elle coûte plus cher au départ, mais elle est rentabilisée en deux ans.", "Zugegeben, er kostet anfangs mehr, aber er rechnet sich innerhalb von zwei Jahren.", "Kabul ediyorum, başta daha pahalı ama iki yıl içinde kendini amorti ediyor.", "قبول دارم که در ابتدا هزینه بیشتری دارد، اما ظرف دو سال جبران می‌شود.", "Да, сначала это дороже, но окупается за два года."),
  questioning: t("Not at all; I'm only questioning how the data was interpreted.", "En absoluto; solo cuestiono cómo se interpretaron los datos.", "Niente affatto; metto solo in dubbio come sono stati interpretati i dati.", "Pas du tout ; je remets seulement en question l'interprétation des données.", "Ganz und gar nicht; ich stelle nur infrage, wie die Daten interpretiert wurden.", "Hiç de değil; sadece verilerin nasıl yorumlandığını sorguluyorum.", "اصلاً؛ فقط نحوه تفسیر داده‌ها را زیر سؤال می‌برم.", "Вовсе нет; я лишь ставлю под сомнение то, как были истолкованы данные."),
  discount: t("I understand. What if we offered a discount on larger orders?", "Lo entiendo. ¿Y si ofreciéramos un descuento en los pedidos grandes?", "Capisco. E se offrissimo uno sconto sugli ordini più grandi?", "Je comprends. Et si nous proposions une remise sur les grosses commandes ?", "Verstehe. Was wäre, wenn wir bei größeren Bestellungen einen Rabatt anbieten?", "Anlıyorum. Büyük siparişlerde indirim teklif etsek nasıl olur?", "متوجهم. اگر برای سفارش‌های بزرگ‌تر تخفیف بدهیم چطور؟", "Понимаю. А что, если мы предложим скидку на крупные заказы?"),
  inflation: t("Largely by inflation, which has made customers more cautious.", "Sobre todo por la inflación, que ha vuelto más prudentes a los clientes.", "Soprattutto con l'inflazione, che ha reso i clienti più prudenti.", "Surtout par l'inflation, qui a rendu les clients plus prudents.", "Vor allem durch die Inflation, die die Kunden vorsichtiger gemacht hat.", "Büyük ölçüde müşterileri daha temkinli yapan enflasyonla.", "عمدتاً با تورم، که مشتری‌ها را محتاط‌تر کرده است.", "Во многом инфляцией, из-за которой покупатели стали осторожнее."),
  superficially: t("Only superficially; the discrepancy stems from a different sample.", "Solo en apariencia; la discrepancia se debe a una muestra distinta.", "Solo in apparenza; la discrepanza deriva da un campione diverso.", "En apparence seulement ; l'écart s'explique par un échantillon différent.", "Nur oberflächlich; die Diskrepanz rührt von einer anderen Stichprobe her.", "Sadece görünüşte; tutarsızlık farklı bir örneklemden kaynaklanıyor.", "فقط در ظاهر؛ این مغایرت از نمونه متفاوتی ناشی می‌شود.", "Только внешне; расхождение объясняется другой выборкой.")
};

const CORE_UNITS = [
  // ===================== A1 =====================
  {
    id: "greetings", level: "A1", color: "#E2603B",
    title: t("Greetings", "Saludos", "Saluti", "Salutations", "Begrüßungen", "Selamlaşma", "احوالپرسی", "Приветствия"),
    desc: t("Say hello, goodbye and thank you", "Di hola, adiós y gracias", "Saluta, congedati e ringrazia", "Dire bonjour, au revoir et merci", "Hallo, tschüss und danke sagen", "Merhaba, hoşça kal ve teşekkürler demek", "سلام، خداحافظ و ممنون گفتن", "Поздоровайся, попрощайся и скажи спасибо"),
    words: [
      { key: "hello", img: "👋", ...t("hello", "hola", "ciao", "salut", "hallo", "merhaba", "سلام", "привет") },
      { key: "goodbye", ...t("goodbye", "adiós", "arrivederci", "au revoir", "tschüss", "hoşça kal", "خداحافظ", "до свидания") },
      { key: "please", ...t("please", "por favor", "per favore", "s'il vous plaît", "bitte", "lütfen", "لطفاً", "пожалуйста") },
      { key: "thanks", img: "🙏", ...t("thank you", "gracias", "grazie", "merci", "danke", "teşekkürler", "ممنون", "спасибо") },
      { key: "yes", img: "👍", ...t("yes", "sí", "sì", "oui", "ja", "evet", "بله", "да") },
      { key: "no", img: "👎", ...t("no", "no", "no", "non", "nein", "hayır", "نه", "нет") },
      { key: "goodmorning", img: "🌅", ...t("good morning", "buenos días", "buongiorno", "bonjour", "guten Morgen", "günaydın", "صبح بخیر", "доброе утро") },
      { key: "goodnight", img: "🌙", ...t("good night", "buenas noches", "buonanotte", "bonne nuit", "gute Nacht", "iyi geceler", "شب بخیر", "спокойной ночи") }
    ],
    sentences: [
      t("Good {morning} Anna", "{Buenos} días Anna", "{Buongiorno} Anna", "{Bonjour} Anna", "Guten {Morgen} Anna", "{Günaydın} Anna", "{صبح} بخیر آنا", "Доброе {утро}, Анна"),
      t("{Thank} you very much", "Muchas {gracias}", "{Grazie} mille", "{Merci} beaucoup", "Vielen {Dank}", "Çok {teşekkürler}", "خیلی {ممنون}", "Большое {спасибо}"),
      t("{Yes} please", "{Sí} por favor", "{Sì} per favore", "{Oui} s'il vous plaît", "{Ja} bitte", "{Evet} lütfen", "{بله} لطفاً", "{Да}, пожалуйста"),
      t("Goodbye and good {night}", "Adiós y buenas {noches}", "Arrivederci e {buonanotte}", "Au revoir et bonne {nuit}", "Tschüss und gute {Nacht}", "Hoşça kal ve iyi {geceler}", "خداحافظ و شب {بخیر}", "До свидания и спокойной {ночи}")
    ],
    dialogs: [
      {
        line: t("Hello! How are you?", "¡Hola! ¿Cómo estás?", "Ciao! Come stai?", "Salut ! Comment ça va ?", "Hallo! Wie geht's?", "Merhaba! Nasılsın?", "سلام! حالت چطوره؟", "Привет! Как дела?"),
        reply: t("Fine, thank you!", "Bien, gracias.", "Bene, grazie.", "Ça va bien, merci.", "Gut, danke.", "İyiyim, teşekkürler.", "خوبم، ممنون.", "Хорошо, спасибо!"),
        wrong: [P.goodNight, P.noPlease]
      },
      {
        line: t("Thank you!", "¡Gracias!", "Grazie!", "Merci !", "Danke!", "Teşekkürler!", "ممنون!", "Спасибо!"),
        reply: t("You're welcome!", "¡De nada!", "Prego!", "De rien !", "Bitte schön!", "Rica ederim!", "خواهش می‌کنم!", "Пожалуйста!"),
        wrong: [P.goodMorning, P.yesPlease]
      }
    ]
  },
  {
    id: "food", level: "A1", color: "#DE7032",
    title: t("Food & drink", "Comida y bebida", "Cibo e bevande", "Nourriture et boissons", "Essen und Trinken", "Yiyecek ve içecek", "غذا و نوشیدنی", "Еда и напитки"),
    desc: t("Order a coffee and talk about food", "Pide un café y habla de comida", "Ordina un caffè e parla di cibo", "Commander un café et parler de nourriture", "Einen Kaffee bestellen und über Essen sprechen", "Kahve sipariş et ve yemekten bahset", "قهوه سفارش بده و درباره غذا حرف بزن", "Закажи кофе и поговори о еде"),
    words: [
      { key: "water", img: "💧", ...t("water", "el agua", "l'acqua", "l'eau", "das Wasser", "su", "آب", "вода") },
      { key: "bread", img: "🍞", ...t("bread", "el pan", "il pane", "le pain", "das Brot", "ekmek", "نان", "хлеб") },
      { key: "apple", img: "🍎", ...t("apple", "la manzana", "la mela", "la pomme", "der Apfel", "elma", "سیب", "яблоко") },
      { key: "coffee", img: "☕", ...t("coffee", "el café", "il caffè", "le café", "der Kaffee", "kahve", "قهوه", "кофе") },
      { key: "milk", img: "🥛", ...t("milk", "la leche", "il latte", "le lait", "die Milch", "süt", "شیر", "молоко") },
      { key: "cheese", img: "🧀", ...t("cheese", "el queso", "il formaggio", "le fromage", "der Käse", "peynir", "پنیر", "сыр") },
      { key: "egg", img: "🥚", ...t("egg", "el huevo", "l'uovo", "l'œuf", "das Ei", "yumurta", "تخم‌مرغ", "яйцо") },
      { key: "wine", img: "🍷", ...t("wine", "el vino", "il vino", "le vin", "der Wein", "şarap", "شراب", "вино") }
    ],
    sentences: [
      t("I drink {water}", "Bebo {agua}", "Bevo {acqua}", "Je bois de l'{eau}", "Ich trinke {Wasser}", "{Su} içiyorum", "من {آب} می‌نوشم", "Я пью {воду}"),
      t("The {bread} is good", "El {pan} está bueno", "Il {pane} è buono", "Le {pain} est bon", "Das {Brot} ist gut", "{Ekmek} güzel", "{نان} خوب است", "{Хлеб} вкусный"),
      t("A coffee with {milk} please", "Un café con {leche} por favor", "Un caffè con {latte} per favore", "Un café au {lait} s'il vous plaît", "Einen Kaffee mit {Milch} bitte", "{Sütlü} bir kahve lütfen", "یک قهوه با {شیر} لطفاً", "Кофе с {молоком}, пожалуйста"),
      t("I eat an {apple}", "Como una {manzana}", "Mangio una {mela}", "Je mange une {pomme}", "Ich esse einen {Apfel}", "Bir {elma} yiyorum", "من یک {سیب} می‌خورم", "Я ем {яблоко}")
    ],
    dialogs: [
      {
        line: t("What would you like?", "¿Qué quieres?", "Cosa desideri?", "Qu'est-ce que tu veux ?", "Was möchtest du?", "Ne istersin?", "چی میل داری؟", "Что бы вы хотели?"),
        reply: P.coffeePlease,
        wrong: [P.goodNight, P.iAmAnna]
      },
      {
        line: t("Do you want cheese?", "¿Quieres queso?", "Vuoi del formaggio?", "Tu veux du fromage ?", "Möchtest du Käse?", "Peynir ister misin?", "پنیر می‌خواهی؟", "Хочешь сыра?"),
        reply: P.yesThanks,
        wrong: [P.goodMorning, P.goodbye]
      }
    ]
  },
  {
    id: "people", level: "A1", color: "#C8553D",
    title: t("Family & friends", "Familia y amigos", "Famiglia e amici", "Famille et amis", "Familie und Freunde", "Aile ve arkadaşlar", "خانواده و دوستان", "Семья и друзья"),
    desc: t("Talk about the people (and pets) you love", "Habla de las personas (y mascotas) que quieres", "Parla delle persone (e degli animali) che ami", "Parler des personnes (et des animaux) que tu aimes", "Über Menschen (und Haustiere) sprechen, die du liebst", "Sevdiğin insanlardan (ve hayvanlardan) bahset", "درباره آدم‌ها (و حیوان‌هایی) که دوستشان داری حرف بزن", "Расскажи о людях (и питомцах), которых ты любишь"),
    words: [
      { key: "mother", img: "👩", ...t("mother", "la madre", "la madre", "la mère", "die Mutter", "anne", "مادر", "мама") },
      { key: "father", img: "👨", ...t("father", "el padre", "il padre", "le père", "der Vater", "baba", "پدر", "папа") },
      { key: "brother", img: "👦", ...t("brother", "el hermano", "il fratello", "le frère", "der Bruder", "erkek kardeş", "برادر", "брат") },
      { key: "sister", img: "👧", ...t("sister", "la hermana", "la sorella", "la sœur", "die Schwester", "kız kardeş", "خواهر", "сестра") },
      { key: "friend", img: "🤝", ...t("friend", "el amigo", "l'amico", "l'ami", "der Freund", "arkadaş", "دوست", "друг") },
      { key: "child", img: "👶", ...t("child", "el niño", "il bambino", "l'enfant", "das Kind", "çocuk", "بچه", "ребёнок") },
      { key: "dog", img: "🐶", ...t("dog", "el perro", "il cane", "le chien", "der Hund", "köpek", "سگ", "собака") },
      { key: "cat", img: "🐱", ...t("cat", "el gato", "il gatto", "le chat", "die Katze", "kedi", "گربه", "кошка") }
    ],
    sentences: [
      t("My {mother} is tall", "Mi {madre} es alta", "Mia {madre} è alta", "Ma {mère} est grande", "Meine {Mutter} ist groß", "{Annem} uzun boylu", "{مادرم} قدبلند است", "Моя {мама} высокая"),
      t("I have a {brother}", "Tengo un {hermano}", "Ho un {fratello}", "J'ai un {frère}", "Ich habe einen {Bruder}", "Bir erkek {kardeşim} var", "من یک {برادر} دارم", "У меня есть {брат}"),
      t("The {cat} is black", "El {gato} es negro", "Il {gatto} è nero", "Le {chat} est noir", "Die {Katze} ist schwarz", "{Kedi} siyah", "{گربه} سیاه است", "{Кошка} чёрная"),
      t("He is my {friend}", "Él es mi {amigo}", "Lui è il mio {amico}", "Il est mon {ami}", "Er ist mein {Freund}", "O benim {arkadaşım}", "او {دوست} من است", "Он мой {друг}")
    ],
    dialogs: [
      {
        line: t("What is your name?", "¿Cómo te llamas?", "Come ti chiami?", "Comment tu t'appelles ?", "Wie heißt du?", "Adın ne?", "اسمت چیه؟", "Как тебя зовут?"),
        reply: P.myNameLuca,
        wrong: [P.drinkWater, P.catBlack]
      },
      {
        line: t("Do you have brothers or sisters?", "¿Tienes hermanos?", "Hai fratelli o sorelle?", "Tu as des frères et sœurs ?", "Hast du Geschwister?", "Kardeşin var mı?", "خواهر یا برادر داری؟", "У тебя есть братья или сёстры?"),
        reply: P.haveSister,
        wrong: [P.yesPlease, P.coffeePlease]
      }
    ]
  },
  // ===================== A2 =====================
  {
    id: "town", level: "A2", color: "#C9662B",
    title: t("Around town", "Por la ciudad", "In città", "En ville", "In der Stadt", "Şehirde", "در شهر", "По городу"),
    desc: t("Find your way around the city", "Oriéntate en la ciudad", "Orientati in città", "Se repérer en ville", "Sich in der Stadt zurechtfinden", "Şehirde yolunu bul", "در شهر راهت را پیدا کن", "Ориентируйся в городе"),
    words: [
      { key: "house", img: "🏠", ...t("house", "la casa", "la casa", "la maison", "das Haus", "ev", "خانه", "дом") },
      { key: "school", img: "🏫", ...t("school", "la escuela", "la scuola", "l'école", "die Schule", "okul", "مدرسه", "школа") },
      { key: "car", img: "🚗", ...t("car", "el coche", "la macchina", "la voiture", "das Auto", "araba", "ماشین", "машина") },
      { key: "train", img: "🚆", ...t("train", "el tren", "il treno", "le train", "der Zug", "tren", "قطار", "поезд") },
      { key: "street", img: "🛣️", ...t("street", "la calle", "la strada", "la rue", "die Straße", "sokak", "خیابان", "улица") },
      { key: "shop", img: "🏪", ...t("shop", "la tienda", "il negozio", "le magasin", "das Geschäft", "dükkan", "مغازه", "магазин") },
      { key: "book", img: "📚", ...t("book", "el libro", "il libro", "le livre", "das Buch", "kitap", "کتاب", "книга") },
      { key: "beach", img: "🏖️", ...t("beach", "la playa", "la spiaggia", "la plage", "der Strand", "plaj", "ساحل", "пляж") }
    ],
    sentences: [
      t("The {house} is big", "La {casa} es grande", "La {casa} è grande", "La {maison} est grande", "Das {Haus} ist groß", "{Ev} büyük", "{خانه} بزرگ است", "{Дом} большой"),
      t("Where is the {school}?", "¿Dónde está la {escuela}?", "Dov'è la {scuola}?", "Où est l'{école} ?", "Wo ist die {Schule}?", "{Okul} nerede?", "{مدرسه} کجاست؟", "Где {школа}?"),
      t("I take the {train}", "Tomo el {tren}", "Prendo il {treno}", "Je prends le {train}", "Ich nehme den {Zug}", "{Trene} biniyorum", "من سوار {قطار} می‌شوم", "Я еду на {поезде}"),
      t("I read a {book}", "Leo un {libro}", "Leggo un {libro}", "Je lis un {livre}", "Ich lese ein {Buch}", "Bir {kitap} okuyorum", "من یک {کتاب} می‌خوانم", "Я читаю {книгу}")
    ],
    dialogs: [
      {
        line: t("Excuse me, where is the station?", "Perdone, ¿dónde está la estación?", "Scusi, dov'è la stazione?", "Excusez-moi, où est la gare ?", "Entschuldigung, wo ist der Bahnhof?", "Affedersiniz, istasyon nerede?", "ببخشید، ایستگاه کجاست؟", "Извините, где вокзал?"),
        reply: P.onLeft,
        wrong: [P.myNameLuca, P.eatApple]
      },
      {
        line: t("Is the shop open?", "¿La tienda está abierta?", "Il negozio è aperto?", "Le magasin est ouvert ?", "Ist das Geschäft offen?", "Dükkan açık mı?", "مغازه باز است؟", "Магазин открыт?"),
        reply: P.closed,
        wrong: [P.goodNight, P.haveBrother]
      }
    ]
  },
  {
    id: "daily", level: "A2", color: "#B5651D",
    title: t("Daily life", "Vida diaria", "Vita quotidiana", "La vie quotidienne", "Alltag", "Günlük hayat", "زندگی روزمره", "Повседневная жизнь"),
    desc: t("Talk about your day and your plans", "Habla de tu día y tus planes", "Parla della tua giornata e dei tuoi piani", "Parler de ta journée et de tes projets", "Über deinen Tag und deine Pläne sprechen", "Günün ve planların hakkında konuş", "درباره روز و برنامه‌هایت حرف بزن", "Расскажи о своём дне и планах"),
    words: [
      { key: "today", img: "📅", ...t("today", "hoy", "oggi", "aujourd'hui", "heute", "bugün", "امروز", "сегодня") },
      { key: "tomorrow", ...t("tomorrow", "mañana", "domani", "demain", "morgen", "yarın", "فردا", "завтра") },
      { key: "morning", img: "🌄", ...t("morning", "la mañana", "la mattina", "le matin", "der Morgen", "sabah", "صبح", "утро") },
      { key: "night", img: "🌃", ...t("night", "la noche", "la notte", "la nuit", "die Nacht", "gece", "شب", "ночь") },
      { key: "work", img: "💼", ...t("work", "el trabajo", "il lavoro", "le travail", "die Arbeit", "iş", "کار", "работа") },
      { key: "sleep", img: "😴", ...t("to sleep", "dormir", "dormire", "dormir", "schlafen", "uyumak", "خوابیدن", "спать") },
      { key: "eat", img: "🍽️", ...t("to eat", "comer", "mangiare", "manger", "essen", "yemek", "خوردن", "есть") },
      { key: "go", img: "🚶", ...t("to go", "ir", "andare", "aller", "gehen", "gitmek", "رفتن", "идти") }
    ],
    sentences: [
      t("Today I go to {work}", "Hoy voy al {trabajo}", "Oggi vado al {lavoro}", "Aujourd'hui je vais au {travail}", "Heute gehe ich zur {Arbeit}", "Bugün {işe} gidiyorum", "امروز سر {کار} می‌روم", "Сегодня я иду на {работу}"),
      t("I sleep at {night}", "Duermo por la {noche}", "Dormo di {notte}", "Je dors la {nuit}", "Ich schlafe in der {Nacht}", "{Gece} uyurum", "من {شب} می‌خوابم", "Я сплю {ночью}"),
      t("{Tomorrow} we eat together", "{Mañana} comemos juntos", "{Domani} mangiamo insieme", "{Demain} nous mangeons ensemble", "{Morgen} essen wir zusammen", "{Yarın} birlikte yemek yiyoruz", "{فردا} با هم غذا می‌خوریم", "{Завтра} мы едим вместе"),
      t("I get up early in the {morning}", "Me levanto temprano por la {mañana}", "Mi alzo presto la {mattina}", "Je me lève tôt le {matin}", "Ich stehe am {Morgen} früh auf", "{Sabah} erken kalkarım", "من {صبح} زود بیدار می‌شوم", "Я встаю рано {утром}")
    ],
    dialogs: [
      {
        line: t("What time do you get up?", "¿A qué hora te levantas?", "A che ora ti alzi?", "À quelle heure tu te lèves ?", "Wann stehst du auf?", "Kaçta kalkarsın?", "ساعت چند بیدار می‌شوی؟", "Во сколько ты встаёшь?"),
        reply: t("At seven o'clock.", "A las siete.", "Alle sette.", "À sept heures.", "Um sieben Uhr.", "Saat yedide.", "ساعت هفت.", "В семь часов."),
        wrong: [P.houseBig, P.yesThanks]
      },
      {
        line: t("What are you doing tomorrow?", "¿Qué haces mañana?", "Cosa fai domani?", "Qu'est-ce que tu fais demain ?", "Was machst du morgen?", "Yarın ne yapıyorsun?", "فردا چه کار می‌کنی؟", "Что ты делаешь завтра?"),
        reply: P.beach,
        wrong: [P.myNameLuca, P.catBlack]
      }
    ]
  },
  {
    id: "travel", level: "A2", color: "#A0522D",
    title: t("Travel", "Viajes", "Viaggi", "Voyages", "Reisen", "Seyahat", "سفر", "Путешествия"),
    desc: t("Tickets, hotels and the airport", "Billetes, hoteles y el aeropuerto", "Biglietti, hotel e aeroporto", "Billets, hôtels et aéroport", "Fahrkarten, Hotels und der Flughafen", "Biletler, oteller ve havalimanı", "بلیت، هتل و فرودگاه", "Билеты, гостиницы и аэропорт"),
    words: [
      { key: "hotel", img: "🏨", ...t("hotel", "el hotel", "l'hotel", "l'hôtel", "das Hotel", "otel", "هتل", "гостиница") },
      { key: "ticket", img: "🎫", ...t("ticket", "el billete", "il biglietto", "le billet", "die Fahrkarte", "bilet", "بلیت", "билет") },
      { key: "airport", img: "✈️", ...t("airport", "el aeropuerto", "l'aeroporto", "l'aéroport", "der Flughafen", "havalimanı", "فرودگاه", "аэропорт") },
      { key: "room", img: "🛏️", ...t("room", "la habitación", "la camera", "la chambre", "das Zimmer", "oda", "اتاق", "номер") },
      { key: "passport", img: "🛂", ...t("passport", "el pasaporte", "il passaporto", "le passeport", "der Reisepass", "pasaport", "گذرنامه", "паспорт") },
      { key: "suitcase", img: "🧳", ...t("suitcase", "la maleta", "la valigia", "la valise", "der Koffer", "bavul", "چمدان", "чемодан") },
      { key: "map", img: "🗺️", ...t("map", "el mapa", "la mappa", "la carte", "die Karte", "harita", "نقشه", "карта") },
      { key: "money", img: "💶", ...t("money", "el dinero", "i soldi", "l'argent", "das Geld", "para", "پول", "деньги") }
    ],
    sentences: [
      t("I would like a {room}", "Quisiera una {habitación}", "Vorrei una {camera}", "Je voudrais une {chambre}", "Ich möchte ein {Zimmer}", "Bir {oda} istiyorum", "یک {اتاق} می‌خواهم", "Я хотел бы {номер}"),
      t("Where is my {suitcase}?", "¿Dónde está mi {maleta}?", "Dov'è la mia {valigia}?", "Où est ma {valise} ?", "Wo ist mein {Koffer}?", "{Bavulum} nerede?", "{چمدان} من کجاست؟", "Где мой {чемодан}?"),
      t("A {ticket} to Rome please", "Un {billete} a Roma por favor", "Un {biglietto} per Roma per favore", "Un {billet} pour Rome s'il vous plaît", "Eine {Fahrkarte} nach Rom bitte", "Roma'ya bir {bilet} lütfen", "یک {بلیت} به رم لطفاً", "Один {билет} до Рима, пожалуйста"),
      t("The {airport} is far", "El {aeropuerto} está lejos", "L'{aeroporto} è lontano", "L'{aéroport} est loin", "Der {Flughafen} ist weit weg", "{Havalimanı} uzak", "{فرودگاه} دور است", "{Аэропорт} далеко")
    ],
    dialogs: [
      {
        line: t("Your passport, please.", "Su pasaporte, por favor.", "Il passaporto, per favore.", "Votre passeport, s'il vous plaît.", "Ihren Reisepass, bitte.", "Pasaportunuz, lütfen.", "گذرنامه‌تان، لطفاً.", "Ваш паспорт, пожалуйста."),
        reply: P.hereYouAre,
        wrong: [P.sleepNight, P.closed]
      },
      {
        line: t("How many nights?", "¿Cuántas noches?", "Quante notti?", "Combien de nuits ?", "Wie viele Nächte?", "Kaç gece?", "چند شب؟", "Сколько ночей?"),
        reply: P.threeNights,
        wrong: [P.takeTrain, P.morningAnna]
      }
    ]
  },
  // ===================== B1 =====================
  {
    id: "work", level: "B1", color: "#C0582F",
    title: t("Work & studies", "Trabajo y estudios", "Lavoro e studio", "Travail et études", "Arbeit und Studium", "İş ve eğitim", "کار و تحصیل", "Работа и учёба"),
    desc: t("Talk about your job, studies and plans", "Habla de tu trabajo, tus estudios y tus planes", "Parla del tuo lavoro, dei tuoi studi e dei tuoi progetti", "Parler de ton travail, de tes études et de tes projets", "Über Beruf, Studium und Pläne sprechen", "İşin, eğitimin ve planların hakkında konuş", "درباره شغل، تحصیل و برنامه‌هایت صحبت کن", "Расскажи о работе, учёбе и планах"),
    words: [
      { key: "meeting", img: "🗓️", ...t("meeting", "la reunión", "la riunione", "la réunion", "die Besprechung", "toplantı", "جلسه", "встреча") },
      { key: "colleague", img: "🧑‍💼", ...t("colleague", "el colega", "il collega", "le collègue", "der Kollege", "iş arkadaşı", "همکار", "коллега") },
      { key: "salary", img: "💰", ...t("salary", "el sueldo", "lo stipendio", "le salaire", "das Gehalt", "maaş", "حقوق", "зарплата") },
      { key: "experience", ...t("experience", "la experiencia", "l'esperienza", "l'expérience", "die Erfahrung", "deneyim", "تجربه", "опыт") },
      { key: "university", img: "🎓", ...t("university", "la universidad", "l'università", "l'université", "die Universität", "üniversite", "دانشگاه", "университет") },
      { key: "exam", img: "📝", ...t("exam", "el examen", "l'esame", "l'examen", "die Prüfung", "sınav", "امتحان", "экзамен") },
      { key: "company", img: "🏢", ...t("company", "la empresa", "l'azienda", "l'entreprise", "die Firma", "şirket", "شرکت", "компания") },
      { key: "apply", ...t("to apply", "solicitar", "candidarsi", "postuler", "sich bewerben", "başvurmak", "درخواست دادن", "подавать заявку") }
    ],
    sentences: [
      t("I have been working at this {company} for three years", "Trabajo en esta {empresa} desde hace tres años", "Lavoro in questa {azienda} da tre anni", "Je travaille dans cette {entreprise} depuis trois ans", "Ich arbeite seit drei Jahren in dieser {Firma}", "Üç yıldır bu {şirkette} çalışıyorum", "سه سال است که در این {شرکت} کار می‌کنم", "Я работаю в этой {компании} уже три года"),
      t("If I pass the {exam}, I will go to university", "Si apruebo el {examen}, iré a la universidad", "Se supero l'{esame}, andrò all'università", "Si je réussis l'{examen}, j'irai à l'université", "Wenn ich die {Prüfung} bestehe, gehe ich zur Universität", "{Sınavı} geçersem üniversiteye gideceğim", "اگر در {امتحان} قبول شوم به دانشگاه می‌روم", "Если я сдам {экзамен}, я поступлю в университет"),
      t("The {meeting} was cancelled because the boss was ill", "La {reunión} se canceló porque el jefe estaba enfermo", "La {riunione} è stata annullata perché il capo era malato", "La {réunion} a été annulée parce que le patron était malade", "Die {Besprechung} wurde abgesagt, weil der Chef krank war", "Patron hasta olduğu için {toplantı} iptal edildi", "{جلسه} لغو شد چون رئیس مریض بود", "{Встречу} отменили, потому что начальник заболел"),
      t("I want to apply for a job with a better {salary}", "Quiero solicitar un trabajo con un {sueldo} mejor", "Voglio candidarmi per un lavoro con uno {stipendio} migliore", "Je veux postuler à un emploi avec un meilleur {salaire}", "Ich möchte mich auf eine Stelle mit einem besseren {Gehalt} bewerben", "Daha iyi {maaşlı} bir işe başvurmak istiyorum", "می‌خواهم برای کاری با {حقوق} بهتر درخواست بدهم", "Я хочу устроиться на работу с более высокой {зарплатой}")
    ],
    dialogs: [
      {
        line: t("Why do you want to work with us?", "¿Por qué quiere trabajar con nosotros?", "Perché vuole lavorare con noi?", "Pourquoi voulez-vous travailler avec nous ?", "Warum möchten Sie bei uns arbeiten?", "Neden bizimle çalışmak istiyorsunuz?", "چرا می‌خواهید با ما کار کنید؟", "Почему вы хотите работать у нас?"),
        reply: t("Because I have experience and I like your projects.", "Porque tengo experiencia y me gustan sus proyectos.", "Perché ho esperienza e mi piacciono i vostri progetti.", "Parce que j'ai de l'expérience et que j'aime vos projets.", "Weil ich Erfahrung habe und mir Ihre Projekte gefallen.", "Çünkü deneyimim var ve projelerinizi beğeniyorum.", "چون تجربه دارم و پروژه‌هایتان را دوست دارم.", "Потому что у меня есть опыт и мне нравятся ваши проекты."),
        wrong: [P.trainLate, P.haveSister]
      },
      {
        line: t("How did your exam go?", "¿Qué tal te fue el examen?", "Com'è andato l'esame?", "Comment s'est passé ton examen ?", "Wie ist deine Prüfung gelaufen?", "Sınavın nasıl geçti?", "امتحانت چطور بود؟", "Как прошёл твой экзамен?"),
        reply: P.better,
        wrong: [P.threeNights, P.onLeft]
      }
    ]
  },
  {
    id: "health", level: "B1", color: "#AD4B2C",
    title: t("Health & feelings", "Salud y emociones", "Salute ed emozioni", "Santé et émotions", "Gesundheit und Gefühle", "Sağlık ve duygular", "سلامت و احساسات", "Здоровье и чувства"),
    desc: t("Explain how you feel and visit the doctor", "Explica cómo te sientes y ve al médico", "Spiega come ti senti e vai dal medico", "Expliquer ce que tu ressens et aller chez le médecin", "Sagen, wie es dir geht, und zum Arzt gehen", "Nasıl hissettiğini anlat ve doktora git", "بگو چه حسی داری و پیش دکتر برو", "Объясни, как ты себя чувствуешь, и сходи к врачу"),
    words: [
      { key: "doctor", img: "🩺", ...t("doctor", "el médico", "il medico", "le médecin", "der Arzt", "doktor", "دکتر", "врач") },
      { key: "medicine", img: "💊", ...t("medicine", "la medicina", "la medicina", "le médicament", "das Medikament", "ilaç", "دارو", "лекарство") },
      { key: "headache", img: "🤕", ...t("headache", "el dolor de cabeza", "il mal di testa", "le mal de tête", "die Kopfschmerzen", "baş ağrısı", "سردرد", "головная боль") },
      { key: "appointment", img: "📆", ...t("appointment", "la cita", "l'appuntamento", "le rendez-vous", "der Termin", "randevu", "نوبت", "запись к врачу") },
      { key: "worried", img: "😟", ...t("worried", "preocupado", "preoccupato", "inquiet", "besorgt", "endişeli", "نگران", "обеспокоенный") },
      { key: "proud", ...t("proud", "orgulloso", "orgoglioso", "fier", "stolz", "gururlu", "مفتخر", "гордый") },
      { key: "stress", img: "😫", ...t("stress", "el estrés", "lo stress", "le stress", "der Stress", "stres", "استرس", "стресс") },
      { key: "feel", ...t("to feel", "sentirse", "sentirsi", "se sentir", "sich fühlen", "hissetmek", "احساس کردن", "чувствовать") }
    ],
    sentences: [
      t("I have had a {headache} since yesterday", "Tengo dolor de {cabeza} desde ayer", "Ho mal di {testa} da ieri", "J'ai mal à la {tête} depuis hier", "Ich habe seit gestern {Kopfschmerzen}", "Dünden beri {başım} ağrıyor", "از دیروز {سردرد} دارم", "У меня {болит} голова со вчерашнего дня"),
      t("The {doctor} told me to rest for a few days", "El {médico} me dijo que descansara unos días", "Il {medico} mi ha detto di riposare per qualche giorno", "Le {médecin} m'a dit de me reposer quelques jours", "Der {Arzt} hat mir gesagt, ich soll mich ein paar Tage ausruhen", "{Doktor} birkaç gün dinlenmemi söyledi", "{دکتر} به من گفت چند روز استراحت کنم", "{Врач} сказал мне отдохнуть несколько дней"),
      t("I feel {worried} when I have too much work", "Me siento {preocupado} cuando tengo demasiado trabajo", "Mi sento {preoccupato} quando ho troppo lavoro", "Je me sens {inquiet} quand j'ai trop de travail", "Ich fühle mich {besorgt}, wenn ich zu viel Arbeit habe", "Çok fazla işim olduğunda kendimi {endişeli} hissediyorum", "وقتی کار زیادی دارم {نگران} می‌شوم", "Я {волнуюсь}, когда у меня слишком много работы"),
      t("You should take this {medicine} twice a day", "Deberías tomar esta {medicina} dos veces al día", "Dovresti prendere questa {medicina} due volte al giorno", "Tu devrais prendre ce {médicament} deux fois par jour", "Du solltest dieses {Medikament} zweimal am Tag nehmen", "Bu {ilacı} günde iki kez almalısın", "باید این {دارو} را روزی دو بار بخوری", "Тебе нужно принимать это {лекарство} два раза в день")
    ],
    dialogs: [
      {
        line: t("What's wrong? You look tired.", "¿Qué te pasa? Pareces cansado.", "Cosa c'è? Sembri stanco.", "Qu'est-ce qui ne va pas ? Tu as l'air fatigué.", "Was ist los? Du siehst müde aus.", "Ne oldu? Yorgun görünüyorsun.", "چی شده؟ خسته به نظر می‌رسی.", "Что случилось? Ты выглядишь усталым."),
        reply: P.stress,
        wrong: [P.beach, P.hereYouAre]
      },
      {
        line: P.appointment,
        reply: P.tuesday,
        wrong: [P.better, P.coffeePlease]
      }
    ]
  },
  // ===================== B2 =====================
  {
    id: "society", level: "B2", color: "#B8612A",
    title: t("Opinions & society", "Opiniones y sociedad", "Opinioni e società", "Opinions et société", "Meinungen und Gesellschaft", "Görüşler ve toplum", "نظرها و جامعه", "Мнения и общество"),
    desc: t("Give your opinion and discuss big topics", "Da tu opinión y debate grandes temas", "Esprimi la tua opinione e discuti grandi temi", "Donner ton avis et débattre de grands sujets", "Deine Meinung sagen und große Themen diskutieren", "Fikrini söyle ve büyük konuları tartış", "نظرت را بگو و درباره موضوعات مهم بحث کن", "Высказывай мнение и обсуждай важные темы"),
    words: [
      { key: "environment", img: "🌳", ...t("environment", "el medio ambiente", "l'ambiente", "l'environnement", "die Umwelt", "çevre", "محیط زیست", "окружающая среда") },
      { key: "opinion", img: "💭", ...t("opinion", "la opinión", "l'opinione", "l'opinion", "die Meinung", "görüş", "نظر", "мнение") },
      { key: "advantage", img: "➕", ...t("advantage", "la ventaja", "il vantaggio", "l'avantage", "der Vorteil", "avantaj", "مزیت", "преимущество") },
      { key: "disadvantage", img: "➖", ...t("disadvantage", "la desventaja", "lo svantaggio", "l'inconvénient", "der Nachteil", "dezavantaj", "عیب", "недостаток") },
      { key: "government", img: "🏛️", ...t("government", "el gobierno", "il governo", "le gouvernement", "die Regierung", "hükümet", "دولت", "правительство") },
      { key: "law", img: "⚖️", ...t("law", "la ley", "la legge", "la loi", "das Gesetz", "yasa", "قانون", "закон") },
      { key: "agree", ...t("to agree", "estar de acuerdo", "essere d'accordo", "être d'accord", "zustimmen", "katılmak", "موافق بودن", "соглашаться") },
      { key: "pollution", img: "🏭", ...t("pollution", "la contaminación", "l'inquinamento", "la pollution", "die Umweltverschmutzung", "kirlilik", "آلودگی", "загрязнение") }
    ],
    sentences: [
      t("In my {opinion}, the government should do more to protect the environment", "En mi {opinión}, el gobierno debería hacer más para proteger el medio ambiente", "Secondo la mia {opinione}, il governo dovrebbe fare di più per proteggere l'ambiente", "À mon {avis}, le gouvernement devrait faire plus pour protéger l'environnement", "Meiner {Meinung} nach sollte die Regierung mehr für die Umwelt tun", "{Bana} göre hükümet çevreyi korumak için daha fazlasını yapmalı", "به {نظر} من، دولت باید برای حفاظت از محیط زیست بیشتر تلاش کند", "По моему {мнению}, правительство должно делать больше для защиты окружающей среды"),
      t("Although it has many {advantages}, the new law is unpopular", "Aunque tiene muchas {ventajas}, la nueva ley es impopular", "Anche se ha molti {vantaggi}, la nuova legge è impopolare", "Bien qu'elle ait de nombreux {avantages}, la nouvelle loi est impopulaire", "Obwohl es viele {Vorteile} hat, ist das neue Gesetz unbeliebt", "Birçok {avantajı} olmasına rağmen yeni yasa sevilmiyor", "با اینکه {مزایای} زیادی دارد، قانون جدید محبوب نیست", "Хотя у нового закона много {преимуществ}, он непопулярен"),
      t("I don't agree that {pollution} is only the problem of big cities", "No estoy de acuerdo en que la {contaminación} sea solo un problema de las grandes ciudades", "Non sono d'accordo che l'{inquinamento} sia solo un problema delle grandi città", "Je ne suis pas d'accord pour dire que la {pollution} est seulement le problème des grandes villes", "Ich stimme nicht zu, dass {Umweltverschmutzung} nur ein Problem der Großstädte ist", "{Kirliliğin} sadece büyük şehirlerin sorunu olduğuna katılmıyorum", "موافق نیستم که {آلودگی} فقط مشکل شهرهای بزرگ است", "Я не согласен, что {загрязнение} — проблема только больших городов"),
      t("If the {law} had been changed earlier, fewer people would have suffered", "Si la {ley} se hubiera cambiado antes, menos personas habrían sufrido", "Se la {legge} fosse stata cambiata prima, meno persone avrebbero sofferto", "Si la {loi} avait été changée plus tôt, moins de gens auraient souffert", "Wenn das {Gesetz} früher geändert worden wäre, hätten weniger Menschen gelitten", "{Yasa} daha önce değiştirilseydi daha az insan acı çekerdi", "اگر {قانون} زودتر تغییر کرده بود، آدم‌های کمتری آسیب می‌دیدند", "Если бы {закон} изменили раньше, пострадало бы меньше людей")
    ],
    dialogs: [
      {
        line: t("Do you think working from home is a good idea?", "¿Crees que trabajar desde casa es una buena idea?", "Pensi che lavorare da casa sia una buona idea?", "Tu penses que le télétravail est une bonne idée ?", "Findest du, dass Homeoffice eine gute Idee ist?", "Evden çalışmanın iyi bir fikir olduğunu düşünüyor musun?", "فکر می‌کنی دورکاری ایده خوبی است؟", "Как ты думаешь, работать из дома — хорошая идея?"),
        reply: P.depends,
        wrong: [P.tuesday, P.threeNights]
      },
      {
        line: t("Many people say that social media is dangerous.", "Mucha gente dice que las redes sociales son peligrosas.", "Molte persone dicono che i social media sono pericolosi.", "Beaucoup de gens disent que les réseaux sociaux sont dangereux.", "Viele Leute sagen, dass soziale Medien gefährlich sind.", "Birçok insan sosyal medyanın tehlikeli olduğunu söylüyor.", "خیلی‌ها می‌گویند شبکه‌های اجتماعی خطرناک‌اند.", "Многие говорят, что социальные сети опасны."),
        reply: t("I partly agree, but it also has clear advantages.", "Estoy en parte de acuerdo, pero también tiene ventajas claras.", "Sono in parte d'accordo, ma ha anche dei vantaggi evidenti.", "Je suis en partie d'accord, mais ça a aussi des avantages évidents.", "Ich stimme teilweise zu, aber sie haben auch klare Vorteile.", "Kısmen katılıyorum ama bariz avantajları da var.", "تا حدی موافقم، اما مزایای روشنی هم دارد.", "Отчасти согласен, но у них есть и явные преимущества."),
        wrong: [P.stress, P.better]
      }
    ]
  },
  {
    id: "science", level: "B2", color: "#9E4E2A",
    title: t("Science & technology", "Ciencia y tecnología", "Scienza e tecnologia", "Science et technologie", "Wissenschaft und Technik", "Bilim ve teknoloji", "علم و فناوری", "Наука и техника"),
    desc: t("Discuss research, inventions and the future", "Habla de investigación, inventos y el futuro", "Parla di ricerca, invenzioni e futuro", "Parler de recherche, d'inventions et d'avenir", "Über Forschung, Erfindungen und die Zukunft sprechen", "Araştırma, icatlar ve gelecek hakkında konuş", "درباره پژوهش، اختراع‌ها و آینده صحبت کن", "Обсуждай исследования, изобретения и будущее"),
    words: [
      { key: "research", img: "🔬", ...t("research", "la investigación", "la ricerca", "la recherche", "die Forschung", "araştırma", "پژوهش", "исследование") },
      { key: "device", img: "📱", ...t("device", "el dispositivo", "il dispositivo", "l'appareil", "das Gerät", "cihaz", "دستگاه", "устройство") },
      { key: "invention", img: "💡", ...t("invention", "el invento", "l'invenzione", "l'invention", "die Erfindung", "icat", "اختراع", "изобретение") },
      { key: "data", img: "📈", ...t("data", "los datos", "i dati", "les données", "die Daten", "veri", "داده‌ها", "данные") },
      { key: "scientist", img: "🧑‍🔬", ...t("scientist", "el científico", "lo scienziato", "le scientifique", "der Wissenschaftler", "bilim insanı", "دانشمند", "учёный") },
      { key: "improve", ...t("to improve", "mejorar", "migliorare", "améliorer", "verbessern", "geliştirmek", "بهبود دادن", "улучшать") },
      { key: "energy", img: "⚡", ...t("energy", "la energía", "l'energia", "l'énergie", "die Energie", "enerji", "انرژی", "энергия") },
      { key: "future", img: "🔮", ...t("future", "el futuro", "il futuro", "l'avenir", "die Zukunft", "gelecek", "آینده", "будущее") }
    ],
    sentences: [
      t("Scientists have found a way to store solar {energy} more efficiently", "Los científicos han encontrado una forma de almacenar la {energía} solar de manera más eficiente", "Gli scienziati hanno trovato un modo per immagazzinare l'{energia} solare in modo più efficiente", "Les scientifiques ont trouvé un moyen de stocker l'{énergie} solaire plus efficacement", "Wissenschaftler haben einen Weg gefunden, die {Energie} der Sonne effizienter zu speichern", "Bilim insanları güneş {enerjisini} daha verimli depolamanın bir yolunu buldu", "دانشمندان راهی برای ذخیره کارآمدتر {انرژی} خورشیدی پیدا کرده‌اند", "Учёные нашли способ эффективнее хранить солнечную {энергию}"),
      t("This {device} collects data that helps doctors make decisions", "Este {dispositivo} recoge datos que ayudan a los médicos a tomar decisiones", "Questo {dispositivo} raccoglie dati che aiutano i medici a prendere decisioni", "Cet {appareil} recueille des données qui aident les médecins à prendre des décisions", "Dieses {Gerät} sammelt Daten, die Ärzten helfen, Entscheidungen zu treffen", "Bu {cihaz} doktorların karar vermesine yardımcı olan veriler topluyor", "این {دستگاه} داده‌هایی جمع می‌کند که به پزشکان در تصمیم‌گیری کمک می‌کند", "Это {устройство} собирает данные, которые помогают врачам принимать решения"),
      t("The {research} is being funded by a private company", "La {investigación} está siendo financiada por una empresa privada", "La {ricerca} viene finanziata da un'azienda privata", "La {recherche} est financée par une entreprise privée", "Die {Forschung} wird von einem privaten Unternehmen finanziert", "{Araştırma} özel bir şirket tarafından finanse ediliyor", "این {پژوهش} توسط یک شرکت خصوصی تأمین مالی می‌شود", "{Исследование} финансирует частная компания"),
      t("No one knows how artificial intelligence will change the {future}", "Nadie sabe cómo la inteligencia artificial cambiará el {futuro}", "Nessuno sa come l'intelligenza artificiale cambierà il {futuro}", "Personne ne sait comment l'intelligence artificielle changera l'{avenir}", "Niemand weiß, wie künstliche Intelligenz die {Zukunft} verändern wird", "Yapay zekânın {geleceği} nasıl değiştireceğini kimse bilmiyor", "هیچ‌کس نمی‌داند هوش مصنوعی چگونه {آینده} را تغییر خواهد داد", "Никто не знает, как искусственный интеллект изменит {будущее}")
    ],
    dialogs: [
      {
        line: t("What do you think is the most important invention?", "¿Cuál crees que es el invento más importante?", "Secondo te, qual è l'invenzione più importante?", "Selon toi, quelle est l'invention la plus importante ?", "Was ist deiner Meinung nach die wichtigste Erfindung?", "Sence en önemli icat hangisi?", "به نظرت مهم‌ترین اختراع چیست؟", "Какое изобретение, по-твоему, самое важное?"),
        reply: P.internet,
        wrong: [P.depends, P.tuesday]
      },
      {
        line: t("Could this technology be used to improve healthcare?", "¿Se podría usar esta tecnología para mejorar la sanidad?", "Questa tecnologia potrebbe essere usata per migliorare la sanità?", "Cette technologie pourrait-elle servir à améliorer les soins de santé ?", "Könnte diese Technologie genutzt werden, um das Gesundheitswesen zu verbessern?", "Bu teknoloji sağlık hizmetlerini geliştirmek için kullanılabilir mi?", "آیا می‌شود از این فناوری برای بهبود خدمات درمانی استفاده کرد؟", "Можно ли использовать эту технологию для улучшения здравоохранения?"),
        reply: P.provided,
        wrong: [P.trainLate, P.appointment]
      }
    ]
  },
  // ===================== C1 =====================
  {
    id: "debate", level: "C1", color: "#B34A30",
    title: t("Debate & persuasion", "Debate y persuasión", "Dibattito e persuasione", "Débat et persuasion", "Debatte und Überzeugung", "Tartışma ve ikna", "مناظره و متقاعدسازی", "Дебаты и убеждение"),
    desc: t("Argue a point with nuance and precision", "Defiende una postura con matices y precisión", "Sostieni una tesi con sfumature e precisione", "Défendre un point de vue avec nuance et précision", "Einen Standpunkt differenziert und präzise vertreten", "Bir görüşü incelikle ve net biçimde savun", "از دیدگاهی با ظرافت و دقت دفاع کن", "Отстаивай свою точку зрения тонко и точно"),
    words: [
      { key: "nevertheless", ...t("nevertheless", "sin embargo", "tuttavia", "néanmoins", "dennoch", "yine de", "با این حال", "тем не менее") },
      { key: "assumption", ...t("assumption", "la suposición", "il presupposto", "la supposition", "die Annahme", "varsayım", "فرض", "предположение") },
      { key: "evidence", img: "🔍", ...t("evidence", "las pruebas", "le prove", "les preuves", "die Beweise", "kanıt", "شواهد", "доказательства") },
      { key: "acknowledge", ...t("to acknowledge", "reconocer", "riconoscere", "reconnaître", "anerkennen", "kabul etmek", "پذیرفتن", "признавать") },
      { key: "undermine", ...t("to undermine", "socavar", "minare", "saper", "untergraben", "baltalamak", "تضعیف کردن", "подрывать") },
      { key: "reluctant", ...t("reluctant", "reacio", "riluttante", "réticent", "widerwillig", "isteksiz", "بی‌میل", "неохотный") },
      { key: "consequence", ...t("consequence", "la consecuencia", "la conseguenza", "la conséquence", "die Folge", "sonuç", "پیامد", "последствие") },
      { key: "approach", ...t("approach", "el enfoque", "l'approccio", "l'approche", "der Ansatz", "yaklaşım", "رویکرد", "подход") }
    ],
    sentences: [
      t("Nevertheless, we must acknowledge that the {evidence} is incomplete", "Sin embargo, debemos reconocer que las {pruebas} son incompletas", "Tuttavia, dobbiamo riconoscere che le {prove} sono incomplete", "Néanmoins, nous devons reconnaître que les {preuves} sont incomplètes", "Dennoch müssen wir anerkennen, dass die {Beweise} unvollständig sind", "Yine de {kanıtların} eksik olduğunu kabul etmeliyiz", "با این حال، باید بپذیریم که {شواهد} ناقص است", "Тем не менее мы должны признать, что {доказательства} неполны"),
      t("His argument is based on an {assumption} that few experts share", "Su argumento se basa en una {suposición} que pocos expertos comparten", "La sua tesi si basa su un {presupposto} che pochi esperti condividono", "Son argument repose sur une {supposition} que peu d'experts partagent", "Sein Argument beruht auf einer {Annahme}, die nur wenige Experten teilen", "Onun argümanı, çok az uzmanın paylaştığı bir {varsayıma} dayanıyor", "استدلال او بر {فرضی} استوار است که کمتر متخصصی با آن موافق است", "Его аргумент основан на {предположении}, которое разделяют немногие эксперты"),
      t("Such decisions could {undermine} public trust in the long run", "Decisiones así podrían {socavar} la confianza pública a largo plazo", "Decisioni del genere potrebbero {minare} la fiducia pubblica a lungo termine", "De telles décisions pourraient {saper} la confiance du public à long terme", "Solche Entscheidungen könnten das Vertrauen der Öffentlichkeit langfristig {untergraben}", "Bu tür kararlar uzun vadede kamuoyunun güvenini {baltalayabilir}", "چنین تصمیم‌هایی ممکن است در درازمدت اعتماد عمومی را {تضعیف} کند", "Такие решения могут со временем {подорвать} доверие общества"),
      t("The minister was {reluctant} to admit the consequences of the reform", "El ministro se mostró {reacio} a admitir las consecuencias de la reforma", "Il ministro era {riluttante} ad ammettere le conseguenze della riforma", "Le ministre était {réticent} à admettre les conséquences de la réforme", "Der Minister gab die Folgen der Reform nur {widerwillig} zu", "Bakan reformun sonuçlarını kabul etmekte {isteksizdi}", "وزیر {بی‌میل} بود که پیامدهای این اصلاحات را بپذیرد", "Министр {неохотно} признал последствия реформы")
    ],
    dialogs: [
      {
        line: t("Isn't your proposal a bit too expensive?", "¿No es tu propuesta demasiado cara?", "La tua proposta non è un po' troppo costosa?", "Ta proposition n'est-elle pas un peu trop chère ?", "Ist dein Vorschlag nicht etwas zu teuer?", "Teklifin biraz fazla pahalı değil mi?", "پیشنهادت کمی زیادی گران نیست؟", "Ваше предложение не слишком ли дорогое?"),
        reply: P.admittedly,
        wrong: [P.provided, P.internet]
      },
      {
        line: t("So you're saying the study is worthless?", "¿Entonces dices que el estudio no vale nada?", "Quindi stai dicendo che lo studio non vale niente?", "Tu veux dire que l'étude ne vaut rien ?", "Du willst also sagen, dass die Studie wertlos ist?", "Yani çalışmanın değersiz olduğunu mu söylüyorsun?", "یعنی می‌گویی این مطالعه بی‌ارزش است؟", "То есть вы хотите сказать, что исследование ничего не стоит?"),
        reply: P.questioning,
        wrong: [P.depends, P.better]
      }
    ]
  },
  {
    id: "economy", level: "C1", color: "#97442B",
    title: t("Economy & business", "Economía y negocios", "Economia e affari", "Économie et affaires", "Wirtschaft und Unternehmen", "Ekonomi ve iş dünyası", "اقتصاد و کسب‌وکار", "Экономика и бизнес"),
    desc: t("Negotiate, analyse markets and discuss growth", "Negocia, analiza mercados y habla de crecimiento", "Negozia, analizza i mercati e parla di crescita", "Négocier, analyser les marchés et parler de croissance", "Verhandeln, Märkte analysieren und über Wachstum sprechen", "Pazarlık yap, piyasaları analiz et ve büyümeyi tartış", "مذاکره کن، بازارها را تحلیل کن و درباره رشد حرف بزن", "Веди переговоры, анализируй рынки и обсуждай рост"),
    words: [
      { key: "growth", img: "📈", ...t("growth", "el crecimiento", "la crescita", "la croissance", "das Wachstum", "büyüme", "رشد", "рост") },
      { key: "market", img: "💹", ...t("market", "el mercado", "il mercato", "le marché", "der Markt", "piyasa", "بازار", "рынок") },
      { key: "negotiate", ...t("to negotiate", "negociar", "negoziare", "négocier", "verhandeln", "müzakere etmek", "مذاکره کردن", "вести переговоры") },
      { key: "sustainable", img: "♻️", ...t("sustainable", "sostenible", "sostenibile", "durable", "nachhaltig", "sürdürülebilir", "پایدار", "устойчивый") },
      { key: "investment", img: "🏦", ...t("investment", "la inversión", "l'investimento", "l'investissement", "die Investition", "yatırım", "سرمایه‌گذاری", "инвестиция") },
      { key: "debt", img: "💳", ...t("debt", "la deuda", "il debito", "la dette", "die Schulden", "borç", "بدهی", "долг") },
      { key: "inflation", img: "🎈", ...t("inflation", "la inflación", "l'inflazione", "l'inflation", "die Inflation", "enflasyon", "تورم", "инфляция") },
      { key: "competition", ...t("competition", "la competencia", "la concorrenza", "la concurrence", "der Wettbewerb", "rekabet", "رقابت", "конкуренция") }
    ],
    sentences: [
      t("Rising {inflation} has reduced consumers' purchasing power", "El aumento de la {inflación} ha reducido el poder adquisitivo de los consumidores", "L'aumento dell'{inflazione} ha ridotto il potere d'acquisto dei consumatori", "La hausse de l'{inflation} a réduit le pouvoir d'achat des consommateurs", "Die steigende {Inflation} hat die Kaufkraft der Verbraucher verringert", "Artan {enflasyon} tüketicilerin satın alma gücünü azalttı", "افزایش {تورم} قدرت خرید مصرف‌کنندگان را کاهش داده است", "Растущая {инфляция} снизила покупательную способность потребителей"),
      t("The company aims to achieve sustainable {growth} without taking on more debt", "La empresa pretende lograr un {crecimiento} sostenible sin endeudarse más", "L'azienda punta a una {crescita} sostenibile senza indebitarsi ulteriormente", "L'entreprise vise une {croissance} durable sans s'endetter davantage", "Das Unternehmen strebt nachhaltiges {Wachstum} an, ohne weitere Schulden aufzunehmen", "Şirket daha fazla borçlanmadan sürdürülebilir {büyüme} sağlamayı hedefliyor", "این شرکت قصد دارد بدون گرفتن بدهی بیشتر به {رشد} پایدار برسد", "Компания стремится к устойчивому {росту}, не влезая в новые долги"),
      t("Had we negotiated better, the {investment} would have been more profitable", "Si hubiéramos negociado mejor, la {inversión} habría sido más rentable", "Se avessimo negoziato meglio, l'{investimento} sarebbe stato più redditizio", "Si nous avions mieux négocié, l'{investissement} aurait été plus rentable", "Hätten wir besser verhandelt, wäre die {Investition} rentabler gewesen", "Daha iyi pazarlık yapsaydık {yatırım} daha kârlı olurdu", "اگر بهتر مذاکره کرده بودیم، این {سرمایه‌گذاری} سودآورتر می‌شد", "Если бы мы лучше провели переговоры, {инвестиция} была бы выгоднее"),
      t("Fierce competition is forcing small shops out of the {market}", "La feroz competencia está expulsando a las pequeñas tiendas del {mercado}", "La forte concorrenza sta spingendo i piccoli negozi fuori dal {mercato}", "La concurrence acharnée pousse les petits commerces hors du {marché}", "Der harte Wettbewerb drängt kleine Geschäfte aus dem {Markt}", "Kıyasıya rekabet küçük dükkanları {piyasadan} çekilmeye zorluyor", "رقابت شدید مغازه‌های کوچک را از {بازار} بیرون می‌کند", "Жёсткая конкуренция вытесняет маленькие магазины с {рынка}")
    ],
    dialogs: [
      {
        line: t("We can't accept a price this high.", "No podemos aceptar un precio tan alto.", "Non possiamo accettare un prezzo così alto.", "Nous ne pouvons pas accepter un prix aussi élevé.", "Einen so hohen Preis können wir nicht akzeptieren.", "Bu kadar yüksek bir fiyatı kabul edemeyiz.", "نمی‌توانیم چنین قیمت بالایی را بپذیریم.", "Мы не можем согласиться на такую высокую цену."),
        reply: P.discount,
        wrong: [P.questioning, P.tuesday]
      },
      {
        line: t("How do you explain the drop in sales?", "¿Cómo explica la caída de las ventas?", "Come spiega il calo delle vendite?", "Comment expliquez-vous la baisse des ventes ?", "Wie erklären Sie den Umsatzrückgang?", "Satışlardaki düşüşü nasıl açıklıyorsunuz?", "کاهش فروش را چطور توضیح می‌دهید؟", "Как вы объясните падение продаж?"),
        reply: P.inflation,
        wrong: [P.admittedly, P.provided]
      }
    ]
  },
  // ===================== C2 =====================
  {
    id: "precise", level: "C2", color: "#A34330",
    title: t("Precise & formal language", "Lenguaje preciso y formal", "Linguaggio preciso e formale", "Langage précis et soutenu", "Präzise und gehobene Sprache", "Kesin ve resmi dil", "زبان دقیق و رسمی", "Точный и официальный язык"),
    desc: t("Master subtle vocabulary and complex structures", "Domina un vocabulario sutil y estructuras complejas", "Padroneggia un lessico sottile e strutture complesse", "Maîtriser un vocabulaire subtil et des structures complexes", "Feinen Wortschatz und komplexe Strukturen beherrschen", "İnce kelimeleri ve karmaşık yapıları ustalıkla kullan", "بر واژگان ظریف و ساختارهای پیچیده مسلط شو", "Освой тонкую лексику и сложные конструкции"),
    words: [
      { key: "ubiquitous", ...t("ubiquitous", "omnipresente", "onnipresente", "omniprésent", "allgegenwärtig", "yaygın", "فراگیر", "вездесущий") },
      { key: "exacerbate", ...t("to exacerbate", "agravar", "aggravare", "aggraver", "verschärfen", "kötüleştirmek", "تشدید کردن", "усугублять") },
      { key: "unprecedented", ...t("unprecedented", "sin precedentes", "senza precedenti", "sans précédent", "beispiellos", "eşi görülmemiş", "بی‌سابقه", "беспрецедентный") },
      { key: "ambiguity", ...t("ambiguity", "la ambigüedad", "l'ambiguità", "l'ambiguïté", "die Mehrdeutigkeit", "belirsizlik", "ابهام", "двусмысленность") },
      { key: "scrutinise", img: "🔎", ...t("to scrutinise", "escudriñar", "scrutare", "scruter", "durchleuchten", "incelemek", "موشکافی کردن", "тщательно изучать") },
      { key: "inherent", ...t("inherent", "inherente", "intrinseco", "inhérent", "inhärent", "doğasında olan", "ذاتی", "присущий") },
      { key: "mitigate", ...t("to mitigate", "mitigar", "mitigare", "atténuer", "abmildern", "hafifletmek", "کاهش دادن", "смягчать") },
      { key: "discrepancy", ...t("discrepancy", "la discrepancia", "la discrepanza", "l'écart", "die Diskrepanz", "tutarsızlık", "مغایرت", "расхождение") }
    ],
    sentences: [
      t("Smartphones have become {ubiquitous}, which exacerbates our dependence on technology", "Los móviles se han vuelto {omnipresentes}, lo que agrava nuestra dependencia de la tecnología", "Gli smartphone sono diventati {onnipresenti}, il che aggrava la nostra dipendenza dalla tecnologia", "Les smartphones sont devenus {omniprésents}, ce qui aggrave notre dépendance à la technologie", "Smartphones sind {allgegenwärtig} geworden, was unsere Abhängigkeit von der Technik verschärft", "Akıllı telefonlar {yaygınlaştı} ve bu, teknolojiye bağımlılığımızı kötüleştiriyor", "گوشی‌های هوشمند {فراگیر} شده‌اند و این وابستگی ما به فناوری را تشدید می‌کند", "Смартфоны стали {вездесущими}, что усиливает нашу зависимость от технологий"),
      t("Were it not for this {ambiguity}, the contract would be perfectly valid", "De no ser por esta {ambigüedad}, el contrato sería perfectamente válido", "Se non fosse per questa {ambiguità}, il contratto sarebbe perfettamente valido", "N'était cette {ambiguïté}, le contrat serait parfaitement valable", "Wäre diese {Mehrdeutigkeit} nicht, wäre der Vertrag völlig gültig", "Bu {belirsizlik} olmasaydı sözleşme tamamen geçerli olurdu", "اگر این {ابهام} نبود، قرارداد کاملاً معتبر بود", "Если бы не эта {двусмысленность}, договор был бы полностью действительным"),
      t("The committee will scrutinise every {discrepancy} in the report", "El comité escudriñará cada {discrepancia} del informe", "Il comitato scruterà ogni {discrepanza} nel rapporto", "Le comité scrutera chaque {écart} du rapport", "Der Ausschuss wird jede {Diskrepanz} im Bericht durchleuchten", "Komite rapordaki her {tutarsızlığı} inceleyecek", "کمیته تک‌تک {مغایرت‌های} گزارش را موشکافی خواهد کرد", "Комиссия тщательно изучит каждое {расхождение} в отчёте"),
      t("The crisis reached an {unprecedented} scale, and nothing could mitigate its effects", "La crisis alcanzó una magnitud sin {precedentes}, y nada pudo mitigar sus efectos", "La crisi raggiunse una portata senza {precedenti}, e nulla poté mitigarne gli effetti", "La crise atteignit une ampleur sans {précédent}, et rien ne put en atténuer les effets", "Die Krise erreichte ein {beispielloses} Ausmaß, und nichts konnte ihre Folgen abmildern", "Kriz {eşi} görülmemiş bir boyuta ulaştı ve hiçbir şey etkilerini hafifletemedi", "بحران به ابعادی {بی‌سابقه} رسید و هیچ چیز نتوانست پیامدهایش را کاهش دهد", "Кризис достиг {беспрецедентного} масштаба, и ничто не могло смягчить его последствия")
    ],
    dialogs: [
      {
        line: t("Do you not think the author overstates her case?", "¿No crees que la autora exagera su argumento?", "Non pensi che l'autrice esageri la sua tesi?", "Ne trouves-tu pas que l'autrice force le trait ?", "Findest du nicht, dass die Autorin übertreibt?", "Sence yazar iddiasını abartmıyor mu?", "فکر نمی‌کنی نویسنده در ادعایش اغراق می‌کند؟", "Вам не кажется, что автор преувеличивает?"),
        reply: t("To some extent, though her core argument is hard to refute.", "Hasta cierto punto, aunque su argumento central es difícil de rebatir.", "In una certa misura, anche se la sua tesi centrale è difficile da confutare.", "Dans une certaine mesure, même si son argument central est difficile à réfuter.", "In gewissem Maße, obwohl ihr Kernargument schwer zu widerlegen ist.", "Bir ölçüde, ama temel argümanını çürütmek zor.", "تا حدی، هرچند رد کردن استدلال اصلی‌اش دشوار است.", "Отчасти, хотя её главный аргумент трудно опровергнуть."),
        wrong: [P.inflation, P.discount]
      },
      {
        line: t("The results seem to contradict the earlier findings.", "Los resultados parecen contradecir los hallazgos anteriores.", "I risultati sembrano contraddire le scoperte precedenti.", "Les résultats semblent contredire les conclusions précédentes.", "Die Ergebnisse scheinen den früheren Erkenntnissen zu widersprechen.", "Sonuçlar önceki bulgularla çelişiyor gibi görünüyor.", "به نظر می‌رسد نتایج با یافته‌های قبلی در تناقض است.", "Результаты, похоже, противоречат прежним выводам."),
        reply: P.superficially,
        wrong: [P.admittedly, P.provided]
      }
    ]
  },
  {
    id: "literature", level: "C2", color: "#8B3F2B",
    title: t("Literature & ideas", "Literatura e ideas", "Letteratura e idee", "Littérature et idées", "Literatur und Ideen", "Edebiyat ve fikirler", "ادبیات و اندیشه", "Литература и идеи"),
    desc: t("Talk about art, meaning and abstract ideas", "Habla de arte, significado e ideas abstractas", "Parla di arte, significato e idee astratte", "Parler d'art, de sens et d'idées abstraites", "Über Kunst, Bedeutung und abstrakte Ideen sprechen", "Sanat, anlam ve soyut fikirler hakkında konuş", "درباره هنر، معنا و ایده‌های انتزاعی صحبت کن", "Говори об искусстве, смысле и абстрактных идеях"),
    words: [
      { key: "ephemeral", img: "🌸", ...t("ephemeral", "efímero", "effimero", "éphémère", "vergänglich", "geçici", "گذرا", "мимолётный") },
      { key: "paradox", img: "♾️", ...t("paradox", "la paradoja", "il paradosso", "le paradoxe", "das Paradox", "paradoks", "پارادوکس", "парадокс") },
      { key: "nostalgia", img: "🕰️", ...t("nostalgia", "la nostalgia", "la nostalgia", "la nostalgie", "die Nostalgie", "nostalji", "نوستالژی", "ностальгия") },
      { key: "metaphor", img: "🎭", ...t("metaphor", "la metáfora", "la metafora", "la métaphore", "die Metapher", "metafor", "استعاره", "метафора") },
      { key: "subtle", ...t("subtle", "sutil", "sottile", "subtil", "subtil", "ince", "ظریف", "тонкий") },
      { key: "inevitable", ...t("inevitable", "inevitable", "inevitabile", "inévitable", "unvermeidlich", "kaçınılmaz", "اجتناب‌ناپذیر", "неизбежный") },
      { key: "evoke", ...t("to evoke", "evocar", "evocare", "évoquer", "hervorrufen", "çağrıştırmak", "تداعی کردن", "вызывать") },
      { key: "masterpiece", img: "🖼️", ...t("masterpiece", "la obra maestra", "il capolavoro", "le chef-d'œuvre", "das Meisterwerk", "başyapıt", "شاهکار", "шедевр") }
    ],
    sentences: [
      t("The novel's ending evokes a subtle {nostalgia} for a world that never existed", "El final de la novela evoca una sutil {nostalgia} por un mundo que nunca existió", "Il finale del romanzo evoca una sottile {nostalgia} per un mondo mai esistito", "La fin du roman évoque une {nostalgie} subtile d'un monde qui n'a jamais existé", "Das Ende des Romans ruft eine subtile {Nostalgie} nach einer Welt hervor, die es nie gab", "Romanın sonu, hiç var olmamış bir dünyaya karşı ince bir {nostalji} uyandırıyor", "پایان رمان {نوستالژی} ظریفی را برای دنیایی که هرگز وجود نداشته تداعی می‌کند", "Финал романа вызывает тонкую {ностальгию} по миру, которого никогда не было"),
      t("The {paradox} is that the more we pursue happiness, the more it eludes us", "La {paradoja} es que cuanto más buscamos la felicidad, más se nos escapa", "Il {paradosso} è che più inseguiamo la felicità, più ci sfugge", "Le {paradoxe}, c'est que plus nous poursuivons le bonheur, plus il nous échappe", "Das {Paradox} ist, dass uns das Glück umso mehr entgleitet, je mehr wir ihm nachjagen", "{Paradoks} şu ki mutluluğu ne kadar çok kovalarsak o kadar çok elimizden kaçıyor", "{پارادوکس} این است که هرچه بیشتر به دنبال خوشبختی برویم، بیشتر از ما می‌گریزد", "{Парадокс} в том, что чем больше мы гонимся за счастьем, тем больше оно ускользает"),
      t("In this masterpiece, the sea serves as a {metaphor} for memory", "En esta obra maestra, el mar funciona como {metáfora} de la memoria", "In questo capolavoro, il mare funge da {metafora} della memoria", "Dans ce chef-d'œuvre, la mer sert de {métaphore} à la mémoire", "In diesem Meisterwerk dient das Meer als {Metapher} für die Erinnerung", "Bu başyapıtta deniz, belleğin bir {metaforu} işlevi görüyor", "در این شاهکار، دریا {استعاره‌ای} از حافظه است", "В этом шедевре море служит {метафорой} памяти"),
      t("Beauty is all the more precious because it is {ephemeral}", "La belleza es aún más valiosa porque es {efímera}", "La bellezza è tanto più preziosa perché è {effimera}", "La beauté est d'autant plus précieuse qu'elle est {éphémère}", "Schönheit ist umso kostbarer, weil sie {vergänglich} ist", "Güzellik {geçici} olduğu için çok daha değerlidir", "زیبایی از آن رو ارزشمندتر است که {گذرا} است", "Красота тем ценнее, что она {мимолётна}")
    ],
    dialogs: [
      {
        line: t("What did you make of the film's ambiguous ending?", "¿Qué te pareció el final ambiguo de la película?", "Cosa ne pensi del finale ambiguo del film?", "Qu'as-tu pensé de la fin ambiguë du film ?", "Was hältst du vom mehrdeutigen Ende des Films?", "Filmin belirsiz sonu hakkında ne düşündün?", "درباره پایان مبهم فیلم چه فکر کردی؟", "Что ты думаешь о неоднозначном финале фильма?"),
        reply: t("I found it haunting; it leaves the interpretation to the viewer.", "Me pareció inquietante; deja la interpretación en manos del espectador.", "L'ho trovato struggente; lascia l'interpretazione allo spettatore.", "Je l'ai trouvée obsédante ; elle laisse l'interprétation au spectateur.", "Ich fand es eindringlich; es überlässt die Deutung dem Zuschauer.", "Bence etkileyiciydi; yorumu izleyiciye bırakıyor.", "به نظرم تأثیرگذار بود؛ تفسیر را به بیننده واگذار می‌کند.", "Он меня не отпускает; толкование остаётся за зрителем."),
        wrong: [P.inflation, P.discount]
      },
      {
        line: t("Is it inevitable that every civilisation declines?", "¿Es inevitable que toda civilización decaiga?", "È inevitabile che ogni civiltà decada?", "Est-il inévitable que toute civilisation décline ?", "Ist es unvermeidlich, dass jede Zivilisation untergeht?", "Her uygarlığın çökmesi kaçınılmaz mı?", "آیا افول هر تمدنی اجتناب‌ناپذیر است؟", "Неизбежно ли, что каждая цивилизация приходит в упадок?"),
        reply: t("History suggests so, yet decline often sows the seeds of renewal.", "La historia así lo sugiere, pero el declive a menudo siembra las semillas de la renovación.", "La storia lo suggerisce, eppure il declino spesso getta i semi del rinnovamento.", "L'histoire le laisse penser, mais le déclin sème souvent les graines du renouveau.", "Die Geschichte legt es nahe, doch der Niedergang sät oft die Saat der Erneuerung.", "Tarih öyle gösteriyor, ama çöküş çoğu zaman yenilenmenin tohumlarını ekiyor.", "تاریخ این را نشان می‌دهد، اما افول اغلب بذر نوزایی را می‌کارد.", "История говорит, что да, но упадок часто сеет семена возрождения."),
        wrong: [P.superficially, P.admittedly]
      }
    ]
  }
];

// The course: 10 units per level, in this order (topics loosely follow a classic textbook progression).
const UNIT_ORDER = {
  A1: ["greetings", "numbers", "food", "people", "colours", "home", "clothes", "week", "weather", "freetime"],
  A2: ["daily", "town", "shopping", "restaurant", "transport", "travel", "body", "chores", "memories", "celebrations"],
  B1: ["feelings", "work", "cooking", "health", "technology", "studies", "cinema", "nature", "services", "dreams"],
  B2: ["media", "society", "cities", "consumers", "science", "education", "migration", "tourism", "art", "justice"],
  C1: ["debate", "psychology", "politics", "economy", "globalisation", "leadership", "language", "history", "bioethics", "misinformation"],
  C2: ["precise", "academia", "rhetoric", "literature", "criticism", "philosophy", "diplomacy", "legal", "nuance", "futures"]
};
const ALL_UNITS = [...CORE_UNITS, ...A1, ...A2, ...B1, ...B2, ...C1, ...C2];
export const UNITS = LEVEL_IDS.flatMap((lv) => UNIT_ORDER[lv].map((id) => {
  const unit = ALL_UNITS.find((u) => u.id === id);
  if (!unit || unit.level !== lv) throw new Error(`Unit ${id} is missing or not at level ${lv}`);
  return unit;
}));

export const LESSONS_PER_UNIT = 3;

// Onboarding questions. Labels are looked up in i18n.js as `${prefix}${value}`.
export const ONBOARDING = [
  { id: "reason", title: "q_reason", sub: "q_reason_sub", prefix: "r_", options: [
    { value: "travel", icon: "✈️" }, { value: "work", icon: "💼" }, { value: "school", icon: "🎓" },
    { value: "family", icon: "❤️" }, { value: "culture", icon: "🎬" }, { value: "fun", icon: "🧠" }] },
  { id: "experience", title: "howMuch", sub: "q_exp_sub", prefix: "e_", options: [
    { value: "none", icon: "🌱" }, { value: "words", icon: "🔤" }, { value: "basic", icon: "💬" },
    { value: "more", icon: "📖" }, { value: "adv", icon: "🎓" }] },
  { id: "goal", title: "q_goal", sub: "q_goal_sub", prefix: "g_", options: [
    { value: "20", icon: "☕", hint: "20 XP" }, { value: "40", icon: "🚶", hint: "40 XP" },
    { value: "60", icon: "🏃", hint: "60 XP" }, { value: "80", icon: "🔥", hint: "80 XP" }] },
  { id: "time", title: "q_time", sub: "q_time_sub", prefix: "t_", options: [
    { value: "morning", icon: "🌅" }, { value: "lunch", icon: "🥪" }, { value: "evening", icon: "🌆" }, { value: "any", icon: "🕐" }] }
];

// Where the placement test starts, based on the learner's own estimate.
export const START_LEVEL = { none: 0, words: 0, basic: 1, more: 2, adv: 3 };
