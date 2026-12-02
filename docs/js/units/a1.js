// A1 units (added to the three in content.js). Order: en | es | it | fr | de | tr | fa
import { U, W, D } from "./helpers.js";

export const A1 = [
  U({
    id: "numbers", level: "A1", color: "#E0683A", icon: "🔢",
    title: "Numbers|Números|Numeri|Les nombres|Zahlen|Sayılar|اعداد",
    desc: "Count, say your age and ask prices|Cuenta, di tu edad y pregunta precios|Conta, di' la tua età e chiedi i prezzi|Compter, dire son âge et demander un prix|Zählen, das Alter sagen und nach Preisen fragen|Say, yaşını söyle ve fiyat sor|بشمار، سنت را بگو و قیمت بپرس",
    words: [
      W("one", "1️⃣", "one|uno|uno|un|eins|bir|یک"),
      W("two", "2️⃣", "two|dos|due|deux|zwei|iki|دو"),
      W("three", "3️⃣", "three|tres|tre|trois|drei|üç|سه"),
      W("four", "4️⃣", "four|cuatro|quattro|quatre|vier|dört|چهار"),
      W("five", "5️⃣", "five|cinco|cinque|cinq|fünf|beş|پنج"),
      W("ten", "🔟", "ten|diez|dieci|dix|zehn|on|ده"),
      W("hundred", "💯", "hundred|cien|cento|cent|hundert|yüz|صد"),
      W("zero", "0️⃣", "zero|cero|zero|zéro|null|sıfır|صفر")
    ],
    sentences: [
      "I have {two} brothers|Tengo {dos} hermanos|Ho {due} fratelli|J'ai {deux} frères|Ich habe {zwei} Brüder|{İki} erkek kardeşim var|من {دو} برادر دارم",
      "{Three} coffees please|{Tres} cafés por favor|{Tre} caffè per favore|{Trois} cafés s'il vous plaît|{Drei} Kaffee bitte|{Üç} kahve lütfen|{سه} قهوه لطفاً",
      "The room is number {ten}|La habitación es la número {diez}|La camera è la numero {dieci}|La chambre est la numéro {dix}|Das Zimmer ist Nummer {zehn}|Oda numarası {on}|شماره اتاق {ده} است",
      "My son is {four} years old|Mi hijo tiene {cuatro} años|Mio figlio ha {quattro} anni|Mon fils a {quatre} ans|Mein Sohn ist {vier} Jahre alt|Oğlum {dört} yaşında|پسرم {چهار} سال دارد"
    ],
    dialogs: [
      D("How old are you?|¿Cuántos años tienes?|Quanti anni hai?|Quel âge as-tu ?|Wie alt bist du?|Kaç yaşındasın?|چند سالت است؟",
        "I am twenty.|Tengo veinte años.|Ho vent'anni.|J'ai vingt ans.|Ich bin zwanzig.|Yirmi yaşındayım.|بیست سالم است."),
      D("How much is it?|¿Cuánto cuesta?|Quanto costa?|Combien ça coûte ?|Wie viel kostet das?|Ne kadar?|قیمتش چند است؟",
        "Five euros.|Cinco euros.|Cinque euro.|Cinq euros.|Fünf Euro.|Beş euro.|پنج یورو.")
    ]
  }),
  U({
    id: "colours", level: "A1", color: "#D9603F", icon: "🎨",
    title: "Colours|Colores|Colori|Les couleurs|Farben|Renkler|رنگ‌ها",
    desc: "Describe things with colours|Describe cosas con colores|Descrivi le cose con i colori|Décrire les choses avec des couleurs|Dinge mit Farben beschreiben|Nesneleri renklerle anlat|چیزها را با رنگ توصیف کن",
    words: [
      W("red", "🔴", "red|rojo|rosso|rouge|rot|kırmızı|قرمز"),
      W("blue", "🔵", "blue|azul|blu|bleu|blau|mavi|آبی"),
      W("green", "🟢", "green|verde|verde|vert|grün|yeşil|سبز"),
      W("yellow", "🟡", "yellow|amarillo|giallo|jaune|gelb|sarı|زرد"),
      W("black", "⚫", "black|negro|nero|noir|schwarz|siyah|سیاه"),
      W("white", "⚪", "white|blanco|bianco|blanc|weiß|beyaz|سفید"),
      W("orange", "🟠", "orange|naranja|arancione|orange|orange|turuncu|نارنجی"),
      W("purple", "🟣", "purple|morado|viola|violet|lila|mor|بنفش")
    ],
    sentences: [
      "The sky is {blue}|El cielo es {azul}|Il cielo è {blu}|Le ciel est {bleu}|Der Himmel ist {blau}|Gökyüzü {mavi}|آسمان {آبی} است",
      "I have a {red} car|Tengo un coche {rojo}|Ho una macchina {rossa}|J'ai une voiture {rouge}|Ich habe ein {rotes} Auto|{Kırmızı} bir arabam var|من یک ماشین {قرمز} دارم",
      "The grass is {green}|La hierba es {verde}|L'erba è {verde}|L'herbe est {verte}|Das Gras ist {grün}|Çimen {yeşil}|چمن {سبز} است",
      "My favourite colour is {yellow}|Mi color favorito es el {amarillo}|Il mio colore preferito è il {giallo}|Ma couleur préférée est le {jaune}|Meine Lieblingsfarbe ist {Gelb}|En sevdiğim renk {sarı}|رنگ مورد علاقه من {زرد} است"
    ],
    dialogs: [
      D("What colour is your bag?|¿De qué color es tu bolso?|Di che colore è la tua borsa?|De quelle couleur est ton sac ?|Welche Farbe hat deine Tasche?|Çantan ne renk?|کیفت چه رنگی است؟",
        "It's black and white.|Es negro y blanco.|È nera e bianca.|Il est noir et blanc.|Sie ist schwarz und weiß.|Siyah beyaz.|سیاه و سفید است."),
      D("Do you like green?|¿Te gusta el verde?|Ti piace il verde?|Tu aimes le vert ?|Magst du Grün?|Yeşili sever misin?|رنگ سبز را دوست داری؟",
        "Yes, it's my favourite colour.|Sí, es mi color favorito.|Sì, è il mio colore preferito.|Oui, c'est ma couleur préférée.|Ja, das ist meine Lieblingsfarbe.|Evet, en sevdiğim renk.|بله، رنگ مورد علاقه من است.")
    ]
  }),
  U({
    id: "home", level: "A1", color: "#CF6A34", icon: "🏠",
    title: "At home|En casa|A casa|À la maison|Zu Hause|Evde|در خانه",
    desc: "Rooms and furniture|Habitaciones y muebles|Stanze e mobili|Les pièces et les meubles|Zimmer und Möbel|Odalar ve eşyalar|اتاق‌ها و وسایل خانه",
    words: [
      W("kitchen", "", "kitchen|la cocina|la cucina|la cuisine|die Küche|mutfak|آشپزخانه"),
      W("bed", "🛏️", "bed|la cama|il letto|le lit|das Bett|yatak|تخت"),
      W("table", "", "table|la mesa|il tavolo|la table|der Tisch|masa|میز"),
      W("chair", "🪑", "chair|la silla|la sedia|la chaise|der Stuhl|sandalye|صندلی"),
      W("door", "🚪", "door|la puerta|la porta|la porte|die Tür|kapı|در"),
      W("window", "🪟", "window|la ventana|la finestra|la fenêtre|das Fenster|pencere|پنجره"),
      W("bathroom", "🛁", "bathroom|el baño|il bagno|la salle de bains|das Badezimmer|banyo|حمام"),
      W("garden", "🌷", "garden|el jardín|il giardino|le jardin|der Garten|bahçe|باغ")
    ],
    sentences: [
      "The {kitchen} is small|La {cocina} es pequeña|La {cucina} è piccola|La {cuisine} est petite|Die {Küche} ist klein|{Mutfak} küçük|{آشپزخانه} کوچک است",
      "Open the {window} please|Abre la {ventana} por favor|Apri la {finestra} per favore|Ouvre la {fenêtre} s'il te plaît|Mach bitte das {Fenster} auf|{Pencereyi} aç lütfen|لطفاً {پنجره} را باز کن",
      "The cat is on the {bed}|El gato está en la {cama}|Il gatto è sul {letto}|Le chat est sur le {lit}|Die Katze ist auf dem {Bett}|Kedi {yatağın} üstünde|گربه روی {تخت} است",
      "We eat in the {garden}|Comemos en el {jardín}|Mangiamo in {giardino}|Nous mangeons dans le {jardin}|Wir essen im {Garten}|{Bahçede} yemek yiyoruz|ما در {باغ} غذا می‌خوریم"
    ],
    dialogs: [
      D("Where is the bathroom?|¿Dónde está el baño?|Dov'è il bagno?|Où est la salle de bains ?|Wo ist das Badezimmer?|Banyo nerede?|حمام کجاست؟",
        "Next to the kitchen.|Al lado de la cocina.|Accanto alla cucina.|À côté de la cuisine.|Neben der Küche.|Mutfağın yanında.|کنار آشپزخانه."),
      D("Is your flat big?|¿Tu piso es grande?|Il tuo appartamento è grande?|Ton appartement est grand ?|Ist deine Wohnung groß?|Dairen büyük mü?|آپارتمانت بزرگ است؟",
        "No, it has only two rooms.|No, solo tiene dos habitaciones.|No, ha solo due stanze.|Non, il n'a que deux pièces.|Nein, sie hat nur zwei Zimmer.|Hayır, sadece iki odası var.|نه، فقط دو اتاق دارد.")
    ]
  }),
  U({
    id: "clothes", level: "A1", color: "#E57A3C", icon: "👕",
    title: "Clothes|Ropa|Vestiti|Les vêtements|Kleidung|Kıyafetler|لباس‌ها",
    desc: "Say what you wear and try things on|Di qué llevas y pruébate ropa|Di' cosa indossi e prova i vestiti|Dire ce qu'on porte et essayer des habits|Sagen, was man trägt, und Sachen anprobieren|Ne giydiğini söyle ve kıyafet dene|بگو چه می‌پوشی و لباس امتحان کن",
    words: [
      W("tshirt", "👕", "T-shirt|la camiseta|la maglietta|le t-shirt|das T-Shirt|tişört|تی‌شرت"),
      W("trousers", "👖", "trousers|los pantalones|i pantaloni|le pantalon|die Hose|pantolon|شلوار"),
      W("dress", "👗", "dress|el vestido|il vestito|la robe|das Kleid|elbise|پیراهن"),
      W("shoes", "👟", "shoes|los zapatos|le scarpe|les chaussures|die Schuhe|ayakkabı|کفش"),
      W("hat", "🎩", "hat|el sombrero|il cappello|le chapeau|der Hut|şapka|کلاه"),
      W("coat", "🧥", "coat|el abrigo|il cappotto|le manteau|der Mantel|palto|پالتو"),
      W("socks", "🧦", "socks|los calcetines|i calzini|les chaussettes|die Socken|çorap|جوراب"),
      W("bag", "👜", "bag|el bolso|la borsa|le sac|die Tasche|çanta|کیف")
    ],
    sentences: [
      "I need new {shoes}|Necesito {zapatos} nuevos|Ho bisogno di {scarpe} nuove|J'ai besoin de nouvelles {chaussures}|Ich brauche neue {Schuhe}|Yeni {ayakkabıya} ihtiyacım var|به {کفش} نو نیاز دارم",
      "The {dress} is red|El {vestido} es rojo|Il {vestito} è rosso|La {robe} est rouge|Das {Kleid} ist rot|{Elbise} kırmızı|{پیراهن} قرمز است",
      "Put on your {coat}, it is cold|Ponte el {abrigo}, hace frío|Mettiti il {cappotto}, fa freddo|Mets ton {manteau}, il fait froid|Zieh deinen {Mantel} an, es ist kalt|{Paltonu} giy, hava soğuk|{پالتو} بپوش، هوا سرد است",
      "These {socks} are blue|Estos {calcetines} son azules|Questi {calzini} sono blu|Ces {chaussettes} sont bleues|Diese {Socken} sind blau|Bu {çoraplar} mavi|این {جوراب‌ها} آبی هستند"
    ],
    dialogs: [
      D("Can I try this T-shirt on?|¿Puedo probarme esta camiseta?|Posso provare questa maglietta?|Je peux essayer ce t-shirt ?|Kann ich dieses T-Shirt anprobieren?|Bu tişörtü deneyebilir miyim?|می‌توانم این تی‌شرت را امتحان کنم؟",
        "Of course, the changing room is there.|Claro, el probador está allí.|Certo, il camerino è lì.|Bien sûr, la cabine d'essayage est là-bas.|Natürlich, die Umkleide ist dort.|Tabii, deneme kabini orada.|حتماً، اتاق پرو آنجاست."),
      D("What size do you wear?|¿Qué talla usas?|Che taglia porti?|Quelle taille fais-tu ?|Welche Größe trägst du?|Kaç beden giyiyorsun?|سایزت چند است؟",
        "Medium, I think.|La M, creo.|La M, credo.|Du M, je crois.|M, glaube ich.|M beden, sanırım.|فکر کنم مدیوم.")
    ]
  }),
  U({
    id: "week", level: "A1", color: "#D4573A", icon: "📅",
    title: "Days and time|Días y horas|Giorni e ore|Les jours et l'heure|Tage und Uhrzeit|Günler ve saat|روزها و ساعت",
    desc: "Days of the week and telling the time|Los días de la semana y la hora|I giorni della settimana e l'ora|Les jours de la semaine et l'heure|Wochentage und die Uhrzeit|Haftanın günleri ve saati söylemek|روزهای هفته و گفتن ساعت",
    words: [
      W("monday", "", "Monday|el lunes|il lunedì|le lundi|der Montag|pazartesi|دوشنبه"),
      W("friday", "", "Friday|el viernes|il venerdì|le vendredi|der Freitag|cuma|جمعه"),
      W("sunday", "", "Sunday|el domingo|la domenica|le dimanche|der Sonntag|pazar|یکشنبه"),
      W("week", "📅", "week|la semana|la settimana|la semaine|die Woche|hafta|هفته"),
      W("month", "🗓️", "month|el mes|il mese|le mois|der Monat|ay|ماه"),
      W("year", "", "year|el año|l'anno|l'année|das Jahr|yıl|سال"),
      W("hour", "🕐", "hour|la hora|l'ora|l'heure|die Stunde|saat|ساعت"),
      W("weekend", "", "weekend|el fin de semana|il fine settimana|le week-end|das Wochenende|hafta sonu|آخر هفته")
    ],
    sentences: [
      "On {Monday} I work|El {lunes} trabajo|{Lunedì} lavoro|{Lundi} je travaille|Am {Montag} arbeite ich|{Pazartesi} çalışıyorum|{دوشنبه} کار می‌کنم",
      "See you on {Friday}|Hasta el {viernes}|A {venerdì}|À {vendredi}|Bis {Freitag}|{Cumaya} görüşürüz|{جمعه} می‌بینمت",
      "The film lasts two {hours}|La película dura dos {horas}|Il film dura due {ore}|Le film dure deux {heures}|Der Film dauert zwei {Stunden}|Film iki {saat} sürüyor|فیلم دو {ساعت} طول می‌کشد",
      "I go to Rome next {month}|Voy a Roma el {mes} que viene|Vado a Roma il {mese} prossimo|Je vais à Rome le {mois} prochain|Ich fahre nächsten {Monat} nach Rom|Gelecek {ay} Roma'ya gidiyorum|{ماه} آینده به رم می‌روم"
    ],
    dialogs: [
      D("What time is it?|¿Qué hora es?|Che ore sono?|Quelle heure est-il ?|Wie spät ist es?|Saat kaç?|ساعت چند است؟",
        "It's three o'clock.|Son las tres.|Sono le tre.|Il est trois heures.|Es ist drei Uhr.|Saat üç.|ساعت سه است."),
      D("Are you free on Sunday?|¿Estás libre el domingo?|Sei libero domenica?|Tu es libre dimanche ?|Hast du am Sonntag Zeit?|Pazar günü boş musun?|یکشنبه وقت داری؟",
        "Yes, let's go to the cinema!|Sí, ¡vamos al cine!|Sì, andiamo al cinema!|Oui, allons au cinéma !|Ja, lass uns ins Kino gehen!|Evet, sinemaya gidelim!|بله، بیا برویم سینما!")
    ]
  }),
  U({
    id: "weather", level: "A1", color: "#E8873F", icon: "☀️",
    title: "Weather|El tiempo|Il tempo|La météo|Das Wetter|Hava durumu|آب و هوا",
    desc: "Sun, rain and the seasons|Sol, lluvia y estaciones|Sole, pioggia e stagioni|Le soleil, la pluie et les saisons|Sonne, Regen und Jahreszeiten|Güneş, yağmur ve mevsimler|آفتاب، باران و فصل‌ها",
    words: [
      W("sun", "☀️", "sun|el sol|il sole|le soleil|die Sonne|güneş|خورشید"),
      W("rain", "🌧️", "rain|la lluvia|la pioggia|la pluie|der Regen|yağmur|باران"),
      W("snow", "❄️", "snow|la nieve|la neve|la neige|der Schnee|kar|برف"),
      W("wind", "💨", "wind|el viento|il vento|le vent|der Wind|rüzgâr|باد"),
      W("cloud", "☁️", "cloud|la nube|la nuvola|le nuage|die Wolke|bulut|ابر"),
      W("hot", "🥵", "hot|caluroso|caldo|chaud|heiß|sıcak|گرم"),
      W("cold", "🥶", "cold|frío|freddo|froid|kalt|soğuk|سرد"),
      W("winter", "⛄", "winter|el invierno|l'inverno|l'hiver|der Winter|kış|زمستان")
    ],
    sentences: [
      "Today it is very {cold}|Hoy hace mucho {frío}|Oggi fa molto {freddo}|Aujourd'hui il fait très {froid}|Heute ist es sehr {kalt}|Bugün hava çok {soğuk}|امروز هوا خیلی {سرد} است",
      "I love the {snow}|Me encanta la {nieve}|Adoro la {neve}|J'adore la {neige}|Ich liebe den {Schnee}|{Karı} çok seviyorum|من {برف} را دوست دارم",
      "The {sun} is shining|Brilla el {sol}|Splende il {sole}|Le {soleil} brille|Die {Sonne} scheint|{Güneş} parlıyor|{خورشید} می‌درخشد",
      "In {winter} it snows|En {invierno} nieva|In {inverno} nevica|En {hiver} il neige|Im {Winter} schneit es|{Kışın} kar yağar|در {زمستان} برف می‌بارد"
    ],
    dialogs: [
      D("What's the weather like today?|¿Qué tiempo hace hoy?|Che tempo fa oggi?|Quel temps fait-il aujourd'hui ?|Wie ist das Wetter heute?|Bugün hava nasıl?|امروز هوا چطور است؟",
        "It's sunny and warm.|Hace sol y calor.|C'è il sole e fa caldo.|Il fait beau et chaud.|Es ist sonnig und warm.|Güneşli ve sıcak.|آفتابی و گرم است."),
      D("Is it raining?|¿Está lloviendo?|Sta piovendo?|Il pleut ?|Regnet es?|Yağmur yağıyor mu?|باران می‌بارد؟",
        "Yes, take an umbrella.|Sí, lleva un paraguas.|Sì, prendi un ombrello.|Oui, prends un parapluie.|Ja, nimm einen Regenschirm mit.|Evet, şemsiye al.|بله، چتر بردار.")
    ]
  }),
  U({
    id: "freetime", level: "A1", color: "#C9502F", icon: "🎸",
    title: "Free time|Tiempo libre|Tempo libero|Les loisirs|Freizeit|Boş zaman|اوقات فراغت",
    desc: "Hobbies, music and sport|Aficiones, música y deporte|Hobby, musica e sport|Les passe-temps, la musique et le sport|Hobbys, Musik und Sport|Hobiler, müzik ve spor|سرگرمی، موسیقی و ورزش",
    words: [
      W("music", "🎵", "music|la música|la musica|la musique|die Musik|müzik|موسیقی"),
      W("film", "🎬", "film|la película|il film|le film|der Film|film|فیلم"),
      W("football", "⚽", "football|el fútbol|il calcio|le football|der Fußball|futbol|فوتبال"),
      W("read", "📖", "to read|leer|leggere|lire|lesen|okumak|خواندن"),
      W("swim", "🏊", "to swim|nadar|nuotare|nager|schwimmen|yüzmek|شنا کردن"),
      W("dance", "💃", "to dance|bailar|ballare|danser|tanzen|dans etmek|رقصیدن"),
      W("guitar", "🎸", "guitar|la guitarra|la chitarra|la guitare|die Gitarre|gitar|گیتار"),
      W("game", "🎲", "game|el juego|il gioco|le jeu|das Spiel|oyun|بازی")
    ],
    sentences: [
      "I like {music}|Me gusta la {música}|Mi piace la {musica}|J'aime la {musique}|Ich mag {Musik}|{Müziği} severim|من {موسیقی} دوست دارم",
      "We play {football} on Saturday|Jugamos al {fútbol} el sábado|Giochiamo a {calcio} sabato|Nous jouons au {football} samedi|Wir spielen am Samstag {Fußball}|Cumartesi {futbol} oynuyoruz|شنبه {فوتبال} بازی می‌کنیم",
      "My sister plays the {guitar}|Mi hermana toca la {guitarra}|Mia sorella suona la {chitarra}|Ma sœur joue de la {guitare}|Meine Schwester spielt {Gitarre}|Kız kardeşim {gitar} çalıyor|خواهرم {گیتار} می‌زند",
      "In the evening I {read} a book|Por la noche {leo} un libro|La sera {leggo} un libro|Le soir je {lis} un livre|Am Abend {lese} ich ein Buch|Akşam kitap {okurum}|عصرها کتاب {می‌خوانم}"
    ],
    dialogs: [
      D("What do you do in your free time?|¿Qué haces en tu tiempo libre?|Cosa fai nel tempo libero?|Qu'est-ce que tu fais pendant ton temps libre ?|Was machst du in deiner Freizeit?|Boş zamanında ne yaparsın?|در وقت آزادت چه کار می‌کنی؟",
        "I swim and I play the guitar.|Nado y toco la guitarra.|Nuoto e suono la chitarra.|Je nage et je joue de la guitare.|Ich schwimme und spiele Gitarre.|Yüzerim ve gitar çalarım.|شنا می‌کنم و گیتار می‌زنم."),
      D("Do you want to dance?|¿Quieres bailar?|Vuoi ballare?|Tu veux danser ?|Willst du tanzen?|Dans etmek ister misin?|می‌خواهی برقصی؟",
        "Sure, I love this song!|¡Claro, me encanta esta canción!|Certo, adoro questa canzone!|Bien sûr, j'adore cette chanson !|Klar, ich liebe dieses Lied!|Tabii, bu şarkıya bayılıyorum!|حتماً، عاشق این آهنگم!")
    ]
  })
];
