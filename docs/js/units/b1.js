// B1 units (added to the two in content.js). Order: en | es | it | fr | de | tr | fa | ru
import { U, W, D } from "./helpers.js";

export const B1 = [
  U({
    id: "feelings", level: "B1", color: "#C25A35", icon: "❤️",
    title: "Feelings|Sentimientos|Sentimenti|Les sentiments|Gefühle|Duygular|احساسات|Чувства",
    desc: "Talk about emotions and relationships|Habla de emociones y relaciones|Parla di emozioni e relazioni|Parler des émotions et des relations|Über Gefühle und Beziehungen sprechen|Duygular ve ilişkiler hakkında konuş|درباره احساسات و روابط حرف بزن|Говори об эмоциях и отношениях",
    words: [
      W("happy", "😊", "happy|feliz|felice|heureux|glücklich|mutlu|خوشحال|счастливый"),
      W("sad", "😢", "sad|triste|triste|triste|traurig|üzgün|غمگین|грустный"),
      W("angry", "😠", "angry|enfadado|arrabbiato|en colère|wütend|kızgın|عصبانی|сердитый"),
      W("tired", "😴", "tired|cansado|stanco|fatigué|müde|yorgun|خسته|уставший"),
      W("surprised", "😮", "surprised|sorprendido|sorpreso|surpris|überrascht|şaşkın|متعجب|удивлённый"),
      W("scared", "😨", "scared|asustado|spaventato|effrayé|ängstlich|korkmuş|ترسیده|испуганный"),
      W("lonely", "", "lonely|solo|solo|seul|einsam|yalnız|تنها|одинокий"),
      W("miss", "", "to miss|echar de menos|sentire la mancanza|manquer|vermissen|özlemek|دلتنگ شدن|скучать")
    ],
    sentences: [
      "I feel {lonely} in this city|Me siento {solo} en esta ciudad|Mi sento {solo} in questa città|Je me sens {seul} dans cette ville|Ich fühle mich {einsam} in dieser Stadt|Bu şehirde kendimi {yalnız} hissediyorum|در این شهر احساس {تنهایی} می‌کنم|Мне {одиноко} в этом городе",
      "I really {miss} my family|{Echo} mucho de menos a mi familia|Mi {manca} molto la mia famiglia|Ma famille me {manque} beaucoup|Ich {vermisse} meine Familie sehr|Ailemi çok {özlüyorum}|خیلی {دلتنگ} خانواده‌ام هستم|Я очень {скучаю} по семье",
      "Why are you {angry} with me|¿Por qué estás {enfadado} conmigo|Perché sei {arrabbiato} con me|Pourquoi es-tu en {colère} contre moi|Warum bist du {wütend} auf mich|Bana neden {kızgınsın}|چرا از دست من {عصبانی} هستی|Почему ты {злишься} на меня?",
      "We were {surprised} by the news|Nos {sorprendió} la noticia|Siamo rimasti {sorpresi} dalla notizia|Nous avons été {surpris} par la nouvelle|Wir waren von der Nachricht {überrascht}|Haber bizi çok {şaşırttı}|از این خبر {تعجب} کردیم|Новость нас {удивила}"
    ],
    dialogs: [
      D("You look sad. What happened?|Pareces triste. ¿Qué ha pasado?|Sembri triste. Cos'è successo?|Tu as l'air triste. Qu'est-ce qui s'est passé ?|Du siehst traurig aus. Was ist passiert?|Üzgün görünüyorsun. Ne oldu?|غمگین به نظر می‌رسی. چه شده؟|Ты выглядишь грустным. Что случилось?",
        "I had an argument with my best friend.|He discutido con mi mejor amiga.|Ho litigato con la mia migliore amica.|Je me suis disputé avec ma meilleure amie.|Ich habe mich mit meiner besten Freundin gestritten.|En yakın arkadaşımla tartıştım.|با بهترین دوستم دعوا کردم.|Я поссорился с лучшим другом."),
      D("How did you feel when you got the job?|¿Cómo te sentiste cuando conseguiste el trabajo?|Come ti sei sentito quando hai ottenuto il lavoro?|Qu'est-ce que tu as ressenti quand tu as eu le poste ?|Wie hast du dich gefühlt, als du die Stelle bekommen hast?|İşi aldığında ne hissettin?|وقتی کار را گرفتی چه حسی داشتی؟|Что ты почувствовал, когда получил работу?",
        "I was so happy that I called everyone.|Estaba tan feliz que llamé a todo el mundo.|Ero così felice che ho chiamato tutti.|J'étais si heureux que j'ai appelé tout le monde.|Ich war so glücklich, dass ich alle angerufen habe.|O kadar mutluydum ki herkesi aradım.|آن‌قدر خوشحال بودم که به همه زنگ زدم.|Я был так счастлив, что всех обзвонил.")
    ]
  }),
  U({
    id: "cooking", level: "B1", color: "#B6542F", icon: "🥘",
    title: "Cooking|Cocinar|Cucinare|La cuisine|Kochen|Yemek pişirmek|آشپزی|Кулинария",
    desc: "Follow a recipe and give instructions|Sigue una receta y da instrucciones|Segui una ricetta e dai istruzioni|Suivre une recette et donner des consignes|Einem Rezept folgen und Anweisungen geben|Bir tarifi takip et ve talimat ver|دستور پخت را دنبال کن و راهنمایی بده|Следуй рецепту и давай указания",
    words: [
      W("recipe", "📝", "recipe|la receta|la ricetta|la recette|das Rezept|tarif|دستور پخت|рецепт"),
      W("oven", "", "oven|el horno|il forno|le four|der Ofen|fırın|فر|духовка"),
      W("onion", "🧅", "onion|la cebolla|la cipolla|l'oignon|die Zwiebel|soğan|پیاز|лук"),
      W("salt", "🧂", "salt|la sal|il sale|le sel|das Salz|tuz|نمک|соль"),
      W("pan", "🥘", "frying pan|la sartén|la padella|la poêle|die Pfanne|tava|ماهیتابه|сковорода"),
      W("spoon", "🥄", "spoon|la cuchara|il cucchiaio|la cuillère|der Löffel|kaşık|قاشق|ложка"),
      W("mix", "", "to mix|mezclar|mescolare|mélanger|mischen|karıştırmak|هم زدن|смешивать"),
      W("cut", "🔪", "to cut|cortar|tagliare|couper|schneiden|kesmek|خرد کردن|резать")
    ],
    sentences: [
      "Cut the {onion} into small pieces|Corta la {cebolla} en trozos pequeños|Taglia la {cipolla} a pezzetti|Coupe l'{oignon} en petits morceaux|Schneide die {Zwiebel} in kleine Stücke|{Soğanı} küçük parçalar halinde doğra|{پیاز} را ریز خرد کن|Нарежь {лук} маленькими кусочками",
      "Bake it in the {oven} for twenty minutes|Mételo en el {horno} veinte minutos|Mettilo in {forno} per venti minuti|Mets-le au {four} pendant vingt minutes|Back es zwanzig Minuten im {Ofen}|Yirmi dakika {fırında} pişir|بیست دقیقه در {فر} بپز|Запекай в {духовке} двадцать минут",
      "This soup needs more {salt}|A esta sopa le falta {sal}|Questa zuppa ha bisogno di più {sale}|Cette soupe manque de {sel}|Diese Suppe braucht mehr {Salz}|Bu çorbaya biraz daha {tuz} lazım|این سوپ {نمک} بیشتری می‌خواهد|В этом супе не хватает {соли}",
      "My grandmother gave me this {recipe}|Mi abuela me dio esta {receta}|Mia nonna mi ha dato questa {ricetta}|Ma grand-mère m'a donné cette {recette}|Meine Großmutter hat mir dieses {Rezept} gegeben|Bu {tarifi} bana anneannem verdi|مادربزرگم این {دستور} پخت را به من داد|Этот {рецепт} мне дала бабушка"
    ],
    dialogs: [
      D("What are you cooking? It smells great!|¿Qué estás cocinando? ¡Huele genial!|Cosa stai cucinando? Che profumo!|Qu'est-ce que tu cuisines ? Ça sent super bon !|Was kochst du? Das riecht toll!|Ne pişiriyorsun? Harika kokuyor!|چی می‌پزی؟ بوی فوق‌العاده‌ای می‌دهد!|Что ты готовишь? Пахнет отлично!",
        "Pasta with tomato sauce and fresh basil.|Pasta con salsa de tomate y albahaca fresca.|Pasta al pomodoro con basilico fresco.|Des pâtes à la sauce tomate et au basilic frais.|Nudeln mit Tomatensoße und frischem Basilikum.|Domates soslu ve taze fesleğenli makarna.|پاستا با سس گوجه و ریحان تازه.|Пасту с томатным соусом и свежим базиликом."),
      D("How long should I leave it in the oven?|¿Cuánto tiempo lo dejo en el horno?|Quanto tempo lo lascio in forno?|Je le laisse combien de temps au four ?|Wie lange soll ich es im Ofen lassen?|Fırında ne kadar bırakayım?|چقدر در فر بماند؟|Сколько держать это в духовке?",
        "About half an hour, until it's golden.|Una media hora, hasta que esté dorado.|Circa mezz'ora, finché non è dorato.|Environ une demi-heure, jusqu'à ce qu'il soit doré.|Etwa eine halbe Stunde, bis es goldbraun ist.|Yaklaşık yarım saat, kızarana kadar.|حدود نیم ساعت، تا طلایی شود.|Около получаса, пока не подрумянится.")
    ]
  }),
  U({
    id: "technology", level: "B1", color: "#C9663A", icon: "📱",
    title: "Everyday technology|Tecnología cotidiana|Tecnologia quotidiana|La technologie au quotidien|Technik im Alltag|Günlük teknoloji|فناوری روزمره|Техника каждый день",
    desc: "Phones, apps and solving computer problems|Móviles, aplicaciones y problemas con el ordenador|Telefoni, app e problemi con il computer|Les téléphones, les applis et les soucis d'ordinateur|Handys, Apps und Computerprobleme lösen|Telefonlar, uygulamalar ve bilgisayar sorunları|گوشی، برنامه‌ها و حل مشکلات کامپیوتر|Телефоны, приложения и проблемы с компьютером",
    words: [
      W("screen", "🖥️", "screen|la pantalla|lo schermo|l'écran|der Bildschirm|ekran|صفحه نمایش|экран"),
      W("password", "🔒", "password|la contraseña|la password|le mot de passe|das Passwort|şifre|رمز عبور|пароль"),
      W("keyboard", "⌨️", "keyboard|el teclado|la tastiera|le clavier|die Tastatur|klavye|صفحه‌کلید|клавиатура"),
      W("download", "", "to download|descargar|scaricare|télécharger|herunterladen|indirmek|دانلود کردن|скачивать"),
      W("battery", "🔋", "battery|la batería|la batteria|la batterie|der Akku|pil|باتری|батарея"),
      W("message", "💬", "message|el mensaje|il messaggio|le message|die Nachricht|mesaj|پیام|сообщение"),
      W("charge", "🔌", "to charge|cargar|caricare|recharger|aufladen|şarj etmek|شارژ کردن|заряжать"),
      W("website", "🌐", "website|la página web|il sito web|le site web|die Webseite|web sitesi|وب‌سایت|сайт")
    ],
    sentences: [
      "My phone {battery} is almost empty|La {batería} de mi móvil está casi vacía|La {batteria} del mio telefono è quasi scarica|La {batterie} de mon téléphone est presque vide|Der {Akku} meines Handys ist fast leer|Telefonumun {pili} neredeyse bitti|{باتری} گوشی‌ام تقریباً تمام شده است|{Батарея} моего телефона почти села",
      "I sent you a {message} an hour ago|Te mandé un {mensaje} hace una hora|Ti ho mandato un {messaggio} un'ora fa|Je t'ai envoyé un {message} il y a une heure|Ich habe dir vor einer Stunde eine {Nachricht} geschickt|Sana bir saat önce {mesaj} attım|یک ساعت پیش برایت {پیام} فرستادم|Я отправил тебе {сообщение} час назад",
      "You can {download} the app for free|Puedes {descargar} la aplicación gratis|Puoi {scaricare} l'app gratis|Tu peux {télécharger} l'application gratuitement|Du kannst die App kostenlos {herunterladen}|Uygulamayı ücretsiz {indirebilirsin}|می‌توانی برنامه را رایگان {دانلود} کنی|Приложение можно {скачать} бесплатно",
      "The {screen} of my laptop is broken|La {pantalla} de mi portátil está rota|Lo {schermo} del mio portatile è rotto|L'{écran} de mon ordinateur portable est cassé|Der {Bildschirm} meines Laptops ist kaputt|Dizüstü bilgisayarımın {ekranı} kırık|{صفحه} لپ‌تاپم شکسته است|{Экран} моего ноутбука разбит"
    ],
    dialogs: [
      D("My computer is very slow. What should I do?|Mi ordenador va muy lento. ¿Qué hago?|Il mio computer è lentissimo. Cosa faccio?|Mon ordinateur est très lent. Qu'est-ce que je fais ?|Mein Computer ist sehr langsam. Was soll ich machen?|Bilgisayarım çok yavaş. Ne yapmalıyım?|کامپیوترم خیلی کند است. چه کار کنم؟|Мой компьютер очень медленный. Что мне делать?",
        "Have you tried restarting it?|¿Has probado a reiniciarlo?|Hai provato a riavviarlo?|Tu as essayé de le redémarrer ?|Hast du versucht, ihn neu zu starten?|Yeniden başlatmayı denedin mi?|امتحان کردی ریستارتش کنی؟|Ты пробовал его перезагрузить?"),
      D("Can I use your charger?|¿Puedo usar tu cargador?|Posso usare il tuo caricabatterie?|Je peux utiliser ton chargeur ?|Kann ich dein Ladegerät benutzen?|Şarj aletini kullanabilir miyim?|می‌توانم از شارژرت استفاده کنم؟|Можно взять твою зарядку?",
        "Sure, it's in my bag.|Claro, está en mi mochila.|Certo, è nel mio zaino.|Bien sûr, il est dans mon sac.|Klar, es ist in meiner Tasche.|Tabii, çantamda.|حتماً، توی کیفم است.|Конечно, она у меня в сумке.")
    ]
  }),
  U({
    id: "studies", level: "B1", color: "#A9502E", icon: "🎓",
    title: "Studying|Estudiar|Studiare|Les études|Lernen und Studium|Eğitim hayatı|تحصیل|Учёба",
    desc: "Courses, homework and plans for university|Cursos, deberes y planes para la universidad|Corsi, compiti e progetti per l'università|Les cours, les devoirs et les projets d'université|Kurse, Hausaufgaben und Pläne fürs Studium|Kurslar, ödevler ve üniversite planları|دوره‌ها، تکالیف و برنامه‌های دانشگاه|Курсы, домашние задания и планы на университет",
    words: [
      W("course", "", "course|el curso|il corso|le cours|der Kurs|kurs|دوره|курс"),
      W("degree", "📜", "degree|el título|la laurea|le diplôme|der Abschluss|diploma|مدرک|диплом"),
      W("enrol", "", "to enrol|inscribirse|iscriversi|s'inscrire|sich anmelden|kaydolmak|ثبت‌نام کردن|записываться"),
      W("timetable", "🗓️", "timetable|el horario|l'orario|l'emploi du temps|der Stundenplan|ders programı|جدول کلاس‌ها|расписание"),
      W("teacher", "🧑‍🏫", "teacher|el profesor|l'insegnante|le professeur|der Lehrer|öğretmen|معلم|преподаватель"),
      W("homework", "📝", "homework|los deberes|i compiti|les devoirs|die Hausaufgaben|ödev|تکلیف|домашнее задание"),
      W("library", "📚", "library|la biblioteca|la biblioteca|la bibliothèque|die Bibliothek|kütüphane|کتابخانه|библиотека"),
      W("scholarship", "", "scholarship|la beca|la borsa di studio|la bourse|das Stipendium|burs|بورسیه|стипендия")
    ],
    sentences: [
      "I want to {enrol} in an evening course|Quiero {inscribirme} en un curso de tarde|Voglio {iscrivermi} a un corso serale|Je veux m'{inscrire} à un cours du soir|Ich möchte mich für einen Abendkurs {anmelden}|Bir akşam kursuna {kaydolmak} istiyorum|می‌خواهم در یک دوره عصرگاهی {ثبت‌نام} کنم|Я хочу {записаться} на вечерний курс",
      "She got a {scholarship} to study abroad|Consiguió una {beca} para estudiar en el extranjero|Ha ottenuto una {borsa} di studio per studiare all'estero|Elle a obtenu une {bourse} pour étudier à l'étranger|Sie hat ein {Stipendium} für ein Auslandsstudium bekommen|Yurt dışında okumak için {burs} kazandı|برای تحصیل در خارج {بورسیه} گرفت|Она получила {стипендию} на учёбу за границей",
      "I haven't done my {homework} yet|Todavía no he hecho los {deberes}|Non ho ancora fatto i {compiti}|Je n'ai pas encore fait mes {devoirs}|Ich habe meine {Hausaufgaben} noch nicht gemacht|{Ödevimi} henüz yapmadım|هنوز {تکلیفم} را انجام نداده‌ام|Я ещё не сделал {домашнее} задание",
      "We study together in the {library}|Estudiamos juntos en la {biblioteca}|Studiamo insieme in {biblioteca}|Nous étudions ensemble à la {bibliothèque}|Wir lernen zusammen in der {Bibliothek}|{Kütüphanede} birlikte çalışıyoruz|با هم در {کتابخانه} درس می‌خوانیم|Мы занимаемся вместе в {библиотеке}"
    ],
    dialogs: [
      D("What are you going to study after school?|¿Qué vas a estudiar después del instituto?|Cosa studierai dopo il liceo?|Qu'est-ce que tu vas étudier après le lycée ?|Was willst du nach der Schule studieren?|Liseden sonra ne okuyacaksın?|بعد از دبیرستان چه رشته‌ای می‌خوانی؟|Что ты будешь изучать после школы?",
        "I'd like to study medicine, if my grades are good enough.|Me gustaría estudiar medicina, si mis notas son suficientes.|Vorrei studiare medicina, se i miei voti saranno abbastanza buoni.|J'aimerais faire médecine, si mes notes sont assez bonnes.|Ich möchte Medizin studieren, wenn meine Noten gut genug sind.|Notlarım yeterli olursa tıp okumak istiyorum.|اگر نمره‌هایم کافی باشد، دوست دارم پزشکی بخوانم.|Я хотел бы изучать медицину, если оценки будут достаточно хорошими."),
      D("Is the course difficult?|¿Es difícil el curso?|Il corso è difficile?|Le cours est difficile ?|Ist der Kurs schwer?|Kurs zor mu?|دوره سخت است؟|Курс трудный?",
        "A bit, but the teacher explains everything clearly.|Un poco, pero el profesor lo explica todo con claridad.|Un po', ma l'insegnante spiega tutto chiaramente.|Un peu, mais le professeur explique tout clairement.|Ein bisschen, aber der Lehrer erklärt alles klar.|Biraz, ama öğretmen her şeyi açıkça anlatıyor.|کمی، اما معلم همه چیز را واضح توضیح می‌دهد.|Немного, но преподаватель всё понятно объясняет.")
    ]
  }),
  U({
    id: "cinema", level: "B1", color: "#BF4F33", icon: "🎭",
    title: "Films and theatre|Cine y teatro|Cinema e teatro|Cinéma et théâtre|Film und Theater|Sinema ve tiyatro|سینما و تئاتر|Кино и театр",
    desc: "Give your opinion on films and series|Opina sobre películas y series|Dai la tua opinione su film e serie|Donner son avis sur des films et des séries|Seine Meinung zu Filmen und Serien sagen|Filmler ve diziler hakkında fikrini söyle|نظرت را درباره فیلم و سریال بگو|Высказывай мнение о фильмах и сериалах",
    words: [
      W("actor", "🎭", "actor|el actor|l'attore|l'acteur|der Schauspieler|oyuncu|بازیگر|актёр"),
      W("director", "🎬", "director|el director|il regista|le réalisateur|der Regisseur|yönetmen|کارگردان|режиссёр"),
      W("story", "", "story|la historia|la storia|l'histoire|die Geschichte|hikâye|داستان|история"),
      W("ending", "", "ending|el final|il finale|la fin|das Ende|son|پایان|финал"),
      W("theatre", "🎟️", "theatre|el teatro|il teatro|le théâtre|das Theater|tiyatro|تئاتر|театр"),
      W("series", "📺", "series|la serie|la serie|la série|die Serie|dizi|سریال|сериал"),
      W("review", "⭐", "review|la crítica|la recensione|la critique|die Kritik|eleştiri|نقد|рецензия"),
      W("boring", "🥱", "boring|aburrido|noioso|ennuyeux|langweilig|sıkıcı|کسل‌کننده|скучный")
    ],
    sentences: [
      "The {ending} of the film was a surprise|El {final} de la película fue una sorpresa|Il {finale} del film è stato una sorpresa|La {fin} du film était une surprise|Das {Ende} des Films war eine Überraschung|Filmin {sonu} sürpriz oldu|{پایان} فیلم غافلگیرکننده بود|{Финал} фильма оказался неожиданным",
      "The {director} won an important prize|El {director} ganó un premio importante|Il {regista} ha vinto un premio importante|Le {réalisateur} a gagné un prix important|Der {Regisseur} hat einen wichtigen Preis gewonnen|{Yönetmen} önemli bir ödül kazandı|{کارگردان} یک جایزه مهم برد|{Режиссёр} получил важную премию",
      "I read a bad {review} of that series|Leí una mala {crítica} de esa serie|Ho letto una brutta {recensione} di quella serie|J'ai lu une mauvaise {critique} de cette série|Ich habe eine schlechte {Kritik} über diese Serie gelesen|O dizi hakkında kötü bir {eleştiri} okudum|یک {نقد} بد درباره آن سریال خواندم|Я читал плохую {рецензию} на этот сериал",
      "The film was so {boring} that I fell asleep|La película era tan {aburrida} que me dormí|Il film era così {noioso} che mi sono addormentato|Le film était tellement {ennuyeux} que je me suis endormi|Der Film war so {langweilig}, dass ich eingeschlafen bin|Film o kadar {sıkıcıydı} ki uyuyakaldım|فیلم آن‌قدر {کسل‌کننده} بود که خوابم برد|Фильм был такой {скучный}, что я уснул"
    ],
    dialogs: [
      D("Have you seen the new series everyone is talking about?|¿Has visto la nueva serie de la que habla todo el mundo?|Hai visto la nuova serie di cui parlano tutti?|Tu as vu la nouvelle série dont tout le monde parle ?|Hast du die neue Serie gesehen, über die alle reden?|Herkesin konuştuğu yeni diziyi izledin mi?|سریال جدیدی را که همه درباره‌اش حرف می‌زنند دیده‌ای؟|Ты смотрел новый сериал, о котором все говорят?",
        "Yes, I watched the whole season in two days.|Sí, vi toda la temporada en dos días.|Sì, ho visto tutta la stagione in due giorni.|Oui, j'ai regardé toute la saison en deux jours.|Ja, ich habe die ganze Staffel in zwei Tagen gesehen.|Evet, bütün sezonu iki günde izledim.|بله، کل فصل را در دو روز دیدم.|Да, я посмотрел весь сезон за два дня."),
      D("Shall we go to the theatre tonight?|¿Vamos al teatro esta noche?|Andiamo a teatro stasera?|On va au théâtre ce soir ?|Gehen wir heute Abend ins Theater?|Bu akşam tiyatroya gidelim mi?|امشب برویم تئاتر؟|Пойдём сегодня вечером в театр?",
        "Good idea, I'll book the tickets online.|Buena idea, reservo las entradas por internet.|Buona idea, prenoto i biglietti online.|Bonne idée, je réserve les billets en ligne.|Gute Idee, ich buche die Karten online.|İyi fikir, biletleri internetten alırım.|فکر خوبی است، بلیت‌ها را آنلاین رزرو می‌کنم.|Хорошая идея, я забронирую билеты онлайн.")
    ]
  }),
  U({
    id: "nature", level: "B1", color: "#B3603A", icon: "🌲",
    title: "Nature|La naturaleza|La natura|La nature|Die Natur|Doğa|طبیعت|Природа",
    desc: "Landscapes, animals and outdoor trips|Paisajes, animales y excursiones|Paesaggi, animali e gite all'aperto|Les paysages, les animaux et les sorties en plein air|Landschaften, Tiere und Ausflüge ins Grüne|Manzaralar, hayvanlar ve doğa gezileri|منظره‌ها، حیوانات و گردش در طبیعت|Пейзажи, животные и прогулки на природе",
    words: [
      W("forest", "🌲", "forest|el bosque|il bosco|la forêt|der Wald|orman|جنگل|лес"),
      W("river", "🏞️", "river|el río|il fiume|la rivière|der Fluss|nehir|رودخانه|река"),
      W("tree", "🌳", "tree|el árbol|l'albero|l'arbre|der Baum|ağaç|درخت|дерево"),
      W("flower", "🌸", "flower|la flor|il fiore|la fleur|die Blume|çiçek|گل|цветок"),
      W("bird", "🐦", "bird|el pájaro|l'uccello|l'oiseau|der Vogel|kuş|پرنده|птица"),
      W("sea", "🌊", "sea|el mar|il mare|la mer|das Meer|deniz|دریا|море"),
      W("field", "🌾", "field|el campo|il campo|le champ|das Feld|tarla|مزرعه|поле"),
      W("island", "🏝️", "island|la isla|l'isola|l'île|die Insel|ada|جزیره|остров")
    ],
    sentences: [
      "We walked through the {forest} for three hours|Caminamos por el {bosque} durante tres horas|Abbiamo camminato nel {bosco} per tre ore|Nous avons marché dans la {forêt} pendant trois heures|Wir sind drei Stunden durch den {Wald} gewandert|Üç saat boyunca {ormanda} yürüdük|سه ساعت در {جنگل} پیاده‌روی کردیم|Мы три часа шли через {лес}",
      "If it doesn't rain, we'll swim in the {river}|Si no llueve, nadaremos en el {río}|Se non piove, faremo il bagno nel {fiume}|S'il ne pleut pas, nous nagerons dans la {rivière}|Wenn es nicht regnet, schwimmen wir im {Fluss}|Yağmur yağmazsa {nehirde} yüzeceğiz|اگر باران نبارد، در {رودخانه} شنا می‌کنیم|Если не будет дождя, мы искупаемся в {реке}",
      "So many {birds} were singing this morning|Esta mañana cantaban muchísimos {pájaros}|Stamattina cantavano tantissimi {uccelli}|Ce matin, beaucoup d'{oiseaux} chantaient|Heute Morgen haben so viele {Vögel} gesungen|Bu sabah bir sürü {kuş} ötüyordu|امروز صبح {پرندگان} زیادی آواز می‌خواندند|Сегодня утром пело так много {птиц}",
      "I had never been to an {island} before|Nunca había estado en una {isla}|Non ero mai stato su un'{isola}|Je n'étais jamais allé sur une {île}|Ich war vorher noch nie auf einer {Insel}|Daha önce hiç bir {adaya} gitmemiştim|تا آن موقع به هیچ {جزیره‌ای} نرفته بودم|Я никогда раньше не был на {острове}"
    ],
    dialogs: [
      D("Do you prefer the sea or the mountains?|¿Prefieres el mar o la montaña?|Preferisci il mare o la montagna?|Tu préfères la mer ou la montagne ?|Magst du lieber das Meer oder die Berge?|Denizi mi tercih edersin, dağı mı?|دریا را ترجیح می‌دهی یا کوه را؟|Ты больше любишь море или горы?",
        "The sea, because I love swimming in summer.|El mar, porque me encanta nadar en verano.|Il mare, perché adoro nuotare d'estate.|La mer, parce que j'adore nager en été.|Das Meer, weil ich im Sommer gern schwimme.|Denizi, çünkü yazın yüzmeye bayılırım.|دریا را، چون عاشق شنا در تابستانم.|Море, потому что летом я обожаю плавать."),
      D("What are those flowers called?|¿Cómo se llaman esas flores?|Come si chiamano quei fiori?|Comment s'appellent ces fleurs ?|Wie heißen diese Blumen?|O çiçeklerin adı ne?|اسم آن گل‌ها چیست؟|Как называются эти цветы?",
        "I'm not sure, but they grow everywhere in spring.|No estoy seguro, pero crecen por todas partes en primavera.|Non sono sicuro, ma crescono ovunque in primavera.|Je ne suis pas sûr, mais elles poussent partout au printemps.|Ich bin nicht sicher, aber sie wachsen im Frühling überall.|Emin değilim ama baharda her yerde açarlar.|مطمئن نیستم، اما در بهار همه جا می‌رویند.|Точно не знаю, но весной они растут повсюду.")
    ]
  }),
  U({
    id: "services", level: "B1", color: "#C4573B", icon: "📞",
    title: "Problems and complaints|Problemas y reclamaciones|Problemi e reclami|Problèmes et réclamations|Probleme und Beschwerden|Sorunlar ve şikâyetler|مشکلات و شکایت‌ها|Проблемы и жалобы",
    desc: "Return things and solve problems politely|Devuelve cosas y resuelve problemas con educación|Restituisci oggetti e risolvi problemi con gentilezza|Rendre un article et régler un problème poliment|Dinge zurückgeben und Probleme höflich lösen|Ürün iade et ve sorunları kibarca çöz|کالا را پس بده و مشکلات را مؤدبانه حل کن|Возвращай товары и вежливо решай проблемы",
    words: [
      W("complaint", "", "complaint|la queja|il reclamo|la réclamation|die Beschwerde|şikâyet|شکایت|жалоба"),
      W("refund", "💶", "refund|el reembolso|il rimborso|le remboursement|die Rückerstattung|iade|بازپرداخت|возврат денег"),
      W("guarantee", "", "guarantee|la garantía|la garanzia|la garantie|die Garantie|garanti|گارانتی|гарантия"),
      W("broken", "💔", "broken|roto|rotto|cassé|kaputt|bozuk|خراب|сломанный"),
      W("delivery", "📦", "delivery|la entrega|la consegna|la livraison|die Lieferung|teslimat|تحویل|доставка"),
      W("customer", "", "customer|el cliente|il cliente|le client|der Kunde|müşteri|مشتری|клиент"),
      W("complain", "", "to complain|quejarse|lamentarsi|se plaindre|sich beschweren|şikâyet etmek|شکایت کردن|жаловаться"),
      W("mistake", "❌", "mistake|el error|l'errore|l'erreur|der Fehler|hata|اشتباه|ошибка")
    ],
    sentences: [
      "I would like a {refund} please|Quisiera un {reembolso} por favor|Vorrei un {rimborso} per favore|Je voudrais un {remboursement} s'il vous plaît|Ich hätte gern eine {Rückerstattung} bitte|{İade} istiyorum lütfen|لطفاً {بازپرداخت} وجه را می‌خواهم|Я хотел бы {вернуть} деньги, пожалуйста",
      "The {delivery} was two weeks late|La {entrega} llegó con dos semanas de retraso|La {consegna} è arrivata con due settimane di ritardo|La {livraison} a eu deux semaines de retard|Die {Lieferung} kam zwei Wochen zu spät|{Teslimat} iki hafta gecikti|{تحویل} دو هفته دیر شد|{Доставка} опоздала на две недели",
      "The phone is still under {guarantee}|El móvil todavía está en {garantía}|Il telefono è ancora in {garanzia}|Le téléphone est encore sous {garantie}|Das Handy hat noch {Garantie}|Telefon hâlâ {garantili}|گوشی هنوز {گارانتی} دارد|Телефон ещё на {гарантии}",
      "There is a {mistake} on the bill|Hay un {error} en la factura|C'è un {errore} nel conto|Il y a une {erreur} sur la facture|Auf der Rechnung ist ein {Fehler}|Faturada bir {hata} var|در صورتحساب یک {اشتباه} هست|В счёте {ошибка}"
    ],
    dialogs: [
      D("Good morning, how can I help you?|Buenos días, ¿en qué puedo ayudarle?|Buongiorno, come posso aiutarla?|Bonjour, comment puis-je vous aider ?|Guten Morgen, wie kann ich Ihnen helfen?|Günaydın, size nasıl yardımcı olabilirim?|صبح بخیر، چطور می‌توانم کمکتان کنم؟|Доброе утро, чем могу помочь?",
        "I bought this kettle last week and it already doesn't work.|Compré este hervidor la semana pasada y ya no funciona.|Ho comprato questo bollitore la settimana scorsa e già non funziona.|J'ai acheté cette bouilloire la semaine dernière et elle ne marche déjà plus.|Ich habe diesen Wasserkocher letzte Woche gekauft, und er funktioniert schon nicht mehr.|Bu su ısıtıcısını geçen hafta aldım ve şimdiden çalışmıyor.|این کتری برقی را هفته پیش خریدم و دیگر کار نمی‌کند.|Я купил этот чайник на прошлой неделе, а он уже не работает."),
      D("Do you have the receipt?|¿Tiene el recibo?|Ha lo scontrino?|Vous avez le ticket de caisse ?|Haben Sie den Kassenbon?|Fişiniz var mı?|رسید دارید؟|У вас есть чек?",
        "Yes, here it is, and the box too.|Sí, aquí está, y también la caja.|Sì, eccolo, e anche la scatola.|Oui, le voici, et la boîte aussi.|Ja, hier ist er, und der Karton auch.|Evet, işte burada, kutusu da var.|بله، این هم رسید، جعبه‌اش هم هست.|Да, вот он, и коробка тоже.")
    ]
  }),
  U({
    id: "dreams", level: "B1", color: "#D06A3A", icon: "✨",
    title: "Plans and dreams|Planes y sueños|Progetti e sogni|Projets et rêves|Pläne und Träume|Planlar ve hayaller|برنامه‌ها و رؤیاها|Планы и мечты",
    desc: "Talk about the future and what you would do|Habla del futuro y de lo que harías|Parla del futuro e di cosa faresti|Parler de l'avenir et de ce qu'on ferait|Über die Zukunft sprechen und was man tun würde|Gelecekten ve neler yapacağından bahset|درباره آینده و کارهایی که می‌کردی حرف بزن|Говори о будущем и о том, что бы ты сделал",
    words: [
      W("goal", "🎯", "goal|el objetivo|l'obiettivo|l'objectif|das Ziel|hedef|هدف|цель"),
      W("abroad", "✈️", "abroad|el extranjero|l'estero|l'étranger|das Ausland|yurt dışı|خارج از کشور|за границей"),
      W("hope", "🤞", "to hope|esperar|sperare|espérer|hoffen|ummak|امیدوار بودن|надеяться"),
      W("save", "🐷", "to save|ahorrar|risparmiare|économiser|sparen|biriktirmek|پس‌انداز کردن|копить"),
      W("dream", "💭", "dream|el sueño|il sogno|le rêve|der Traum|hayal|رؤیا|мечта"),
      W("decision", "", "decision|la decisión|la decisione|la décision|die Entscheidung|karar|تصمیم|решение"),
      W("opportunity", "🚪", "opportunity|la oportunidad|l'opportunità|l'occasion|die Gelegenheit|fırsat|فرصت|возможность"),
      W("succeed", "🏆", "to succeed|tener éxito|riuscire|réussir|Erfolg haben|başarmak|موفق شدن|добиться успеха")
    ],
    sentences: [
      "I'm {saving} money to buy a house|Estoy {ahorrando} para comprar una casa|Sto {risparmiando} per comprare una casa|J'{économise} pour acheter une maison|Ich {spare} für ein Haus|Ev almak için para {biriktiriyorum}|برای خرید خانه پول {پس‌انداز} می‌کنم|Я {коплю} деньги на дом",
      "My {dream} is to live by the sea|Mi {sueño} es vivir junto al mar|Il mio {sogno} è vivere al mare|Mon {rêve} est de vivre au bord de la mer|Mein {Traum} ist es, am Meer zu leben|{Hayalim} deniz kenarında yaşamak|{رؤیای} من زندگی کنار دریاست|Моя {мечта} — жить у моря",
      "I {hope} you will come to visit us|{Espero} que vengas a visitarnos|{Spero} che verrai a trovarci|J'{espère} que tu viendras nous voir|Ich {hoffe}, dass du uns besuchen kommst|Bizi ziyarete geleceğini {umuyorum}|{امیدوارم} به دیدن ما بیایی|Я {надеюсь}, что ты приедешь к нам в гости",
      "It was a difficult {decision} but the right one|Fue una {decisión} difícil pero acertada|È stata una {decisione} difficile ma giusta|C'était une {décision} difficile mais juste|Es war eine schwierige, aber richtige {Entscheidung}|Zor ama doğru bir {karardı}|{تصمیم} سختی بود اما درست|Это было трудное {решение}, но правильное"
    ],
    dialogs: [
      D("Where do you see yourself in five years?|¿Dónde te ves dentro de cinco años?|Dove ti vedi tra cinque anni?|Où te vois-tu dans cinq ans ?|Wo siehst du dich in fünf Jahren?|Beş yıl sonra kendini nerede görüyorsun?|پنج سال دیگر خودت را کجا می‌بینی؟|Где ты видишь себя через пять лет?",
        "I hope to be working abroad, maybe in Canada.|Espero estar trabajando en el extranjero, quizá en Canadá.|Spero di lavorare all'estero, magari in Canada.|J'espère travailler à l'étranger, peut-être au Canada.|Ich hoffe, dass ich im Ausland arbeite, vielleicht in Kanada.|Yurt dışında, belki Kanada'da çalışıyor olmayı umuyorum.|امیدوارم در خارج از کشور کار کنم، شاید کانادا.|Надеюсь, буду работать за границей, может быть, в Канаде."),
      D("If you won the lottery, what would you do?|Si ganaras la lotería, ¿qué harías?|Se vincessi alla lotteria, cosa faresti?|Si tu gagnais au loto, que ferais-tu ?|Wenn du im Lotto gewinnen würdest, was würdest du machen?|Piyangoyu kazansan ne yapardın?|اگر در لاتاری برنده می‌شدی، چه کار می‌کردی؟|Если бы ты выиграл в лотерею, что бы ты сделал?",
        "I would travel around the world with my family.|Viajaría por todo el mundo con mi familia.|Viaggerei per il mondo con la mia famiglia.|Je ferais le tour du monde avec ma famille.|Ich würde mit meiner Familie um die Welt reisen.|Ailemle dünyayı gezerdim.|با خانواده‌ام دور دنیا سفر می‌کردم.|Я бы объездил весь мир с семьёй.")
    ]
  })
];
