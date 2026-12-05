// A2 units (added to the three in content.js). Order: en | es | it | fr | de | tr | fa | ru
import { U, W, D } from "./helpers.js";

export const A2 = [
  U({
    id: "shopping", level: "A2", color: "#C46A2E", icon: "🛒",
    title: "Shopping|De compras|Fare acquisti|Faire les courses|Einkaufen|Alışveriş|خرید|Покупки",
    desc: "Prices, paying and asking for help in shops|Precios, pagar y pedir ayuda en las tiendas|Prezzi, pagamenti e chiedere aiuto nei negozi|Les prix, payer et demander de l'aide en magasin|Preise, bezahlen und im Geschäft um Hilfe bitten|Fiyatlar, ödeme ve mağazada yardım istemek|قیمت‌ها، پرداخت و کمک خواستن در فروشگاه|Цены, оплата и просьбы о помощи в магазине",
    words: [
      W("supermarket", "🛒", "supermarket|el supermercado|il supermercato|le supermarché|der Supermarkt|süpermarket|سوپرمارکت|супермаркет"),
      W("price", "🏷️", "price|el precio|il prezzo|le prix|der Preis|fiyat|قیمت|цена"),
      W("cheap", "", "cheap|barato|economico|bon marché|billig|ucuz|ارزان|дешёвый"),
      W("expensive", "💎", "expensive|caro|caro|cher|teuer|pahalı|گران|дорогой"),
      W("bottle", "🍾", "bottle|la botella|la bottiglia|la bouteille|die Flasche|şişe|بطری|бутылка"),
      W("cash", "💵", "cash|el efectivo|i contanti|les espèces|das Bargeld|nakit|پول نقد|наличные"),
      W("card", "💳", "card|la tarjeta|la carta|la carte|die Karte|kart|کارت|карта"),
      W("receipt", "🧾", "receipt|el recibo|lo scontrino|le ticket de caisse|der Kassenbon|fiş|رسید|чек")
    ],
    sentences: [
      "This shirt is too {expensive}|Esta camisa es demasiado {cara}|Questa camicia è troppo {cara}|Cette chemise est trop {chère}|Dieses Hemd ist zu {teuer}|Bu gömlek çok {pahalı}|این پیراهن خیلی {گران} است|Эта рубашка слишком {дорогая}",
      "Can I pay by {card}|¿Puedo pagar con {tarjeta}|Posso pagare con la {carta}|Je peux payer par {carte}|Kann ich mit {Karte} zahlen|{Kartla} ödeyebilir miyim|می‌توانم با {کارت} پرداخت کنم|Можно заплатить {картой}?",
      "I buy a {bottle} of water|Compro una {botella} de agua|Compro una {bottiglia} d'acqua|J'achète une {bouteille} d'eau|Ich kaufe eine {Flasche} Wasser|Bir {şişe} su alıyorum|یک {بطری} آب می‌خرم|Я покупаю {бутылку} воды",
      "The {price} is on the label|El {precio} está en la etiqueta|Il {prezzo} è sull'etichetta|Le {prix} est sur l'étiquette|Der {Preis} steht auf dem Etikett|{Fiyat} etiketin üzerinde|{قیمت} روی برچسب است|{Цена} на этикетке"
    ],
    dialogs: [
      D("Can I help you?|¿Puedo ayudarle?|Posso aiutarla?|Je peux vous aider ?|Kann ich Ihnen helfen?|Yardımcı olabilir miyim?|می‌توانم کمکتان کنم؟|Вам помочь?",
        "Yes, I'm looking for a cheaper model.|Sí, busco un modelo más barato.|Sì, cerco un modello più economico.|Oui, je cherche un modèle moins cher.|Ja, ich suche ein billigeres Modell.|Evet, daha ucuz bir model arıyorum.|بله، دنبال مدل ارزان‌تری هستم.|Да, я ищу модель подешевле."),
      D("Cash or card?|¿Efectivo o tarjeta?|Contanti o carta?|Espèces ou carte ?|Bar oder mit Karte?|Nakit mi, kart mı?|نقد یا کارت؟|Наличными или картой?",
        "By card, please.|Con tarjeta, por favor.|Con la carta, per favore.|Par carte, s'il vous plaît.|Mit Karte, bitte.|Kartla, lütfen.|با کارت، لطفاً.|Картой, пожалуйста.")
    ]
  }),
  U({
    id: "restaurant", level: "A2", color: "#B95A28", icon: "🍽️",
    title: "At the restaurant|En el restaurante|Al ristorante|Au restaurant|Im Restaurant|Restoranda|در رستوران|В ресторане",
    desc: "Order a meal and ask for the bill|Pide la comida y la cuenta|Ordina da mangiare e chiedi il conto|Commander un repas et demander l'addition|Essen bestellen und um die Rechnung bitten|Yemek sipariş et ve hesabı iste|غذا سفارش بده و صورتحساب بخواه|Закажи еду и попроси счёт",
    words: [
      W("menu", "📋", "menu|el menú|il menù|le menu|die Speisekarte|menü|منو|меню"),
      W("bill", "", "bill|la cuenta|il conto|l'addition|die Rechnung|hesap|صورتحساب|счёт"),
      W("waiter", "🤵", "waiter|el camarero|il cameriere|le serveur|der Kellner|garson|گارسون|официант"),
      W("dish", "🍲", "dish|el plato|il piatto|le plat|das Gericht|yemek|غذا|блюдо"),
      W("dessert", "🍰", "dessert|el postre|il dolce|le dessert|der Nachtisch|tatlı|دسر|десерт"),
      W("fork", "🍴", "fork|el tenedor|la forchetta|la fourchette|die Gabel|çatal|چنگال|вилка"),
      W("soup", "🥣", "soup|la sopa|la zuppa|la soupe|die Suppe|çorba|سوپ|суп"),
      W("order", "", "to order|pedir|ordinare|commander|bestellen|sipariş vermek|سفارش دادن|заказывать")
    ],
    sentences: [
      "The {bill} please|La {cuenta} por favor|Il {conto} per favore|L'{addition} s'il vous plaît|Die {Rechnung} bitte|{Hesap} lütfen|{صورتحساب} لطفاً|{Счёт}, пожалуйста",
      "The {soup} is too hot|La {sopa} está demasiado caliente|La {zuppa} è troppo calda|La {soupe} est trop chaude|Die {Suppe} ist zu heiß|{Çorba} çok sıcak|{سوپ} خیلی داغ است|{Суп} слишком горячий",
      "For {dessert} I'd like ice cream|De {postre} quiero un helado|Per {dolce} vorrei un gelato|En {dessert} je voudrais une glace|Zum {Nachtisch} möchte ich ein Eis|{Tatlı} olarak dondurma istiyorum|برای {دسر} بستنی می‌خواهم|На {десерт} я хотел бы мороженое",
      "The {waiter} is very kind|El {camarero} es muy amable|Il {cameriere} è molto gentile|Le {serveur} est très gentil|Der {Kellner} ist sehr freundlich|{Garson} çok kibar|{گارسون} خیلی مهربان است|{Официант} очень любезный"
    ],
    dialogs: [
      D("Are you ready to order?|¿Están listos para pedir?|Siete pronti per ordinare?|Vous êtes prêts à commander ?|Möchten Sie schon bestellen?|Sipariş vermeye hazır mısınız?|آماده سفارش هستید؟|Вы готовы сделать заказ?",
        "Yes, the fish of the day, please.|Sí, el pescado del día, por favor.|Sì, il pesce del giorno, per favore.|Oui, le poisson du jour, s'il vous plaît.|Ja, den Fisch des Tages, bitte.|Evet, günün balığı, lütfen.|بله، ماهی روز لطفاً.|Да, рыбу дня, пожалуйста."),
      D("How was the meal?|¿Qué tal la comida?|Com'era il pranzo?|Le repas vous a plu ?|Wie hat es Ihnen geschmeckt?|Yemek nasıldı?|غذا چطور بود؟|Как вам еда?",
        "Delicious, thank you!|¡Buenísima, gracias!|Buonissimo, grazie!|Délicieux, merci !|Sehr lecker, danke!|Çok lezzetliydi, teşekkürler!|خیلی خوشمزه بود، ممنون!|Очень вкусно, спасибо!")
    ]
  }),
  U({
    id: "transport", level: "A2", color: "#CC7230", icon: "🚌",
    title: "Getting around|Moverse por la ciudad|Muoversi in città|Se déplacer|Unterwegs in der Stadt|Şehirde ulaşım|رفت‌وآمد در شهر|Как добраться",
    desc: "Buses, bikes and asking the way|Autobuses, bicis y preguntar el camino|Autobus, bici e chiedere la strada|Les bus, le vélo et demander son chemin|Busse, Fahrräder und nach dem Weg fragen|Otobüs, bisiklet ve yol sormak|اتوبوس، دوچرخه و پرسیدن نشانی|Автобусы, велосипеды и вопросы о дороге",
    words: [
      W("bus", "🚌", "bus|el autobús|l'autobus|le bus|der Bus|otobüs|اتوبوس|автобус"),
      W("stop", "🚏", "stop|la parada|la fermata|l'arrêt|die Haltestelle|durak|ایستگاه|остановка"),
      W("bike", "🚲", "bike|la bicicleta|la bicicletta|le vélo|das Fahrrad|bisiklet|دوچرخه|велосипед"),
      W("underground", "🚇", "underground|el metro|la metropolitana|le métro|die U-Bahn|metro|مترو|метро"),
      W("left", "⬅️", "left|a la izquierda|a sinistra|à gauche|links|sola|چپ|налево"),
      W("right", "➡️", "right|a la derecha|a destra|à droite|rechts|sağa|راست|направо"),
      W("straight", "⬆️", "straight on|todo recto|dritto|tout droit|geradeaus|düz|مستقیم|прямо"),
      W("bridge", "🌉", "bridge|el puente|il ponte|le pont|die Brücke|köprü|پل|мост")
    ],
    sentences: [
      "Turn {left} at the corner|Gira a la {izquierda} en la esquina|Gira a {sinistra} all'angolo|Tournez à {gauche} au coin|Biegen Sie an der Ecke {links} ab|Köşeden {sola} dönün|سر نبش به {چپ} بپیچید|На углу поверни {налево}",
      "The {bus} is late again|El {autobús} llega tarde otra vez|L'{autobus} è di nuovo in ritardo|Le {bus} est encore en retard|Der {Bus} hat schon wieder Verspätung|{Otobüs} yine gecikti|{اتوبوس} دوباره دیر کرده است|{Автобус} опять опаздывает",
      "I go to work by {bike}|Voy al trabajo en {bicicleta}|Vado al lavoro in {bicicletta}|Je vais au travail à {vélo}|Ich fahre mit dem {Fahrrad} zur Arbeit|İşe {bisikletle} gidiyorum|با {دوچرخه} سر کار می‌روم|Я езжу на работу на {велосипеде}",
      "Cross the {bridge} and go straight on|Cruza el {puente} y sigue recto|Attraversa il {ponte} e vai dritto|Traverse le {pont} et va tout droit|Geh über die {Brücke} und dann geradeaus|{Köprüyü} geç ve düz git|از {پل} رد شو و مستقیم برو|Перейди {мост} и иди прямо"
    ],
    dialogs: [
      D("Excuse me, where is the nearest bus stop?|Perdone, ¿dónde está la parada más cercana?|Scusi, dov'è la fermata più vicina?|Excusez-moi, où est l'arrêt le plus proche ?|Entschuldigung, wo ist die nächste Haltestelle?|Affedersiniz, en yakın durak nerede?|ببخشید، نزدیک‌ترین ایستگاه کجاست؟|Извините, где ближайшая автобусная остановка?",
        "Go straight on, it's after the bridge.|Siga recto, está después del puente.|Vada dritto, è dopo il ponte.|Allez tout droit, c'est après le pont.|Gehen Sie geradeaus, sie ist nach der Brücke.|Düz gidin, köprüden sonra.|مستقیم بروید، بعد از پل است.|Идите прямо, она за мостом."),
      D("How do you get to the centre?|¿Cómo se llega al centro?|Come si arriva in centro?|Comment on va au centre ?|Wie kommt man ins Zentrum?|Merkeze nasıl gidilir?|چطور به مرکز شهر برویم؟|Как добраться до центра?",
        "Take the underground, line two.|Toma el metro, línea dos.|Prendi la metro, linea due.|Prends le métro, ligne deux.|Nimm die U-Bahn, Linie zwei.|Metroya bin, iki numaralı hat.|سوار مترو شو، خط دو.|На метро, по второй линии.")
    ]
  }),
  U({
    id: "body", level: "A2", color: "#A85A30", icon: "💪",
    title: "The body|El cuerpo|Il corpo|Le corps|Der Körper|Vücut|بدن|Тело",
    desc: "Parts of the body and saying what hurts|Las partes del cuerpo y decir qué te duele|Le parti del corpo e dire cosa fa male|Les parties du corps et dire où on a mal|Körperteile und sagen, was wehtut|Vücudun bölümleri ve neyin ağrıdığını söylemek|اعضای بدن و گفتن اینکه کجا درد می‌کند|Части тела и как сказать, что болит",
    words: [
      W("hand", "✋", "hand|la mano|la mano|la main|die Hand|el|دست|кисть"),
      W("eye", "👁️", "eye|el ojo|l'occhio|l'œil|das Auge|göz|چشم|глаз"),
      W("ear", "👂", "ear|la oreja|l'orecchio|l'oreille|das Ohr|kulak|گوش|ухо"),
      W("mouth", "👄", "mouth|la boca|la bocca|la bouche|der Mund|ağız|دهان|рот"),
      W("nose", "👃", "nose|la nariz|il naso|le nez|die Nase|burun|بینی|нос"),
      W("leg", "🦵", "leg|la pierna|la gamba|la jambe|das Bein|bacak|ساق پا|нога"),
      W("foot", "🦶", "foot|el pie|il piede|le pied|der Fuß|ayak|پا|стопа"),
      W("arm", "💪", "arm|el brazo|il braccio|le bras|der Arm|kol|بازو|рука")
    ],
    sentences: [
      "My {foot} hurts|Me duele el {pie}|Mi fa male il {piede}|J'ai mal au {pied}|Mein {Fuß} tut weh|{Ayağım} ağrıyor|{پایم} درد می‌کند|У меня болит {стопа}",
      "Wash your {hands}|Lávate las {manos}|Lavati le {mani}|Lave-toi les {mains}|Wasch dir die {Hände}|{Ellerini} yıka|{دست‌هایت} را بشوی|Помой {руки}",
      "She has blue {eyes}|Tiene los {ojos} azules|Ha gli {occhi} azzurri|Elle a les {yeux} bleus|Sie hat blaue {Augen}|Mavi {gözleri} var|او {چشم‌های} آبی دارد|У неё голубые {глаза}",
      "I broke my {arm} skiing|Me rompí el {brazo} esquiando|Mi sono rotto il {braccio} sciando|Je me suis cassé le {bras} au ski|Ich habe mir beim Skifahren den {Arm} gebrochen|Kayak yaparken {kolumu} kırdım|موقع اسکی {بازویم} شکست|Я сломал {руку}, катаясь на лыжах"
    ],
    dialogs: [
      D("What's wrong?|¿Qué te pasa?|Cosa ti è successo?|Qu'est-ce qui ne va pas ?|Was ist los?|Neyin var?|چی شده؟|Что случилось?",
        "I have a sore throat and my ears hurt.|Me duele la garganta y los oídos.|Ho mal di gola e mi fanno male le orecchie.|J'ai mal à la gorge et aux oreilles.|Ich habe Halsschmerzen und Ohrenschmerzen.|Boğazım ve kulaklarım ağrıyor.|گلویم و گوش‌هایم درد می‌کنند.|У меня болит горло и уши."),
      D("Did you hurt yourself?|¿Te has hecho daño?|Ti sei fatto male?|Tu t'es fait mal ?|Hast du dich verletzt?|Bir yerini incittin mi?|آسیب دیدی؟|Ты ушибся?",
        "Just my hand, it's nothing serious.|Solo la mano, no es nada grave.|Solo la mano, non è niente di grave.|Juste la main, ce n'est rien de grave.|Nur die Hand, es ist nichts Schlimmes.|Sadece elim, ciddi bir şey değil.|فقط دستم، چیز جدی‌ای نیست.|Только руку, ничего серьёзного.")
    ]
  }),
  U({
    id: "chores", level: "A2", color: "#B8682C", icon: "🧹",
    title: "Housework|Las tareas de casa|Le faccende di casa|Les tâches ménagères|Hausarbeit|Ev işleri|کارهای خانه|Домашние дела",
    desc: "Cleaning, rent and neighbours|Limpiar, el alquiler y los vecinos|Pulizie, affitto e vicini|Le ménage, le loyer et les voisins|Putzen, Miete und Nachbarn|Temizlik, kira ve komşular|نظافت، اجاره و همسایه‌ها|Уборка, аренда и соседи",
    words: [
      W("rubbish", "🗑️", "rubbish|la basura|la spazzatura|la poubelle|der Müll|çöp|زباله|мусор"),
      W("key", "🔑", "key|la llave|la chiave|la clé|der Schlüssel|anahtar|کلید|ключ"),
      W("neighbour", "", "neighbour|el vecino|il vicino|le voisin|der Nachbar|komşu|همسایه|сосед"),
      W("rent", "", "rent|el alquiler|l'affitto|le loyer|die Miete|kira|اجاره|аренда"),
      W("clean", "🧽", "to clean|limpiar|pulire|nettoyer|putzen|temizlemek|تمیز کردن|убирать"),
      W("cook", "🍳", "to cook|cocinar|cucinare|cuisiner|kochen|yemek yapmak|آشپزی کردن|готовить"),
      W("washingmachine", "🧺", "washing machine|la lavadora|la lavatrice|la machine à laver|die Waschmaschine|çamaşır makinesi|ماشین لباسشویی|стиральная машина"),
      W("flat", "🏢", "flat|el piso|l'appartamento|l'appartement|die Wohnung|daire|آپارتمان|квартира")
    ],
    sentences: [
      "Who takes out the {rubbish} today|¿Quién saca la {basura} hoy|Chi porta fuori la {spazzatura} oggi|Qui sort la {poubelle} aujourd'hui|Wer bringt heute den {Müll} raus|Bugün {çöpü} kim çıkaracak|امروز چه کسی {زباله} را بیرون می‌برد|Кто сегодня выносит {мусор}?",
      "I can't find my {keys}|No encuentro mis {llaves}|Non trovo le mie {chiavi}|Je ne trouve pas mes {clés}|Ich finde meine {Schlüssel} nicht|{Anahtarlarımı} bulamıyorum|{کلیدهایم} را پیدا نمی‌کنم|Я не могу найти свои {ключи}",
      "Our {neighbour} is very noisy|Nuestro {vecino} es muy ruidoso|Il nostro {vicino} è molto rumoroso|Notre {voisin} est très bruyant|Unser {Nachbar} ist sehr laut|{Komşumuz} çok gürültücü|{همسایه} ما خیلی پرسروصداست|Наш {сосед} очень шумный",
      "The {rent} is too high|El {alquiler} es demasiado alto|L'{affitto} è troppo alto|Le {loyer} est trop cher|Die {Miete} ist zu hoch|{Kira} çok yüksek|{اجاره} خیلی زیاد است|{Аренда} слишком дорогая"
    ],
    dialogs: [
      D("Can you help me clean the kitchen?|¿Me ayudas a limpiar la cocina?|Mi aiuti a pulire la cucina?|Tu m'aides à nettoyer la cuisine ?|Hilfst du mir, die Küche zu putzen?|Mutfağı temizlememe yardım eder misin?|کمکم می‌کنی آشپزخانه را تمیز کنم؟|Поможешь мне убрать кухню?",
        "Sure, I'll do the dishes.|Claro, yo friego los platos.|Certo, lavo io i piatti.|Bien sûr, je fais la vaisselle.|Klar, ich spüle das Geschirr.|Tabii, bulaşıkları ben yıkarım.|حتماً، من ظرف‌ها را می‌شویم.|Конечно, я помою посуду."),
      D("Does the washing machine work?|¿Funciona la lavadora?|Funziona la lavatrice?|La machine à laver marche ?|Funktioniert die Waschmaschine?|Çamaşır makinesi çalışıyor mu?|ماشین لباسشویی کار می‌کند؟|Стиральная машина работает?",
        "No, it's been broken since Monday.|No, está rota desde el lunes.|No, è rotta da lunedì.|Non, elle est en panne depuis lundi.|Nein, sie ist seit Montag kaputt.|Hayır, pazartesiden beri bozuk.|نه، از دوشنبه خراب است.|Нет, она сломана с понедельника.")
    ]
  }),
  U({
    id: "memories", level: "A2", color: "#C0602A", icon: "📸",
    title: "Holiday memories|Recuerdos de vacaciones|Ricordi di vacanza|Souvenirs de vacances|Urlaubserinnerungen|Tatil anıları|خاطرات سفر|Воспоминания об отпуске",
    desc: "Talk about what you did in the past|Habla de lo que hiciste en el pasado|Racconta cosa hai fatto in passato|Raconter ce qu'on a fait|Erzählen, was man gemacht hat|Geçmişte ne yaptığını anlat|از کارهایی که در گذشته کردی بگو|Рассказывай о том, что ты делал в прошлом",
    words: [
      W("yesterday", "", "yesterday|ayer|ieri|hier|gestern|dün|دیروز|вчера"),
      W("holiday", "🏖️", "holiday|las vacaciones|le vacanze|les vacances|der Urlaub|tatil|تعطیلات|отпуск"),
      W("mountain", "🏔️", "mountain|la montaña|la montagna|la montagne|der Berg|dağ|کوه|гора"),
      W("lake", "🛶", "lake|el lago|il lago|le lac|der See|göl|دریاچه|озеро"),
      W("photo", "📷", "photo|la foto|la foto|la photo|das Foto|fotoğraf|عکس|фотография"),
      W("visit", "", "to visit|visitar|visitare|visiter|besichtigen|ziyaret etmek|بازدید کردن|посещать"),
      W("museum", "🏛️", "museum|el museo|il museo|le musée|das Museum|müze|موزه|музей"),
      W("souvenir", "🎁", "souvenir|el recuerdo|il souvenir|le souvenir|das Andenken|hatıra|سوغاتی|сувенир")
    ],
    sentences: [
      "{Yesterday} I went to the museum|{Ayer} fui al museo|{Ieri} sono andato al museo|{Hier} je suis allé au musée|{Gestern} bin ich ins Museum gegangen|{Dün} müzeye gittim|{دیروز} به موزه رفتم|{Вчера} я ходил в музей",
      "Last summer we went to the {mountains}|El verano pasado fuimos a la {montaña}|L'estate scorsa siamo andati in {montagna}|L'été dernier nous sommes allés à la {montagne}|Letzten Sommer waren wir in den {Bergen}|Geçen yaz {dağa} gittik|تابستان گذشته به {کوه} رفتیم|Прошлым летом мы ездили в {горы}",
      "I took a lot of {photos}|Hice muchas {fotos}|Ho fatto molte {foto}|J'ai pris beaucoup de {photos}|Ich habe viele {Fotos} gemacht|Çok {fotoğraf} çektim|خیلی {عکس} گرفتم|Я сделал много {фотографий}",
      "We swam in the {lake}|Nadamos en el {lago}|Abbiamo nuotato nel {lago}|Nous avons nagé dans le {lac}|Wir sind im {See} geschwommen|{Gölde} yüzdük|در {دریاچه} شنا کردیم|Мы купались в {озере}"
    ],
    dialogs: [
      D("How was your holiday?|¿Qué tal tus vacaciones?|Come sono andate le vacanze?|Tes vacances se sont bien passées ?|Wie war dein Urlaub?|Tatilin nasıldı?|تعطیلاتت چطور بود؟|Как прошёл твой отпуск?",
        "Wonderful, we visited three cities.|Estupendas, visitamos tres ciudades.|Benissimo, abbiamo visitato tre città.|Super, nous avons visité trois villes.|Wunderbar, wir haben drei Städte besichtigt.|Harikaydı, üç şehir gezdik.|عالی بود، از سه شهر دیدن کردیم.|Чудесно, мы побывали в трёх городах."),
      D("What did you do last weekend?|¿Qué hiciste el fin de semana pasado?|Cosa hai fatto lo scorso fine settimana?|Qu'est-ce que tu as fait le week-end dernier ?|Was hast du letztes Wochenende gemacht?|Geçen hafta sonu ne yaptın?|آخر هفته گذشته چه کار کردی؟|Что ты делал в прошлые выходные?",
        "I stayed at home and read a book.|Me quedé en casa y leí un libro.|Sono rimasto a casa e ho letto un libro.|Je suis resté à la maison et j'ai lu un livre.|Ich bin zu Hause geblieben und habe ein Buch gelesen.|Evde kaldım ve kitap okudum.|در خانه ماندم و کتاب خواندم.|Я остался дома и читал книгу.")
    ]
  }),
  U({
    id: "celebrations", level: "A2", color: "#D0662F", icon: "🎉",
    title: "Celebrations|Celebraciones|Feste|Les fêtes|Feste und Feiern|Kutlamalar|جشن‌ها|Праздники",
    desc: "Birthdays, weddings and invitations|Cumpleaños, bodas e invitaciones|Compleanni, matrimoni e inviti|Les anniversaires, les mariages et les invitations|Geburtstage, Hochzeiten und Einladungen|Doğum günleri, düğünler ve davetler|تولد، عروسی و دعوت|Дни рождения, свадьбы и приглашения",
    words: [
      W("birthday", "🥳", "birthday|el cumpleaños|il compleanno|l'anniversaire|der Geburtstag|doğum günü|تولد|день рождения"),
      W("gift", "🎁", "gift|el regalo|il regalo|le cadeau|das Geschenk|hediye|هدیه|подарок"),
      W("party", "🎉", "party|la fiesta|la festa|la fête|die Party|parti|مهمانی|вечеринка"),
      W("cake", "🎂", "cake|la tarta|la torta|le gâteau|der Kuchen|pasta|کیک|торт"),
      W("wedding", "💒", "wedding|la boda|il matrimonio|le mariage|die Hochzeit|düğün|عروسی|свадьба"),
      W("candle", "🕯️", "candle|la vela|la candela|la bougie|die Kerze|mum|شمع|свеча"),
      W("guest", "", "guest|el invitado|l'ospite|l'invité|der Gast|misafir|مهمان|гость"),
      W("celebrate", "🥂", "to celebrate|celebrar|festeggiare|fêter|feiern|kutlamak|جشن گرفتن|праздновать")
    ],
    sentences: [
      "Happy {birthday}|Feliz {cumpleaños}|Buon {compleanno}|Joyeux {anniversaire}|Alles Gute zum {Geburtstag}|{Doğum} günün kutlu olsun|{تولدت} مبارک|С {днём} рождения!",
      "Thank you for the {gift}|Gracias por el {regalo}|Grazie per il {regalo}|Merci pour le {cadeau}|Danke für das {Geschenk}|{Hediye} için teşekkürler|ممنون بابت {هدیه}|Спасибо за {подарок}",
      "We are having a {party} on Saturday|Hacemos una {fiesta} el sábado|Sabato facciamo una {festa}|Nous faisons une {fête} samedi|Wir machen am Samstag eine {Party}|Cumartesi {parti} veriyoruz|شنبه {مهمانی} می‌گیریم|В субботу у нас {вечеринка}",
      "My cousin's {wedding} is in June|La {boda} de mi primo es en junio|Il {matrimonio} di mio cugino è a giugno|Le {mariage} de mon cousin est en juin|Die {Hochzeit} meines Cousins ist im Juni|Kuzenimin {düğünü} haziranda|{عروسی} پسرعمویم در ماه ژوئن است|{Свадьба} моего двоюродного брата в июне"
    ],
    dialogs: [
      D("Would you like to come to my party?|¿Quieres venir a mi fiesta?|Vuoi venire alla mia festa?|Tu veux venir à ma fête ?|Möchtest du zu meiner Party kommen?|Partime gelmek ister misin?|دوست داری به مهمانی‌ام بیایی؟|Хочешь прийти ко мне на вечеринку?",
        "I'd love to! What should I bring?|¡Me encantaría! ¿Qué llevo?|Volentieri! Cosa porto?|Avec plaisir ! J'apporte quoi ?|Sehr gern! Was soll ich mitbringen?|Çok isterim! Ne getireyim?|با کمال میل! چه چیزی بیاورم؟|С удовольствием! Что мне принести?"),
      D("How do you celebrate New Year?|¿Cómo celebras el Año Nuevo?|Come festeggi il Capodanno?|Comment fêtes-tu le Nouvel An ?|Wie feierst du Silvester?|Yılbaşını nasıl kutlarsın?|سال نو را چطور جشن می‌گیری؟|Как ты празднуешь Новый год?",
        "With my family and lots of food.|Con mi familia y mucha comida.|Con la mia famiglia e tanto cibo.|Avec ma famille et beaucoup de nourriture.|Mit meiner Familie und viel Essen.|Ailemle ve bol yemekle.|با خانواده‌ام و کلی غذا.|С семьёй и с большим количеством еды.")
    ]
  })
];
