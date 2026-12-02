// Vocabulary for the quiz.
// Each word: es = Spanish, en = list of accepted English answers (the first is shown as "the" answer).
// To add words, add a line to any category, or add a new category.
window.WORD_CATEGORIES = [
  {
    id: "basics",
    name: "Basics",
    icon: "👋",
    words: [
      { es: "hola", en: ["hello", "hi"] },
      { es: "adiós", en: ["goodbye", "bye"] },
      { es: "por favor", en: ["please"] },
      { es: "gracias", en: ["thank you", "thanks"] },
      { es: "de nada", en: ["you're welcome", "you are welcome"] },
      { es: "sí", en: ["yes"] },
      { es: "no", en: ["no"] },
      { es: "buenos días", en: ["good morning"] },
      { es: "buenas tardes", en: ["good afternoon"] },
      { es: "buenas noches", en: ["good night", "good evening"] },
      { es: "lo siento", en: ["i'm sorry", "sorry", "i am sorry"] },
      { es: "perdón", en: ["excuse me", "pardon", "sorry"] }
    ]
  },
  {
    id: "people",
    name: "People & Feelings",
    icon: "❤️",
    words: [
      { es: "amigo", en: ["friend"] },
      { es: "familia", en: ["family"] },
      { es: "madre", en: ["mother", "mom"] },
      { es: "padre", en: ["father", "dad"] },
      { es: "hermano", en: ["brother"] },
      { es: "hermana", en: ["sister"] },
      { es: "niño", en: ["child", "boy", "kid"] },
      { es: "amor", en: ["love"] },
      { es: "feliz", en: ["happy"] },
      { es: "triste", en: ["sad"] },
      { es: "cansado", en: ["tired"] },
      { es: "enojado", en: ["angry", "mad"] }
    ]
  },
  {
    id: "food",
    name: "Food & Drink",
    icon: "🍎",
    words: [
      { es: "comida", en: ["food", "meal"] },
      { es: "agua", en: ["water"] },
      { es: "pan", en: ["bread"] },
      { es: "leche", en: ["milk"] },
      { es: "manzana", en: ["apple"] },
      { es: "queso", en: ["cheese"] },
      { es: "huevo", en: ["egg"] },
      { es: "café", en: ["coffee"] },
      { es: "pollo", en: ["chicken"] },
      { es: "arroz", en: ["rice"] },
      { es: "fruta", en: ["fruit"] },
      { es: "pescado", en: ["fish"] }
    ]
  },
  {
    id: "places",
    name: "Places & Things",
    icon: "🏠",
    words: [
      { es: "casa", en: ["house", "home"] },
      { es: "escuela", en: ["school"] },
      { es: "libro", en: ["book"] },
      { es: "ciudad", en: ["city"] },
      { es: "calle", en: ["street"] },
      { es: "playa", en: ["beach"] },
      { es: "coche", en: ["car"] },
      { es: "mesa", en: ["table"] },
      { es: "silla", en: ["chair"] },
      { es: "puerta", en: ["door"] },
      { es: "tienda", en: ["store", "shop"] },
      { es: "trabajo", en: ["work", "job"] }
    ]
  },
  {
    id: "numbers",
    name: "Numbers",
    icon: "🔢",
    words: [
      { es: "uno", en: ["one", "1"] },
      { es: "dos", en: ["two", "2"] },
      { es: "tres", en: ["three", "3"] },
      { es: "cuatro", en: ["four", "4"] },
      { es: "cinco", en: ["five", "5"] },
      { es: "seis", en: ["six", "6"] },
      { es: "siete", en: ["seven", "7"] },
      { es: "ocho", en: ["eight", "8"] },
      { es: "nueve", en: ["nine", "9"] },
      { es: "diez", en: ["ten", "10"] }
    ]
  },
  {
    id: "colors",
    name: "Colors",
    icon: "🎨",
    words: [
      { es: "rojo", en: ["red"] },
      { es: "azul", en: ["blue"] },
      { es: "verde", en: ["green"] },
      { es: "amarillo", en: ["yellow"] },
      { es: "negro", en: ["black"] },
      { es: "blanco", en: ["white"] },
      { es: "naranja", en: ["orange"] },
      { es: "morado", en: ["purple"] },
      { es: "rosa", en: ["pink"] },
      { es: "gris", en: ["gray", "grey"] }
    ]
  }
];
