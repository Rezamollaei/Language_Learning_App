// Course content. Every text has a translation in each course language:
//   t(english, spanish, italian, french, german)
// In sentences, {curly braces} mark the word that is blanked out in "complete the sentence".
// To add a language: add it to LANGUAGES and add one more argument to every t(...).

const t = (en, es, it, fr, de) => ({ en, es, it, fr, de });

export const NATIVE_LANGUAGES = [
  { code: "en", name: "English", available: true },
  { code: "fa", name: "فارسی (Persian)", available: false },
  { code: "es", name: "Español", available: false },
  { code: "tr", name: "Türkçe", available: false }
];

export const LANGUAGES = {
  es: { code: "es", name: "Spanish", native: "Español", speech: "es-ES", learners: "Hola!" },
  it: { code: "it", name: "Italian", native: "Italiano", speech: "it-IT", learners: "Ciao!" },
  fr: { code: "fr", name: "French", native: "Français", speech: "fr-FR", learners: "Bonjour !" },
  de: { code: "de", name: "German", native: "Deutsch", speech: "de-DE", learners: "Hallo!" }
};

// Leading articles that may be left out when typing an answer.
export const ARTICLES = {
  en: ["the", "a", "an", "to"],
  es: ["el", "la", "los", "las", "un", "una"],
  it: ["il", "lo", "la", "i", "gli", "le", "un", "uno", "una", "l'", "un'"],
  fr: ["le", "la", "les", "un", "une", "des", "l'"],
  de: ["der", "die", "das", "ein", "eine", "den", "dem"]
};

export const LEVELS = [
  { id: "A0", name: "Starter", text: "You're brand new. We'll start from the very first words." },
  { id: "A1", name: "Beginner", text: "You know some basics. We'll build on them with everyday words." },
  { id: "A1+", name: "Elementary", text: "You can handle simple phrases. Time for daily life and plans." },
  { id: "A2", name: "Pre-intermediate", text: "Great foundation! You've unlocked the whole current course." }
];

