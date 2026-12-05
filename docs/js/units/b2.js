// B2 units (added to the two in content.js). Order: en | es | it | fr | de | tr | fa | ru
import { U, W, D } from "./helpers.js";

export const B2 = [
  U({
    id: "media", level: "B2", color: "#B35A2C", icon: "📰",
    title: "News and media|Noticias y medios|Notizie e media|L'info et les médias|Nachrichten und Medien|Haberler ve medya|اخبار و رسانه‌ها|Новости и СМИ",
    desc: "Judge sources and discuss the press|Valora las fuentes y habla de la prensa|Valuta le fonti e parla della stampa|Juger les sources et parler de la presse|Quellen beurteilen und über die Presse sprechen|Kaynakları değerlendir ve basını tartış|منابع را ارزیابی کن و درباره مطبوعات بحث کن|Оценивай источники и обсуждай прессу",
    words: [
      W("headline", "", "headline|el titular|il titolo|le gros titre|die Schlagzeile|manşet|تیتر|заголовок"),
      W("journalist", "", "journalist|el periodista|il giornalista|le journaliste|der Journalist|gazeteci|روزنامه‌نگار|журналист"),
      W("source", "", "source|la fuente|la fonte|la source|die Quelle|kaynak|منبع|источник"),
      W("reliable", "", "reliable|fiable|affidabile|fiable|zuverlässig|güvenilir|قابل اعتماد|надёжный"),
      W("audience", "", "audience|la audiencia|il pubblico|le public|das Publikum|izleyici kitlesi|مخاطبان|аудитория"),
      W("broadcast", "📡", "to broadcast|emitir|trasmettere|diffuser|senden|yayınlamak|پخش کردن|транслировать"),
      W("censorship", "", "censorship|la censura|la censura|la censure|die Zensur|sansür|سانسور|цензура"),
      W("subscription", "", "subscription|la suscripción|l'abbonamento|l'abonnement|das Abonnement|abonelik|اشتراک|подписка")
    ],
    sentences: [
      "Always check the {source} before sharing a story|Comprueba siempre la {fuente} antes de compartir una noticia|Controlla sempre la {fonte} prima di condividere una notizia|Vérifie toujours la {source} avant de partager une info|Prüfe immer die {Quelle}, bevor du eine Meldung teilst|Bir haberi paylaşmadan önce her zaman {kaynağı} kontrol et|پیش از هم‌رسانی یک خبر همیشه {منبع} را بررسی کن|Всегда проверяй {источник}, прежде чем делиться новостью",
      "The {headline} was misleading|El {titular} era engañoso|Il {titolo} era fuorviante|Le {titre} était trompeur|Die {Schlagzeile} war irreführend|{Manşet} yanıltıcıydı|{تیتر} گمراه‌کننده بود|{Заголовок} вводил в заблуждение",
      "The interview will be {broadcast} live tonight|La entrevista se {emitirá} en directo esta noche|L'intervista sarà {trasmessa} in diretta stasera|L'interview sera {diffusée} en direct ce soir|Das Interview wird heute Abend live {gesendet}|Röportaj bu akşam canlı {yayınlanacak}|مصاحبه امشب به‌طور زنده {پخش} می‌شود|Интервью будут {транслировать} в прямом эфире сегодня вечером",
      "Many newspapers now depend on online {subscriptions}|Muchos periódicos dependen ahora de las {suscripciones} digitales|Molti giornali ora dipendono dagli {abbonamenti} online|Beaucoup de journaux dépendent désormais des {abonnements} en ligne|Viele Zeitungen leben heute von digitalen {Abonnements}|Birçok gazete artık çevrimiçi {aboneliklere} bağlı|بسیاری از روزنامه‌ها اکنون به {اشتراک‌های} آنلاین وابسته‌اند|Многие газеты теперь зависят от онлайн-{подписок}"
    ],
    dialogs: [
      D("Where do you usually get your news from?|¿De dónde sueles sacar las noticias?|Da dove prendi di solito le notizie?|Où est-ce que tu t'informes d'habitude ?|Woher bekommst du normalerweise deine Nachrichten?|Haberleri genelde nereden takip ediyorsun?|معمولاً اخبار را از کجا دنبال می‌کنی؟|Откуда ты обычно узнаёшь новости?",
        "Mostly from a couple of podcasts and one reliable newspaper.|Sobre todo de un par de pódcast y un periódico fiable.|Soprattutto da un paio di podcast e da un giornale affidabile.|Surtout de quelques podcasts et d'un journal fiable.|Hauptsächlich aus ein paar Podcasts und einer zuverlässigen Zeitung.|Çoğunlukla birkaç podcast'ten ve güvenilir bir gazeteden.|بیشتر از چند پادکست و یک روزنامه معتبر.|В основном из пары подкастов и одной надёжной газеты."),
      D("Do you think journalists should reveal their sources?|¿Crees que los periodistas deberían revelar sus fuentes?|Pensi che i giornalisti dovrebbero rivelare le loro fonti?|Penses-tu que les journalistes devraient révéler leurs sources ?|Findest du, dass Journalisten ihre Quellen offenlegen sollten?|Sence gazeteciler kaynaklarını açıklamalı mı?|به نظرت روزنامه‌نگاران باید منابعشان را فاش کنند؟|Как ты думаешь, журналисты должны раскрывать свои источники?",
        "Not always; protecting them is essential for a free press.|No siempre; protegerlas es esencial para una prensa libre.|Non sempre; proteggerle è essenziale per una stampa libera.|Pas toujours ; les protéger est essentiel à une presse libre.|Nicht immer; ihr Schutz ist für eine freie Presse unerlässlich.|Her zaman değil; onları korumak özgür basın için şart.|نه همیشه؛ محافظت از آن‌ها برای مطبوعات آزاد ضروری است.|Не всегда; защищать их необходимо для свободной прессы.")
    ]
  }),
  U({
    id: "cities", level: "B2", color: "#A65230", icon: "🌆",
    title: "City life|La vida en la ciudad|La vita in città|La vie en ville|Leben in der Stadt|Şehir hayatı|زندگی شهری|Жизнь в городе",
    desc: "Housing, traffic and what makes a city liveable|Vivienda, tráfico y ciudades habitables|Casa, traffico e città vivibili|Le logement, la circulation et la qualité de vie|Wohnen, Verkehr und lebenswerte Städte|Konut, trafik ve yaşanabilir şehirler|مسکن، ترافیک و شهرهای قابل‌زندگی|Жильё, транспорт и то, что делает город удобным для жизни",
    words: [
      W("traffic", "🚦", "traffic|el tráfico|il traffico|la circulation|der Verkehr|trafik|ترافیک|движение"),
      W("suburbs", "🏘️", "suburbs|las afueras|la periferia|la banlieue|der Stadtrand|banliyö|حومه شهر|пригород"),
      W("pedestrian", "🚶", "pedestrian|el peatón|il pedone|le piéton|der Fußgänger|yaya|عابر پیاده|пешеход"),
      W("commute", "", "commute|el trayecto|il tragitto|le trajet|der Arbeitsweg|işe gidiş geliş|رفت‌وآمد|дорога на работу"),
      W("crowded", "", "crowded|abarrotado|affollato|bondé|überfüllt|kalabalık|شلوغ|переполненный"),
      W("skyscraper", "🏙️", "skyscraper|el rascacielos|il grattacielo|le gratte-ciel|das Hochhaus|gökdelen|آسمان‌خراش|небоскрёб"),
      W("neighbourhood", "", "neighbourhood|el barrio|il quartiere|le quartier|das Viertel|mahalle|محله|район"),
      W("housing", "", "housing|la vivienda|l'alloggio|le logement|der Wohnraum|konut|مسکن|жильё")
    ],
    sentences: [
      "My {commute} takes almost an hour each way|Mi {trayecto} dura casi una hora en cada sentido|Il mio {tragitto} dura quasi un'ora per tratta|Mon {trajet} dure presque une heure dans chaque sens|Mein {Arbeitsweg} dauert pro Strecke fast eine Stunde|İşe {gidiş} tek yön neredeyse bir saat sürüyor|{رفت‌وآمد} من هر مسیر تقریباً یک ساعت طول می‌کشد|{Дорога} на работу занимает почти час в одну сторону",
      "The centre is closed to cars and open only to {pedestrians}|El centro está cerrado a los coches y abierto solo a los {peatones}|Il centro è chiuso alle auto e aperto solo ai {pedoni}|Le centre est fermé aux voitures et réservé aux {piétons}|Die Innenstadt ist für Autos gesperrt und nur für {Fußgänger} offen|Merkez araçlara kapalı ve sadece {yayalara} açık|مرکز شهر به روی خودروها بسته و فقط برای {عابران} پیاده باز است|Центр закрыт для машин и открыт только для {пешеходов}",
      "Young people can't afford {housing} in the city centre|Los jóvenes no pueden pagar una {vivienda} en el centro|I giovani non possono permettersi un {alloggio} in centro|Les jeunes n'ont pas les moyens de se payer un {logement} en centre-ville|Junge Leute können sich keinen {Wohnraum} in der Innenstadt leisten|Gençler şehir merkezinde {konut} alamıyor|جوانان توان خرید {مسکن} در مرکز شهر را ندارند|Молодым людям не по карману {жильё} в центре города",
      "The trains are always {crowded} at rush hour|Los trenes siempre van {abarrotados} en hora punta|I treni sono sempre {affollati} nell'ora di punta|Les trains sont toujours {bondés} aux heures de pointe|Die Züge sind im Berufsverkehr immer {überfüllt}|Trenler yoğun saatlerde hep {kalabalık}|قطارها در ساعت اوج همیشه {شلوغ} هستند|В час пик поезда всегда {переполнены}"
    ],
    dialogs: [
      D("Would you rather live in the centre or in the suburbs?|¿Prefieres vivir en el centro o en las afueras?|Preferiresti vivere in centro o in periferia?|Tu préférerais vivre en centre-ville ou en banlieue ?|Würdest du lieber im Zentrum oder am Stadtrand wohnen?|Merkezde mi yaşamayı tercih edersin, banliyöde mi?|ترجیح می‌دهی در مرکز شهر زندگی کنی یا در حومه؟|Ты бы предпочёл жить в центре или в пригороде?",
        "In the suburbs: it's quieter, even if the commute is longer.|En las afueras: es más tranquilo, aunque el trayecto sea más largo.|In periferia: è più tranquillo, anche se il tragitto è più lungo.|En banlieue : c'est plus calme, même si le trajet est plus long.|Am Stadtrand: Es ist ruhiger, auch wenn der Weg länger ist.|Banliyöde: yol daha uzun olsa da daha sakin.|در حومه: آرام‌تر است، حتی اگر رفت‌وآمد طولانی‌تر باشد.|В пригороде: там тише, даже если дорога дольше."),
      D("What would make our city more liveable?|¿Qué haría nuestra ciudad más habitable?|Cosa renderebbe la nostra città più vivibile?|Qu'est-ce qui rendrait notre ville plus agréable à vivre ?|Was würde unsere Stadt lebenswerter machen?|Şehrimizi daha yaşanabilir kılan ne olurdu?|چه چیزی شهر ما را قابل‌زندگی‌تر می‌کند؟|Что сделало бы наш город удобнее для жизни?",
        "More green spaces and better public transport.|Más zonas verdes y un transporte público mejor.|Più spazi verdi e trasporti pubblici migliori.|Plus d'espaces verts et de meilleurs transports en commun.|Mehr Grünflächen und besserer Nahverkehr.|Daha fazla yeşil alan ve daha iyi toplu taşıma.|فضای سبز بیشتر و حمل‌ونقل عمومی بهتر.|Больше зелёных зон и лучший общественный транспорт.")
    ]
  }),
  U({
    id: "consumers", level: "B2", color: "#C1622E", icon: "🛍️",
    title: "Consumer habits|Hábitos de consumo|Abitudini di consumo|La consommation|Konsumverhalten|Tüketim alışkanlıkları|عادت‌های مصرف|Потребительские привычки",
    desc: "Advertising, brands and buying less|Publicidad, marcas y comprar menos|Pubblicità, marchi e comprare meno|La publicité, les marques et consommer moins|Werbung, Marken und weniger kaufen|Reklam, markalar ve daha az tüketmek|تبلیغات، برندها و کمتر خریدن|Реклама, бренды и как покупать меньше",
    words: [
      W("advertising", "📢", "advertising|la publicidad|la pubblicità|la publicité|die Werbung|reklam|تبلیغات|реклама"),
      W("brand", "", "brand|la marca|il marchio|la marque|die Marke|marka|برند|бренд"),
      W("persuade", "", "to persuade|convencer|convincere|convaincre|überzeugen|ikna etmek|متقاعد کردن|убеждать"),
      W("consumer", "", "consumer|el consumidor|il consumatore|le consommateur|der Verbraucher|tüketici|مصرف‌کننده|потребитель"),
      W("bargain", "", "bargain|la ganga|l'affare|la bonne affaire|das Schnäppchen|kelepir|به‌صرفه|выгодная покупка"),
      W("secondhand", "♻️", "second-hand|de segunda mano|di seconda mano|d'occasion|gebraucht|ikinci el|دست‌دوم|подержанный"),
      W("waste", "🚮", "to waste|desperdiciar|sprecare|gaspiller|verschwenden|israf etmek|هدر دادن|тратить впустую"),
      W("quality", "", "quality|la calidad|la qualità|la qualité|die Qualität|kalite|کیفیت|качество")
    ],
    sentences: [
      "{Advertising} creates needs we didn't know we had|La {publicidad} crea necesidades que no sabíamos que teníamos|La {pubblicità} crea bisogni che non sapevamo di avere|La {publicité} crée des besoins que nous ne soupçonnions pas|{Werbung} schafft Bedürfnisse, von denen wir nichts wussten|{Reklam} sahip olduğumuzu bilmediğimiz ihtiyaçlar yaratır|{تبلیغات} نیازهایی می‌سازد که نمی‌دانستیم داریم|{Реклама} создаёт потребности, о которых мы не подозревали",
      "I prefer paying more for better {quality}|Prefiero pagar más por una mejor {calidad}|Preferisco pagare di più per una {qualità} migliore|Je préfère payer plus cher pour une meilleure {qualité}|Ich zahle lieber mehr für bessere {Qualität}|Daha iyi {kalite} için fazla ödemeyi tercih ederim|ترجیح می‌دهم برای {کیفیت} بهتر بیشتر بپردازم|Я предпочитаю платить больше за лучшее {качество}",
      "We {waste} a third of the food we buy|{Desperdiciamos} un tercio de la comida que compramos|{Sprechiamo} un terzo del cibo che compriamo|Nous {gaspillons} un tiers de la nourriture que nous achetons|Wir {verschwenden} ein Drittel der Lebensmittel, die wir kaufen|Aldığımız yiyeceklerin üçte birini {israf} ediyoruz|یک‌سوم غذایی را که می‌خریم {هدر} می‌دهیم|Мы {выбрасываем} треть еды, которую покупаем",
      "At that price, it's a real {bargain}|A ese precio, es una auténtica {ganga}|A quel prezzo è un vero {affare}|À ce prix-là, c'est une vraie {affaire}|Zu dem Preis ist das ein echtes {Schnäppchen}|O fiyata gerçek bir {kelepir}|با این قیمت، واقعاً {به‌صرفه} است|За такую цену это настоящая {находка}"
    ],
    dialogs: [
      D("Why do you buy so many second-hand clothes?|¿Por qué compras tanta ropa de segunda mano?|Perché compri tanti vestiti di seconda mano?|Pourquoi achètes-tu autant de vêtements d'occasion ?|Warum kaufst du so viel gebrauchte Kleidung?|Neden bu kadar çok ikinci el kıyafet alıyorsun?|چرا این‌قدر لباس دست‌دوم می‌خری؟|Почему ты покупаешь столько подержанной одежды?",
        "It's cheaper, and fast fashion does a lot of damage to the planet.|Es más barato, y la moda rápida hace mucho daño al planeta.|Costa meno, e il fast fashion danneggia molto il pianeta.|C'est moins cher, et la mode jetable abîme beaucoup la planète.|Es ist billiger, und Fast Fashion schadet dem Planeten sehr.|Daha ucuz, ve hızlı moda gezegene çok zarar veriyor.|ارزان‌تر است، و مد سریع به سیاره آسیب زیادی می‌زند.|Это дешевле, а быстрая мода сильно вредит планете."),
      D("Do adverts influence what you buy?|¿Los anuncios influyen en lo que compras?|La pubblicità influenza i tuoi acquisti?|La publicité influence-t-elle tes achats ?|Beeinflusst Werbung, was du kaufst?|Reklamlar aldıklarını etkiliyor mu?|آیا تبلیغات روی خریدهایت تأثیر می‌گذارد؟|Реклама влияет на то, что ты покупаешь?",
        "More than I'd like to admit, to be honest.|Más de lo que me gustaría admitir, la verdad.|Più di quanto vorrei ammettere, a dire il vero.|Plus que je ne voudrais l'admettre, honnêtement.|Ehrlich gesagt mehr, als ich zugeben möchte.|Açıkçası kabul etmek istediğimden fazla.|راستش بیشتر از آنچه دوست دارم اعتراف کنم.|Честно говоря, больше, чем мне хотелось бы признать.")
    ]
  }),
  U({
    id: "education", level: "B2", color: "#9C4A2C", icon: "🏫",
    title: "Education systems|Sistemas educativos|Sistemi scolastici|Les systèmes éducatifs|Bildungssysteme|Eğitim sistemleri|نظام‌های آموزشی|Системы образования",
    desc: "Discuss schools, grades and fees|Habla de colegios, notas y tasas|Parla di scuole, voti e tasse universitarie|Parler d'école, de notes et de frais de scolarité|Über Schulen, Noten und Gebühren diskutieren|Okullar, notlar ve ücretler hakkında tartış|درباره مدرسه، نمره و شهریه بحث کن|Обсуждай школы, оценки и плату за обучение",
    words: [
      W("curriculum", "", "curriculum|el plan de estudios|il programma|le programme|der Lehrplan|müfredat|برنامه آموزشی|учебная программа"),
      W("compulsory", "", "compulsory|obligatorio|obbligatorio|obligatoire|verpflichtend|zorunlu|اجباری|обязательный"),
      W("grade", "🅰️", "grade|la nota|il voto|la note|die Note|not|نمره|оценка"),
      W("skill", "🛠️", "skill|la habilidad|la competenza|la compétence|die Fähigkeit|beceri|مهارت|навык"),
      W("fees", "", "tuition fees|las tasas|le tasse universitarie|les frais de scolarité|die Studiengebühren|okul ücreti|شهریه|плата за обучение"),
      W("graduate", "🎓", "to graduate|graduarse|laurearsi|obtenir son diplôme|den Abschluss machen|mezun olmak|فارغ‌التحصیل شدن|окончить"),
      W("fail", "", "to fail|suspender|essere bocciato|échouer|durchfallen|kalmak|رد شدن|провалить"),
      W("discipline", "", "discipline|la disciplina|la disciplina|la discipline|die Disziplin|disiplin|انضباط|дисциплина")
    ],
    sentences: [
      "School is {compulsory} until the age of sixteen|La escuela es {obligatoria} hasta los dieciséis años|La scuola è {obbligatoria} fino ai sedici anni|L'école est {obligatoire} jusqu'à seize ans|Der Schulbesuch ist bis sechzehn {verpflichtend}|Okul on altı yaşına kadar {zorunlu}|مدرسه تا شانزده سالگی {اجباری} است|Школа {обязательна} до шестнадцати лет",
      "Schools should teach practical {skills} as well|Los colegios también deberían enseñar {habilidades} prácticas|Le scuole dovrebbero insegnare anche {competenze} pratiche|L'école devrait aussi enseigner des {compétences} pratiques|Schulen sollten auch praktische {Fähigkeiten} vermitteln|Okullar pratik {becerileri} de öğretmeli|مدارس باید {مهارت‌های} عملی را هم آموزش دهند|Школы должны учить и практическим {навыкам}",
      "She {graduated} with excellent results|Se {graduó} con excelentes resultados|Si è {laureata} con ottimi voti|Elle a obtenu son {diplôme} avec d'excellents résultats|Sie hat ihren {Abschluss} mit Bestnoten gemacht|Mükemmel bir dereceyle {mezun} oldu|با نتایج عالی {فارغ‌التحصیل} شد|Она {окончила} учёбу с отличными результатами",
      "Tuition {fees} have doubled in ten years|Las {tasas} universitarias se han duplicado en diez años|Le {tasse} universitarie sono raddoppiate in dieci anni|Les {frais} de scolarité ont doublé en dix ans|Die {Studiengebühren} haben sich in zehn Jahren verdoppelt|Okul {ücretleri} on yılda iki katına çıktı|{شهریه‌ها} در ده سال دو برابر شده است|{Плата} за обучение выросла вдвое за десять лет"
    ],
    dialogs: [
      D("Should homework be banned in primary schools?|¿Deberían prohibirse los deberes en primaria?|Bisognerebbe abolire i compiti alle elementari?|Faudrait-il interdire les devoirs à l'école primaire ?|Sollten Hausaufgaben in der Grundschule verboten werden?|İlkokullarda ödev yasaklanmalı mı?|آیا باید تکلیف در دبستان ممنوع شود؟|Нужно ли запретить домашние задания в начальной школе?",
        "Not banned, but reduced, so children have time to play.|Prohibirse no, pero sí reducirse, para que los niños tengan tiempo de jugar.|Non abolire, ma ridurre, così i bambini hanno tempo per giocare.|Pas interdire, mais réduire, pour que les enfants aient le temps de jouer.|Nicht verboten, aber reduziert, damit Kinder Zeit zum Spielen haben.|Yasaklanmamalı ama azaltılmalı, böylece çocukların oyun oynamaya vakti olur.|ممنوع نه، اما کمتر شود تا بچه‌ها وقت بازی داشته باشند.|Не запретить, а сократить, чтобы у детей было время играть."),
      D("What did you think of your school system?|¿Qué te parecía el sistema educativo de tu país?|Cosa pensavi del tuo sistema scolastico?|Que pensais-tu de ton système scolaire ?|Was hast du von deinem Schulsystem gehalten?|Okul sistemin hakkında ne düşünüyordun?|نظرت درباره نظام آموزشی‌ات چه بود؟|Что ты думаешь о своей школьной системе?",
        "It focused too much on memorising and too little on creativity.|Se centraba demasiado en memorizar y muy poco en la creatividad.|Puntava troppo sulla memoria e troppo poco sulla creatività.|Il misait trop sur le par cœur et pas assez sur la créativité.|Es setzte zu sehr auf Auswendiglernen und zu wenig auf Kreativität.|Ezbere çok, yaratıcılığa ise çok az odaklanıyordu.|بیش از حد روی حفظ کردن و خیلی کم روی خلاقیت تمرکز داشت.|Она слишком много внимания уделяла зубрёжке и слишком мало — творчеству.")
    ]
  }),
  U({
    id: "migration", level: "B2", color: "#B04E2E", icon: "🌍",
    title: "Migration and identity|Migración e identidad|Migrazione e identità|Migration et identité|Migration und Identität|Göç ve kimlik|مهاجرت و هویت|Миграция и идентичность",
    desc: "Moving abroad, roots and belonging|Emigrar, raíces y pertenencia|Trasferirsi all'estero, radici e appartenenza|Partir à l'étranger, les racines et l'appartenance|Auswandern, Wurzeln und Zugehörigkeit|Yurt dışına taşınmak, kökler ve aidiyet|مهاجرت، ریشه‌ها و احساس تعلق|Переезд за границу, корни и чувство принадлежности",
    words: [
      W("immigrant", "", "immigrant|el inmigrante|l'immigrato|l'immigré|der Einwanderer|göçmen|مهاجر|иммигрант"),
      W("identity", "🪪", "identity|la identidad|l'identità|l'identité|die Identität|kimlik|هویت|идентичность"),
      W("integrate", "", "to integrate|integrarse|integrarsi|s'intégrer|sich integrieren|uyum sağlamak|سازگار شدن|интегрироваться"),
      W("border", "", "border|la frontera|il confine|la frontière|die Grenze|sınır|مرز|граница"),
      W("refugee", "", "refugee|el refugiado|il rifugiato|le réfugié|der Flüchtling|mülteci|پناهنده|беженец"),
      W("roots", "🌱", "roots|las raíces|le radici|les racines|die Wurzeln|kökler|ریشه‌ها|корни"),
      W("citizenship", "🛂", "citizenship|la ciudadanía|la cittadinanza|la citoyenneté|die Staatsbürgerschaft|vatandaşlık|شهروندی|гражданство"),
      W("diversity", "", "diversity|la diversidad|la diversità|la diversité|die Vielfalt|çeşitlilik|تنوع|разнообразие")
    ],
    sentences: [
      "Learning the language helps you {integrate} faster|Aprender el idioma te ayuda a {integrarte} más rápido|Imparare la lingua ti aiuta a {integrarti} più in fretta|Apprendre la langue aide à s'{intégrer} plus vite|Die Sprache zu lernen hilft, sich schneller zu {integrieren}|Dili öğrenmek daha hızlı {uyum} sağlamana yardımcı olur|یادگیری زبان کمک می‌کند سریع‌تر با جامعه {سازگار} شوی|Изучение языка помогает быстрее {интегрироваться}",
      "Thousands of people crossed the {border} last month|Miles de personas cruzaron la {frontera} el mes pasado|Migliaia di persone hanno attraversato il {confine} il mese scorso|Des milliers de personnes ont franchi la {frontière} le mois dernier|Tausende Menschen haben letzten Monat die {Grenze} überquert|Geçen ay binlerce kişi {sınırı} geçti|ماه گذشته هزاران نفر از {مرز} عبور کردند|В прошлом месяце {границу} пересекли тысячи людей",
      "Although I was born here, my {roots} are in Iran|Aunque nací aquí, mis {raíces} están en Irán|Anche se sono nato qui, le mie {radici} sono in Iran|Même si je suis né ici, mes {racines} sont en Iran|Obwohl ich hier geboren bin, liegen meine {Wurzeln} im Iran|Burada doğmuş olsam da {köklerim} İran'da|با اینکه اینجا به دنیا آمده‌ام، {ریشه‌هایم} در ایران است|Хотя я родился здесь, мои {корни} — в Иране",
      "Cultural {diversity} makes the city richer|La {diversidad} cultural enriquece la ciudad|La {diversità} culturale arricchisce la città|La {diversité} culturelle enrichit la ville|Kulturelle {Vielfalt} bereichert die Stadt|Kültürel {çeşitlilik} şehri zenginleştiriyor|{تنوع} فرهنگی شهر را غنی‌تر می‌کند|Культурное {разнообразие} делает город богаче"
    ],
    dialogs: [
      D("Was it hard to adapt when you moved abroad?|¿Te costó adaptarte cuando te mudaste al extranjero?|È stato difficile adattarti quando ti sei trasferito all'estero?|As-tu eu du mal à t'adapter quand tu es parti à l'étranger ?|War es schwer, dich einzugewöhnen, als du ins Ausland gezogen bist?|Yurt dışına taşındığında uyum sağlamak zor oldu mu?|وقتی به خارج رفتی، سازگار شدن سخت بود؟|Тебе было трудно привыкнуть, когда ты переехал за границу?",
        "At first, yes; I missed my family and didn't understand the jokes.|Al principio sí; echaba de menos a mi familia y no entendía los chistes.|All'inizio sì; mi mancava la famiglia e non capivo le battute.|Au début, oui ; ma famille me manquait et je ne comprenais pas les blagues.|Am Anfang schon; ich habe meine Familie vermisst und die Witze nicht verstanden.|Başta evet; ailemi özlüyordum ve esprileri anlamıyordum.|اول بله؛ دلتنگ خانواده‌ام بودم و شوخی‌ها را نمی‌فهمیدم.|Сначала да; я скучал по семье и не понимал шуток."),
      D("Do you feel more Italian or more Iranian?|¿Te sientes más italiano o más iraní?|Ti senti più italiano o più iraniano?|Tu te sens plus italien ou plus iranien ?|Fühlst du dich eher als Italiener oder als Iraner?|Kendini daha çok İtalyan mı yoksa İranlı mı hissediyorsun?|بیشتر احساس ایتالیایی بودن می‌کنی یا ایرانی بودن؟|Ты чувствуешь себя больше итальянцем или иранцем?",
        "Both: having two identities is a gift, not a problem.|Ambas cosas: tener dos identidades es un regalo, no un problema.|Entrambi: avere due identità è un dono, non un problema.|Les deux : avoir deux identités est une chance, pas un problème.|Beides: Zwei Identitäten zu haben ist ein Geschenk, kein Problem.|İkisi de: iki kimliğe sahip olmak bir sorun değil, bir armağan.|هر دو: داشتن دو هویت یک موهبت است، نه یک مشکل.|И тем, и другим: две идентичности — это подарок, а не проблема.")
    ]
  }),
  U({
    id: "tourism", level: "B2", color: "#C76D37", icon: "🗺️",
    title: "Tourism|Turismo|Turismo|Le tourisme|Tourismus|Turizm|گردشگری|Туризм",
    desc: "Travel responsibly and avoid tourist traps|Viaja de forma responsable y evita las trampas para turistas|Viaggia in modo responsabile ed evita le trappole per turisti|Voyager de façon responsable et éviter les pièges à touristes|Verantwortungsvoll reisen und Touristenfallen meiden|Sorumlu seyahat et ve turist tuzaklarından kaçın|مسئولانه سفر کن و از تله‌های توریستی دوری کن|Путешествуй ответственно и избегай туристических ловушек",
    words: [
      W("destination", "📍", "destination|el destino|la destinazione|la destination|das Reiseziel|destinasyon|مقصد|направление"),
      W("accommodation", "🏨", "accommodation|el alojamiento|la sistemazione|l'hébergement|die Unterkunft|konaklama|اقامتگاه|размещение"),
      W("landmark", "🗽", "landmark|el monumento|il monumento|le monument|das Wahrzeichen|simge yapı|بنای شاخص|достопримечательность"),
      W("local", "", "local|el habitante|l'abitante|l'habitant|der Einheimische|yerli halk|ساکن محلی|местный"),
      W("authentic", "", "authentic|auténtico|autentico|authentique|authentisch|otantik|اصیل|подлинный"),
      W("reserve", "", "to book|reservar|prenotare|réserver|buchen|rezervasyon yapmak|رزرو کردن|бронировать"),
      W("guide", "🧭", "guide|el guía|la guida|le guide|der Reiseführer|rehber|راهنما|гид"),
      W("impact", "", "impact|el impacto|l'impatto|l'impact|die Auswirkung|etki|تأثیر|влияние")
    ],
    sentences: [
      "Venice has become a victim of its own success as a {destination}|Venecia se ha convertido en víctima de su éxito como {destino}|Venezia è diventata vittima del suo successo come {destinazione}|Venise est devenue victime de son succès en tant que {destination}|Venedig ist Opfer seines Erfolgs als {Reiseziel} geworden|Venedik bir {destinasyon} olarak kendi başarısının kurbanı oldu|ونیز قربانی موفقیت خود به‌عنوان یک {مقصد} شده است|Венеция стала жертвой собственного успеха как туристическое {направление}",
      "Cheap {accommodation} is hard to find in summer|Es difícil encontrar {alojamiento} barato en verano|D'estate è difficile trovare una {sistemazione} economica|Il est difficile de trouver un {hébergement} bon marché en été|Im Sommer ist eine günstige {Unterkunft} schwer zu finden|Yazın ucuz {konaklama} bulmak zor|در تابستان پیدا کردن {اقامتگاه} ارزان سخت است|Летом трудно найти недорогое {размещение}",
      "Tourism has a huge {impact} on local prices|El turismo tiene un enorme {impacto} en los precios locales|Il turismo ha un enorme {impatto} sui prezzi locali|Le tourisme a un énorme {impact} sur les prix locaux|Der Tourismus hat enorme {Auswirkungen} auf die Preise vor Ort|Turizmin yerel fiyatlar üzerinde büyük bir {etkisi} var|گردشگری {تأثیر} زیادی بر قیمت‌های محلی دارد|Туризм оказывает огромное {влияние} на местные цены",
      "We wanted an {authentic} experience, not a tourist trap|Queríamos una experiencia {auténtica}, no una trampa para turistas|Volevamo un'esperienza {autentica}, non una trappola per turisti|Nous voulions une expérience {authentique}, pas un piège à touristes|Wir wollten ein {authentisches} Erlebnis, keine Touristenfalle|Turist tuzağı değil, {otantik} bir deneyim istiyorduk|ما یک تجربه {اصیل} می‌خواستیم، نه یک تله توریستی|Мы хотели {подлинных} впечатлений, а не туристическую ловушку"
    ],
    dialogs: [
      D("Have you ever been to a place ruined by mass tourism?|¿Has estado alguna vez en un lugar arruinado por el turismo de masas?|Sei mai stato in un posto rovinato dal turismo di massa?|Es-tu déjà allé dans un endroit gâché par le tourisme de masse ?|Warst du schon mal an einem Ort, den der Massentourismus ruiniert hat?|Hiç kitle turizmi yüzünden mahvolmuş bir yere gittin mi?|تا حالا به جایی رفته‌ای که گردشگری انبوه نابودش کرده باشد؟|Ты когда-нибудь бывал в месте, испорченном массовым туризмом?",
        "Yes, the old town was full of souvenir shops and nobody lived there anymore.|Sí, el casco antiguo estaba lleno de tiendas de recuerdos y ya no vivía nadie allí.|Sì, il centro storico era pieno di negozi di souvenir e non ci abitava più nessuno.|Oui, la vieille ville était remplie de boutiques de souvenirs et plus personne n'y habitait.|Ja, die Altstadt war voller Souvenirläden, und niemand wohnte mehr dort.|Evet, eski şehir hediyelik eşya dükkânlarıyla doluydu ve artık orada kimse yaşamıyordu.|بله، بافت قدیمی پر از مغازه‌های سوغاتی بود و دیگر کسی آنجا زندگی نمی‌کرد.|Да, старый город был полон сувенирных лавок, и там уже никто не жил."),
      D("How do you choose where to stay?|¿Cómo eliges dónde alojarte?|Come scegli dove alloggiare?|Comment choisis-tu où loger ?|Wie wählst du deine Unterkunft aus?|Nerede kalacağını nasıl seçiyorsun?|چطور انتخاب می‌کنی کجا اقامت کنی؟|Как ты выбираешь, где остановиться?",
        "I read the reviews, but I also ask locals for advice.|Leo las opiniones, pero también pido consejo a la gente del lugar.|Leggo le recensioni, ma chiedo anche consiglio alla gente del posto.|Je lis les avis, mais je demande aussi conseil aux habitants.|Ich lese die Bewertungen, frage aber auch Einheimische um Rat.|Yorumları okurum ama yerel halka da danışırım.|نظرها را می‌خوانم، اما از مردم محلی هم مشورت می‌گیرم.|Я читаю отзывы, но и спрашиваю совета у местных.")
    ]
  }),
  U({
    id: "art", level: "B2", color: "#A34A33", icon: "🖼️",
    title: "Art|Arte|Arte|L'art|Kunst|Sanat|هنر|Искусство",
    desc: "Exhibitions, painting and modern art|Exposiciones, pintura y arte moderno|Mostre, pittura e arte moderna|Les expositions, la peinture et l'art moderne|Ausstellungen, Malerei und moderne Kunst|Sergiler, resim ve modern sanat|نمایشگاه، نقاشی و هنر مدرن|Выставки, живопись и современное искусство",
    words: [
      W("exhibition", "", "exhibition|la exposición|la mostra|l'exposition|die Ausstellung|sergi|نمایشگاه|выставка"),
      W("painting", "🖼️", "painting|el cuadro|il quadro|le tableau|das Gemälde|tablo|نقاشی|картина"),
      W("sculpture", "🗿", "sculpture|la escultura|la scultura|la sculpture|die Skulptur|heykel|مجسمه|скульптура"),
      W("gallery", "", "gallery|la galería|la galleria|la galerie|die Galerie|galeri|گالری|галерея"),
      W("artist", "🧑‍🎨", "artist|el artista|l'artista|l'artiste|der Künstler|sanatçı|هنرمند|художник"),
      W("inspire", "💡", "to inspire|inspirar|ispirare|inspirer|inspirieren|ilham vermek|الهام بخشیدن|вдохновлять"),
      W("abstract", "", "abstract|abstracto|astratto|abstrait|abstrakt|soyut|انتزاعی|абстрактный"),
      W("contemporary", "", "contemporary|contemporáneo|contemporaneo|contemporain|zeitgenössisch|çağdaş|معاصر|современный")
    ],
    sentences: [
      "The {exhibition} closes at the end of the month|La {exposición} cierra a finales de mes|La {mostra} chiude a fine mese|L'{exposition} ferme à la fin du mois|Die {Ausstellung} endet am Monatsende|{Sergi} ay sonunda kapanıyor|{نمایشگاه} آخر ماه تمام می‌شود|{Выставка} закрывается в конце месяца",
      "I don't really understand {abstract} art|No entiendo mucho el arte {abstracto}|Non capisco molto l'arte {astratta}|Je ne comprends pas vraiment l'art {abstrait}|Mit {abstrakter} Kunst kann ich wenig anfangen|{Soyut} sanatı pek anlamıyorum|هنر {انتزاعی} را خیلی نمی‌فهمم|Я не очень понимаю {абстрактное} искусство",
      "The painter was {inspired} by the sea|El pintor se {inspiró} en el mar|Il pittore si è {ispirato} al mare|Le peintre s'est {inspiré} de la mer|Der Maler ließ sich vom Meer {inspirieren}|Ressam denizden {ilham} aldı|نقاش از دریا {الهام} گرفت|Художника {вдохновило} море",
      "This {painting} was sold for millions|Este {cuadro} se vendió por millones|Questo {quadro} è stato venduto per milioni|Ce {tableau} a été vendu des millions|Dieses {Gemälde} wurde für Millionen verkauft|Bu {tablo} milyonlara satıldı|این {نقاشی} به میلیون‌ها فروخته شد|Эту {картину} продали за миллионы"
    ],
    dialogs: [
      D("What did you think of the exhibition?|¿Qué te pareció la exposición?|Cosa ne pensi della mostra?|Qu'as-tu pensé de l'exposition ?|Wie fandest du die Ausstellung?|Sergi hakkında ne düşündün?|نظرت درباره نمایشگاه چه بود؟|Как тебе выставка?",
        "Some works moved me, others left me completely indifferent.|Algunas obras me emocionaron, otras me dejaron totalmente indiferente.|Alcune opere mi hanno commosso, altre mi hanno lasciato del tutto indifferente.|Certaines œuvres m'ont ému, d'autres m'ont laissé complètement indifférent.|Manche Werke haben mich berührt, andere ließen mich völlig kalt.|Bazı eserler beni etkiledi, bazıları ise hiç etkilemedi.|بعضی آثار تحت‌تأثیرم قرار دادند، بعضی هم برایم کاملاً بی‌تفاوت بودند.|Одни работы меня тронули, другие оставили совершенно равнодушным."),
      D("Is street art really art?|¿El arte urbano es realmente arte?|La street art è davvero arte?|Le street art, est-ce vraiment de l'art ?|Ist Streetart wirklich Kunst?|Sokak sanatı gerçekten sanat mı?|آیا هنر خیابانی واقعاً هنر است؟|Стрит-арт — это действительно искусство?",
        "Of course; it makes art accessible to people who never visit museums.|Por supuesto; acerca el arte a gente que nunca va a los museos.|Certo; rende l'arte accessibile a chi non va mai nei musei.|Bien sûr ; il rend l'art accessible à ceux qui ne vont jamais au musée.|Natürlich; sie macht Kunst für Menschen zugänglich, die nie ins Museum gehen.|Elbette; sanatı müzeye hiç gitmeyen insanlar için erişilebilir kılıyor.|البته؛ هنر را برای کسانی که هرگز به موزه نمی‌روند در دسترس می‌کند.|Конечно; он делает искусство доступным для тех, кто никогда не ходит в музеи.")
    ]
  }),
  U({
    id: "justice", level: "B2", color: "#8F4429", icon: "⚖️",
    title: "Crime and justice|Delito y justicia|Criminalità e giustizia|Crime et justice|Kriminalität und Justiz|Suç ve adalet|جرم و عدالت|Преступление и правосудие",
    desc: "Courts, trials and punishment|Tribunales, juicios y castigos|Tribunali, processi e pene|Les tribunaux, les procès et les peines|Gerichte, Prozesse und Strafen|Mahkemeler, davalar ve cezalar|دادگاه، محاکمه و مجازات|Суды, процессы и наказание",
    words: [
      W("crime", "", "crime|el delito|il reato|le délit|das Verbrechen|suç|جرم|преступление"),
      W("witness", "👀", "witness|el testigo|il testimone|le témoin|der Zeuge|tanık|شاهد|свидетель"),
      W("judge", "👩‍⚖️", "judge|el juez|il giudice|le juge|der Richter|hâkim|قاضی|судья"),
      W("sentence", "", "sentence|la condena|la condanna|la peine|die Strafe|ceza|محکومیت|приговор"),
      W("accuse", "👉", "to accuse|acusar|accusare|accuser|beschuldigen|suçlamak|متهم کردن|обвинять"),
      W("innocent", "", "innocent|inocente|innocente|innocent|unschuldig|masum|بی‌گناه|невиновный"),
      W("guilty", "", "guilty|culpable|colpevole|coupable|schuldig|suçlu|گناهکار|виновный"),
      W("trial", "", "trial|el juicio|il processo|le procès|der Prozess|dava|محاکمه|судебный процесс")
    ],
    sentences: [
      "The {witness} saw everything from her window|La {testigo} lo vio todo desde su ventana|La {testimone} ha visto tutto dalla sua finestra|Le {témoin} a tout vu de sa fenêtre|Die {Zeugin} hat alles von ihrem Fenster aus gesehen|{Tanık} her şeyi penceresinden gördü|{شاهد} همه چیز را از پنجره‌اش دید|{Свидетельница} видела всё из своего окна",
      "He was found {guilty} of fraud|Fue declarado {culpable} de fraude|È stato dichiarato {colpevole} di frode|Il a été reconnu {coupable} de fraude|Er wurde des Betrugs für {schuldig} befunden|Dolandırıcılıktan {suçlu} bulundu|به جرم کلاهبرداری {گناهکار} شناخته شد|Его признали {виновным} в мошенничестве",
      "Everyone is {innocent} until proven guilty|Todo el mundo es {inocente} hasta que se demuestre lo contrario|Ognuno è {innocente} fino a prova contraria|Toute personne est {innocente} jusqu'à preuve du contraire|Jeder gilt als {unschuldig}, bis seine Schuld bewiesen ist|Suçu kanıtlanana kadar herkes {masumdur}|هر کسی تا زمانی که جرمش ثابت نشده {بی‌گناه} است|Каждый {невиновен}, пока его вина не доказана",
      "The {trial} lasted three months|El {juicio} duró tres meses|Il {processo} è durato tre mesi|Le {procès} a duré trois mois|Der {Prozess} dauerte drei Monate|{Dava} üç ay sürdü|{محاکمه} سه ماه طول کشید|{Процесс} длился три месяца"
    ],
    dialogs: [
      D("Do you think prison sentences reduce crime?|¿Crees que las penas de cárcel reducen la delincuencia?|Pensi che le pene detentive riducano la criminalità?|Penses-tu que la prison fasse baisser la criminalité ?|Glaubst du, dass Haftstrafen die Kriminalität senken?|Sence hapis cezaları suçu azaltıyor mu?|فکر می‌کنی حبس جرم را کاهش می‌دهد؟|Как ты думаешь, тюремные сроки снижают преступность?",
        "Not on their own; education and prevention matter just as much.|Por sí solas no; la educación y la prevención importan igual.|Da sole no; l'istruzione e la prevenzione contano altrettanto.|Pas à elle seule ; l'éducation et la prévention comptent tout autant.|Allein nicht; Bildung und Prävention sind genauso wichtig.|Tek başına hayır; eğitim ve önleme de bir o kadar önemli.|به‌تنهایی نه؛ آموزش و پیشگیری هم به همان اندازه مهم‌اند.|Не сами по себе; образование и профилактика так же важны."),
      D("Would you agree to be on a jury?|¿Aceptarías formar parte de un jurado?|Accetteresti di far parte di una giuria?|Accepterais-tu de faire partie d'un jury ?|Würdest du als Geschworener mitwirken?|Jüri üyesi olmayı kabul eder miydin?|حاضری عضو هیئت منصفه شوی؟|Ты бы согласился быть присяжным?",
        "Yes, although deciding someone's future would be a heavy responsibility.|Sí, aunque decidir el futuro de alguien sería una gran responsabilidad.|Sì, anche se decidere il futuro di qualcuno sarebbe una grande responsabilità.|Oui, même si décider de l'avenir de quelqu'un serait une lourde responsabilité.|Ja, obwohl es eine große Verantwortung wäre, über die Zukunft eines Menschen zu entscheiden.|Evet, gerçi birinin geleceğine karar vermek ağır bir sorumluluk olurdu.|بله، هرچند تصمیم‌گیری درباره آینده یک نفر مسئولیت سنگینی است.|Да, хотя решать чужую судьбу — тяжёлая ответственность.")
    ]
  })
];