export const UNITS = [
  {
    id: "greetings",
    title: "Greetings",
    desc: "Say hello, goodbye and thank you",
    level: "A1",
    color: "#E2603B",
    words: [
      { key: "hello", img: "👋", ...t("hello", "hola", "ciao", "salut", "hallo") },
      { key: "goodbye", ...t("goodbye", "adiós", "arrivederci", "au revoir", "tschüss") },
      { key: "please", ...t("please", "por favor", "per favore", "s'il vous plaît", "bitte") },
      { key: "thanks", img: "🙏", ...t("thank you", "gracias", "grazie", "merci", "danke") },
      { key: "yes", img: "👍", ...t("yes", "sí", "sì", "oui", "ja") },
      { key: "no", img: "👎", ...t("no", "no", "no", "non", "nein") },
      { key: "goodmorning", img: "🌅", ...t("good morning", "buenos días", "buongiorno", "bonjour", "guten Morgen") },
      { key: "goodnight", img: "🌙", ...t("good night", "buenas noches", "buonanotte", "bonne nuit", "gute Nacht") }
    ],
    sentences: [
      t("Good morning Anna", "{Buenos} días Anna", "{Buongiorno} Anna", "{Bonjour} Anna", "Guten {Morgen} Anna"),
      t("Thank you very much", "Muchas {gracias}", "{Grazie} mille", "{Merci} beaucoup", "Vielen {Dank}"),
      t("Yes please", "{Sí} por favor", "{Sì} per favore", "{Oui} s'il vous plaît", "{Ja} bitte"),
      t("Goodbye and good night", "Adiós y buenas {noches}", "Arrivederci e {buonanotte}", "Au revoir et bonne {nuit}", "Tschüss und gute {Nacht}")
    ],
    dialogs: [
      {
        line: t("Hello! How are you?", "¡Hola! ¿Cómo estás?", "Ciao! Come stai?", "Salut ! Comment ça va ?", "Hallo! Wie geht's?"),
        reply: t("Fine, thank you!", "Bien, gracias.", "Bene, grazie.", "Ça va bien, merci.", "Gut, danke."),
        wrong: [
          t("Good night.", "Buenas noches.", "Buonanotte.", "Bonne nuit.", "Gute Nacht."),
          t("No, please.", "No, por favor.", "No, per favore.", "Non, s'il vous plaît.", "Nein, bitte.")
        ]
      },
      {
        line: t("Thank you!", "¡Gracias!", "Grazie!", "Merci !", "Danke!"),
        reply: t("You're welcome!", "¡De nada!", "Prego!", "De rien !", "Bitte schön!"),
        wrong: [
          t("Good morning!", "¡Buenos días!", "Buongiorno!", "Bonjour !", "Guten Morgen!"),
          t("Yes, please.", "Sí, por favor.", "Sì, per favore.", "Oui, s'il vous plaît.", "Ja, bitte.")
        ]
      }
    ]
  },
  {
    id: "food",
    title: "Food & drink",
    desc: "Order a coffee and talk about food",
    level: "A1",
    color: "#D9822B",
    words: [
      { key: "water", img: "💧", ...t("water", "el agua", "l'acqua", "l'eau", "das Wasser") },
      { key: "bread", img: "🍞", ...t("bread", "el pan", "il pane", "le pain", "das Brot") },
      { key: "apple", img: "🍎", ...t("apple", "la manzana", "la mela", "la pomme", "der Apfel") },
      { key: "coffee", img: "☕", ...t("coffee", "el café", "il caffè", "le café", "der Kaffee") },
      { key: "milk", img: "🥛", ...t("milk", "la leche", "il latte", "le lait", "die Milch") },
      { key: "cheese", img: "🧀", ...t("cheese", "el queso", "il formaggio", "le fromage", "der Käse") },
      { key: "egg", img: "🥚", ...t("egg", "el huevo", "l'uovo", "l'œuf", "das Ei") },
      { key: "wine", img: "🍷", ...t("wine", "el vino", "il vino", "le vin", "der Wein") }
    ],
    sentences: [
      t("I drink water", "Bebo {agua}", "Bevo {acqua}", "Je bois de l'{eau}", "Ich trinke {Wasser}"),
      t("The bread is good", "El {pan} está bueno", "Il {pane} è buono", "Le {pain} est bon", "Das {Brot} ist gut"),
      t("A coffee with milk please", "Un café con {leche} por favor", "Un caffè con {latte} per favore", "Un café au {lait} s'il vous plaît", "Einen Kaffee mit {Milch} bitte"),
      t("I eat an apple", "Como una {manzana}", "Mangio una {mela}", "Je mange une {pomme}", "Ich esse einen {Apfel}")
    ],
    dialogs: [
      {
        line: t("What would you like?", "¿Qué quieres?", "Cosa desideri?", "Qu'est-ce que tu veux ?", "Was möchtest du?"),
        reply: t("A coffee, please.", "Un café, por favor.", "Un caffè, per favore.", "Un café, s'il te plaît.", "Einen Kaffee, bitte."),
        wrong: [
          t("Good night.", "Buenas noches.", "Buonanotte.", "Bonne nuit.", "Gute Nacht."),
          t("I am Anna.", "Soy Anna.", "Sono Anna.", "Je suis Anna.", "Ich bin Anna.")
        ]
      },
      {
        line: t("Do you want cheese?", "¿Quieres queso?", "Vuoi del formaggio?", "Tu veux du fromage ?", "Möchtest du Käse?"),
        reply: t("Yes, thank you!", "Sí, ¡gracias!", "Sì, grazie!", "Oui, merci !", "Ja, danke!"),
        wrong: [
          t("Good morning!", "¡Buenos días!", "Buongiorno!", "Bonjour !", "Guten Morgen!"),
          t("Goodbye!", "¡Adiós!", "Arrivederci!", "Au revoir !", "Tschüss!")
        ]
      }
    ]
  },
  {
    id: "people",
    title: "Family & friends",
    desc: "Talk about the people (and pets) you love",
    level: "A1",
    color: "#C8553D",
    words: [
      { key: "mother", img: "👩", ...t("mother", "la madre", "la madre", "la mère", "die Mutter") },
      { key: "father", img: "👨", ...t("father", "el padre", "il padre", "le père", "der Vater") },
      { key: "brother", img: "👦", ...t("brother", "el hermano", "il fratello", "le frère", "der Bruder") },
      { key: "sister", img: "👧", ...t("sister", "la hermana", "la sorella", "la sœur", "die Schwester") },
      { key: "friend", img: "🤝", ...t("friend", "el amigo", "l'amico", "l'ami", "der Freund") },
      { key: "child", img: "👶", ...t("child", "el niño", "il bambino", "l'enfant", "das Kind") },
      { key: "dog", img: "🐶", ...t("dog", "el perro", "il cane", "le chien", "der Hund") },
      { key: "cat", img: "🐱", ...t("cat", "el gato", "il gatto", "le chat", "die Katze") }
    ],
    sentences: [
      t("My mother is tall", "Mi {madre} es alta", "Mia {madre} è alta", "Ma {mère} est grande", "Meine {Mutter} ist groß"),
      t("I have a brother", "Tengo un {hermano}", "Ho un {fratello}", "J'ai un {frère}", "Ich habe einen {Bruder}"),
      t("The cat is black", "El {gato} es negro", "Il {gatto} è nero", "Le {chat} est noir", "Die {Katze} ist schwarz"),
      t("He is my friend", "Él es mi {amigo}", "Lui è il mio {amico}", "Il est mon {ami}", "Er ist mein {Freund}")
    ],
    dialogs: [
      {
        line: t("What is your name?", "¿Cómo te llamas?", "Come ti chiami?", "Comment tu t'appelles ?", "Wie heißt du?"),
        reply: t("My name is Luca.", "Me llamo Luca.", "Mi chiamo Luca.", "Je m'appelle Luca.", "Ich heiße Luca."),
        wrong: [
          t("I drink water.", "Bebo agua.", "Bevo acqua.", "Je bois de l'eau.", "Ich trinke Wasser."),
          t("The cat is black.", "El gato es negro.", "Il gatto è nero.", "Le chat est noir.", "Die Katze ist schwarz.")
        ]
      },
      {
        line: t("Do you have brothers or sisters?", "¿Tienes hermanos?", "Hai fratelli o sorelle?", "Tu as des frères et sœurs ?", "Hast du Geschwister?"),
        reply: t("Yes, I have a sister.", "Sí, tengo una hermana.", "Sì, ho una sorella.", "Oui, j'ai une sœur.", "Ja, ich habe eine Schwester."),
        wrong: [
          t("Yes, please.", "Sí, por favor.", "Sì, per favore.", "Oui, s'il vous plaît.", "Ja, bitte."),
          t("A coffee, please.", "Un café, por favor.", "Un caffè, per favore.", "Un café, s'il te plaît.", "Einen Kaffee, bitte.")
        ]
      }
    ]
  },
  {
    id: "town",
    title: "Around town",
    desc: "Find your way around the city",
    level: "A1",
    color: "#B5651D",
    words: [
      { key: "house", img: "🏠", ...t("house", "la casa", "la casa", "la maison", "das Haus") },
      { key: "school", img: "🏫", ...t("school", "la escuela", "la scuola", "l'école", "die Schule") },
      { key: "car", img: "🚗", ...t("car", "el coche", "la macchina", "la voiture", "das Auto") },
      { key: "train", img: "🚆", ...t("train", "el tren", "il treno", "le train", "der Zug") },
      { key: "street", img: "🛣️", ...t("street", "la calle", "la strada", "la rue", "die Straße") },
      { key: "shop", img: "🏪", ...t("shop", "la tienda", "il negozio", "le magasin", "das Geschäft") },
      { key: "book", img: "📚", ...t("book", "el libro", "il libro", "le livre", "das Buch") },
      { key: "beach", img: "🏖️", ...t("beach", "la playa", "la spiaggia", "la plage", "der Strand") }
    ],
    sentences: [
      t("The house is big", "La {casa} es grande", "La {casa} è grande", "La {maison} est grande", "Das {Haus} ist groß"),
      t("Where is the school?", "¿Dónde está la {escuela}?", "Dov'è la {scuola}?", "Où est l'{école} ?", "Wo ist die {Schule}?"),
      t("I take the train", "Tomo el {tren}", "Prendo il {treno}", "Je prends le {train}", "Ich nehme den {Zug}"),
      t("I read a book", "Leo un {libro}", "Leggo un {libro}", "Je lis un {livre}", "Ich lese ein {Buch}")
    ],
    dialogs: [
      {
        line: t("Excuse me, where is the station?", "Perdone, ¿dónde está la estación?", "Scusi, dov'è la stazione?", "Excusez-moi, où est la gare ?", "Entschuldigung, wo ist der Bahnhof?"),
        reply: t("It's on the left.", "Está a la izquierda.", "È a sinistra.", "C'est à gauche.", "Er ist links."),
        wrong: [
          t("My name is Luca.", "Me llamo Luca.", "Mi chiamo Luca.", "Je m'appelle Luca.", "Ich heiße Luca."),
          t("I eat an apple.", "Como una manzana.", "Mangio una mela.", "Je mange une pomme.", "Ich esse einen Apfel.")
        ]
      },
      {
        line: t("Is the shop open?", "¿La tienda está abierta?", "Il negozio è aperto?", "Le magasin est ouvert ?", "Ist das Geschäft offen?"),
        reply: t("No, it is closed.", "No, está cerrada.", "No, è chiuso.", "Non, il est fermé.", "Nein, es ist geschlossen."),
        wrong: [
          t("Good night.", "Buenas noches.", "Buonanotte.", "Bonne nuit.", "Gute Nacht."),
          t("I have a brother.", "Tengo un hermano.", "Ho un fratello.", "J'ai un frère.", "Ich habe einen Bruder.")
        ]
      }
    ]
  },
  {
    id: "daily",
    title: "Daily life",
    desc: "Talk about your day and your plans",
    level: "A2",
    color: "#A0522D",
    words: [
      { key: "today", img: "📅", ...t("today", "hoy", "oggi", "aujourd'hui", "heute") },
      { key: "tomorrow", ...t("tomorrow", "mañana", "domani", "demain", "morgen") },
      { key: "morning", img: "🌄", ...t("morning", "la mañana", "la mattina", "le matin", "der Morgen") },
      { key: "night", img: "🌃", ...t("night", "la noche", "la notte", "la nuit", "die Nacht") },
      { key: "work", img: "💼", ...t("work", "el trabajo", "il lavoro", "le travail", "die Arbeit") },
      { key: "sleep", img: "😴", ...t("to sleep", "dormir", "dormire", "dormir", "schlafen") },
      { key: "eat", img: "🍽️", ...t("to eat", "comer", "mangiare", "manger", "essen") },
      { key: "go", img: "🚶", ...t("to go", "ir", "andare", "aller", "gehen") }
    ],
    sentences: [
      t("Today I go to work", "Hoy voy al {trabajo}", "Oggi vado al {lavoro}", "Aujourd'hui je vais au {travail}", "Heute gehe ich zur {Arbeit}"),
      t("I sleep at night", "Duermo por la {noche}", "Dormo di {notte}", "Je dors la {nuit}", "Ich schlafe in der {Nacht}"),
      t("Tomorrow we eat together", "{Mañana} comemos juntos", "{Domani} mangiamo insieme", "{Demain} nous mangeons ensemble", "{Morgen} essen wir zusammen"),
      t("I get up early in the morning", "Me levanto temprano por la {mañana}", "Mi alzo presto la {mattina}", "Je me lève tôt le {matin}", "Ich stehe am {Morgen} früh auf")
    ],
    dialogs: [
      {
        line: t("What time do you get up?", "¿A qué hora te levantas?", "A che ora ti alzi?", "À quelle heure tu te lèves ?", "Wann stehst du auf?"),
        reply: t("At seven o'clock.", "A las siete.", "Alle sette.", "À sept heures.", "Um sieben Uhr."),
        wrong: [
          t("The house is big.", "La casa es grande.", "La casa è grande.", "La maison est grande.", "Das Haus ist groß."),
          t("Yes, thank you!", "Sí, ¡gracias!", "Sì, grazie!", "Oui, merci !", "Ja, danke!")
        ]
      },
      {
        line: t("What are you doing tomorrow?", "¿Qué haces mañana?", "Cosa fai domani?", "Qu'est-ce que tu fais demain ?", "Was machst du morgen?"),
        reply: t("I'm going to the beach.", "Voy a la playa.", "Vado in spiaggia.", "Je vais à la plage.", "Ich gehe an den Strand."),
        wrong: [
          t("My name is Luca.", "Me llamo Luca.", "Mi chiamo Luca.", "Je m'appelle Luca.", "Ich heiße Luca."),
          t("The cat is black.", "El gato es negro.", "Il gatto è nero.", "Le chat est noir.", "Die Katze ist schwarz.")
        ]
      }
    ]
  },
  {
    id: "travel",
    title: "Travel",
    desc: "Tickets, hotels and the airport",
    level: "A2",
    color: "#8B4A2B",
    words: [
      { key: "hotel", img: "🏨", ...t("hotel", "el hotel", "l'hotel", "l'hôtel", "das Hotel") },
      { key: "ticket", img: "🎫", ...t("ticket", "el billete", "il biglietto", "le billet", "die Fahrkarte") },
      { key: "airport", img: "✈️", ...t("airport", "el aeropuerto", "l'aeroporto", "l'aéroport", "der Flughafen") },
      { key: "room", img: "🛏️", ...t("room", "la habitación", "la camera", "la chambre", "das Zimmer") },
      { key: "passport", img: "🛂", ...t("passport", "el pasaporte", "il passaporto", "le passeport", "der Reisepass") },
      { key: "suitcase", img: "🧳", ...t("suitcase", "la maleta", "la valigia", "la valise", "der Koffer") },
      { key: "map", img: "🗺️", ...t("map", "el mapa", "la mappa", "la carte", "die Karte") },
      { key: "money", img: "💶", ...t("money", "el dinero", "i soldi", "l'argent", "das Geld") }
    ],
    sentences: [
      t("I would like a room", "Quisiera una {habitación}", "Vorrei una {camera}", "Je voudrais une {chambre}", "Ich möchte ein {Zimmer}"),
      t("Where is my suitcase?", "¿Dónde está mi {maleta}?", "Dov'è la mia {valigia}?", "Où est ma {valise} ?", "Wo ist mein {Koffer}?"),
      t("A ticket to Rome please", "Un {billete} a Roma por favor", "Un {biglietto} per Roma per favore", "Un {billet} pour Rome s'il vous plaît", "Eine {Fahrkarte} nach Rom bitte"),
      t("The airport is far", "El {aeropuerto} está lejos", "L'{aeroporto} è lontano", "L'{aéroport} est loin", "Der {Flughafen} ist weit weg")
    ],
    dialogs: [
      {
        line: t("Your passport, please.", "Su pasaporte, por favor.", "Il passaporto, per favore.", "Votre passeport, s'il vous plaît.", "Ihren Reisepass, bitte."),
        reply: t("Here you are.", "Aquí tiene.", "Ecco a lei.", "Voilà.", "Hier, bitte."),
        wrong: [
          t("I sleep at night.", "Duermo por la noche.", "Dormo di notte.", "Je dors la nuit.", "Ich schlafe in der Nacht."),
          t("No, it is closed.", "No, está cerrada.", "No, è chiuso.", "Non, il est fermé.", "Nein, es ist geschlossen.")
        ]
      },
      {
        line: t("How many nights?", "¿Cuántas noches?", "Quante notti?", "Combien de nuits ?", "Wie viele Nächte?"),
        reply: t("Three nights, please.", "Tres noches, por favor.", "Tre notti, per favore.", "Trois nuits, s'il vous plaît.", "Drei Nächte, bitte."),
        wrong: [
          t("I take the train.", "Tomo el tren.", "Prendo il treno.", "Je prends le train.", "Ich nehme den Zug."),
          t("Good morning, Anna.", "Buenos días, Anna.", "Buongiorno, Anna.", "Bonjour, Anna.", "Guten Morgen, Anna.")
        ]
      }
    ]
  }
];

export const LESSONS_PER_UNIT = 3;
export const LESSON_NAMES = ["New words", "Sentences", "Conversation"];

// Onboarding questions ("get to know you").
export const ONBOARDING = [
  {
    id: "reason",
    title: "Why are you learning?",
    sub: "We'll pick examples that fit you.",
    options: [
      { value: "travel", icon: "✈️", label: "Travel" },
      { value: "work", icon: "💼", label: "Work & career" },
      { value: "school", icon: "🎓", label: "School or exams" },
      { value: "family", icon: "❤️", label: "Family & friends" },
      { value: "culture", icon: "🎬", label: "Films, music & culture" },
      { value: "fun", icon: "🧠", label: "Just for fun" }
    ]
  },
  {
    id: "experience",
    title: "How much do you already know?",
    sub: "Be honest — the short test will check it anyway.",
    options: [
      { value: "none", icon: "🌱", label: "I'm completely new" },
      { value: "words", icon: "🔤", label: "I know a few words" },
      { value: "basic", icon: "💬", label: "I can say simple things" },
      { value: "more", icon: "📖", label: "I can have short conversations" }
    ]
  },
  {
    id: "goal",
    title: "Pick a daily goal",
    sub: "Small and steady wins. You can change it later.",
    options: [
      { value: "20", icon: "☕", label: "Casual · 5 min a day", hint: "20 XP" },
      { value: "40", icon: "🚶", label: "Regular · 10 min a day", hint: "40 XP" },
      { value: "60", icon: "🏃", label: "Serious · 15 min a day", hint: "60 XP" },
      { value: "80", icon: "🔥", label: "Intense · 20 min a day", hint: "80 XP" }
    ]
  },
  {
    id: "time",
    title: "When do you like to practise?",
    sub: "Learning at the same time every day builds the habit.",
    options: [
      { value: "morning", icon: "🌅", label: "In the morning" },
      { value: "lunch", icon: "🥪", label: "At lunchtime" },
      { value: "evening", icon: "🌆", label: "In the evening" },
      { value: "any", icon: "🕐", label: "Whenever I have time" }
    ]
  }
];
