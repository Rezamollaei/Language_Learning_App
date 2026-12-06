// Grammar questions for the placement test, per language and CEFR level.
// Each question is one string: "sentence with ___ | correct answer | wrong | wrong | wrong".
// The sentence has exactly one blank (___). Only one option may be grammatically correct.
// Every level needs at least 8 questions (a test can ask up to ~8 at one level).

const EN = {
  A1: [
    "She ___ to school every day.|goes|go|going|is go",
    "There ___ two cats in the garden.|are|is|be|am",
    "I ___ a student.|am|is|are|be",
    "___ you like coffee?|Do|Does|Are|Is",
    "He ___ not like fish.|does|do|is|are",
    "This is ___ apple.|an|a|any|much",
    "We ___ dinner at seven o'clock.|have|has|having|to have",
    "My sister's name ___ Anna.|is|are|am|be",
    "Where ___ your parents live?|do|does|are|is"
  ],
  A2: [
    "Yesterday I ___ to the cinema.|went|go|have gone|was go",
    "She is ___ than her brother.|taller|more tall|tallest|the tallest",
    "I ___ TV when the phone rang.|was watching|were watching|am watching|watching",
    "There isn't ___ milk in the fridge.|any|some|many|a",
    "We ___ to travel to Paris next summer.|are going|going|go|goes",
    "Did you ___ the film last night?|see|saw|seen|seeing",
    "You ___ wear a seatbelt in the car. It's the law.|must|can|might|would",
    "How ___ apples do you want?|many|much|lot|more",
    "This is the ___ book I have ever read.|best|better|good|most good"
  ],
  B1: [
    "I ___ in London since 2015.|have lived|live|am living|lived",
    "If it rains tomorrow, we ___ at home.|will stay|would stay|stayed|stay will",
    "The letter ___ by my grandmother.|was written|wrote|was wrote|has writing",
    "She asked me where I ___.|lived|do live|did live|am living",
    "I'm not used to ___ up so early.|getting|get|got|have got",
    "She ___ be at home; I just saw her in town.|can't|mustn't|needn't|doesn't",
    "This is the man ___ car was stolen.|whose|who|which|that's",
    "By the time we arrived, the film ___.|had started|has started|starts|is starting",
    "I wish I ___ more free time.|had|have|will have|am having"
  ],
  B2: [
    "If I ___ harder, I would have passed the exam.|had studied|studied|would study|have studied",
    "She denied ___ the money.|taking|to take|take|to have take",
    "The house ___ when we arrived.|was being painted|was painting|has been painted|is painted",
    "You ___ have told me! I would have helped.|should|must|will|ought",
    "I'd rather you ___ smoke in here.|didn't|don't|won't|not",
    "It's high time we ___ home.|went|go|will go|have gone",
    "He is said ___ very rich.|to be|being|be|that he is",
    "Despite ___ tired, she kept working.|being|she was|to be|be"
  ],
  C1: [
    "Hardly ___ arrived when it started to rain.|had we|we had|have we|did we",
    "Not only ___ late, but he also forgot the tickets.|was he|he was|he has|did he be",
    "Had I known about the problem, I ___ something.|would have done|would do|had done|will have done",
    "The proposal, ___ was discussed at length, was finally rejected.|which|that|what|whom",
    "It is essential that he ___ on time.|be|was|being|been",
    "She is believed ___ the country last week.|to have left|to leave|having left|that she left",
    "Little ___ that he was being watched.|did he know|he knew|he did know|knew he",
    "Should you ___ any problems, please contact us.|have|had|having|to have"
  ],
  C2: [
    "No sooner ___ the house than the phone rang.|had she left|she had left|did she leave|she left",
    "___ it not been for your help, we would have failed.|Had|If|Were|Should",
    "Were he ___ the truth, he would be furious.|to discover|discovering|discovered|discover",
    "So ___ was the storm that the flights were cancelled.|severe|severely|much severe|severity",
    "Only after the meeting ___ how serious the situation was.|did I realise|I realised|had I realise|I did realise",
    "The committee insisted that the report ___ rewritten.|be|being|been|to be",
    "Under no circumstances ___ leave the building.|should you|you should|you must|must",
    "___ as I admire him, I can't agree with his decision.|Much|Many|Very|Such"
  ]
};

const IT = {
  A1: [
    "Io ___ italiano.|parlo|parli|parla|parlare",
    "Lei ___ medico.|è|sono|sei|ha",
    "Noi ___ a Roma.|abitiamo|abitate|abitano|abito",
    "___ libro è sul tavolo.|Il|La|Lo|Gli",
    "Mi piace ___ zaino nuovo.|lo|il|la|i",
    "Voi ___ fame?|avete|siete|hanno|abbiamo",
    "Io non ___ il caffè.|bevo|bevi|beve|bere",
    "Le ragazze ___ stanche.|sono|è|siamo|hanno",
    "Marco va ___ scuola in autobus.|a|in|di|da"
  ],
  A2: [
    "Ieri ___ al cinema con Luca.|sono andato|ho andato|vado|andrò",
    "Maria ___ partita alle otto.|è|ha|sei|hanno",
    "Quando ero piccolo, ___ ogni estate al mare.|andavo|andrò|vado|andassi",
    "Domani ___ a casa presto.|tornerò|tornavo|sono tornato|tornassi",
    "Le chiavi? ___ ho dimenticate a casa.|Le|Li|La|Ne",
    "Questo film è ___ interessante di quello.|più|molto|tanto|il più",
    "Mi ___ molto i film italiani.|piacciono|piace|piaccio|piacete",
    "Sono nato ___ 1990.|nel|in|al|del"
  ],
  B1: [
    "Se avessi tempo, ___ un viaggio.|farei|farò|fai|faccia",
    "Penso che lui ___ ragione.|abbia|avere|abbiano|avesse",
    "Quando sono arrivato, il treno ___ già partito.|era|è stato|ha|aveva",
    "Ti ___ telefonato, ma non hai risposto.|ho|sono|abbia|ha",
    "La ragazza ___ parlo è mia cugina.|con cui|che|quale|cui",
    "Il libro? ___ subito, per favore!|Dammelo|Dammilo|Lo dammi|Darmelo",
    "Ci sono molti studenti, ma ___ conosco solo due.|ne|li|ci|le",
    "Questa casa è stata ___ nel 1900.|costruita|costruito|costruite|costruendo",
    "Sto ___ un libro molto bello.|leggendo|leggere|letto|leggo"
  ],
  B2: [
    "Se avessi studiato, ___ l'esame.|avrei superato|avessi superato|supererò|ho superato",
    "Credevo che tu ___ già partito.|fossi|sei|sarai|sia",
    "Benché ___ tardi, siamo usciti.|fosse|era|è|sarebbe",
    "Me ne sono andato prima che lui ___.|arrivasse|arrivava|arriva|è arrivato",
    "Il lavoro deve ___ finito entro domani.|essere|avere|stare|venendo",
    "Non appena ___ a casa, ti chiamerò.|sarò arrivato|ero arrivato|arrivassi|sia arrivato",
    "È il film più bello che io ___ mai visto.|abbia|sia|avere|abbiano",
    "Gli ho detto di ___ subito.|venire|venga|viene|venuto"
  ],
  C1: [
    "Qualora ___ problemi, contattateci.|ci fossero|ci sono stati|ci sarebbero|c'erano",
    "Pur ___ stanco, ha continuato a lavorare.|essendo|essere|era|sia",
    "Se me l'avessi detto, ora non ___ in questa situazione.|saremmo|saremo|fossimo|siamo",
    "Non è che ___ ragione, ma lo capisco.|abbia|avere|avendo|avuto",
    "___ i compiti, uscì a giocare.|Finiti|Finito|Finendo|Finire",
    "Chiunque ___, digli che non ci sono.|sia|è|sarà|fosse",
    "Magari ___ più tempo!|avessi|ho|avrei|abbia",
    "Si dice che il ministro ___ dimesso.|si sia|sia|si ha|si avesse"
  ],
  C2: [
    "Se non fosse stato per te, non ce l'___ mai fatta.|avrei|avessi|avrò|ho",
    "Dipendesse da me, ___ domani.|partirei|partirò|partissi|parto",
    "Lungi ___ volerti offendere, ti dico la verità.|dal|di|da|al",
    "Avesse ___ la verità, l'avrebbero perdonato.|detto|dire|dicesse|dica",
    "Checché ne ___ lui, la decisione è presa.|dica|dice|dirà|direbbe",
    "Il libro, ___ copertina è rovinata, è molto raro.|la cui|il cui|di cui|che la",
    "Ove ___ necessario, interverremmo.|fosse|era|è|sarebbe",
    "Non ___ mai immaginato che finisse così.|avrei|avessi|avrò|abbia",
    "Più ci penso, ___ mi convinco.|meno|il meno|di meno|che meno"
  ]
};

const DE = {
  A1: [
    "Ich ___ aus Spanien.|komme|kommst|kommt|kommen",
    "Das ist ___ Tisch.|der|die|das|den",
    "Wir ___ Kaffee.|trinken|trinkt|trinke|trinkst",
    "___ du Hunger?|Hast|Bist|Habt|Hat",
    "Ich habe ___ Bruder.|einen|ein|eine|einem",
    "Er ___ in Berlin.|wohnt|wohnen|wohne|wohnst",
    "Wie ___ du?|heißt|heißen|heiße|heiß",
    "Meine Eltern ___ sehr nett.|sind|ist|bin|seid",
    "Ich ___ nicht schwimmen.|kann|kannst|können|könnt"
  ],
  A2: [
    "Gestern ___ ich ins Kino gegangen.|bin|habe|war|hatte",
    "Ich habe ___ Freund ein Geschenk gegeben.|meinem|meinen|mein|meiner",
    "Er ist ___ als sein Bruder.|größer|großer|mehr groß|am größten",
    "Ich gehe heute nicht, ___ ich krank bin.|weil|denn|deshalb|aber",
    "Wir ___ am Wochenende Fußball gespielt.|haben|sind|werden|seid",
    "Ich interessiere ___ für Musik.|mich|mir|dich|sich",
    "Das Auto ___ meinem Vater.|gehört|gehören|gehörst|hört",
    "Ich fahre ___ Bus zur Arbeit.|mit dem|mit den|mit der|mit das"
  ],
  B1: [
    "Wenn ich reich ___, würde ich ein Haus kaufen.|wäre|bin|war|würde",
    "Der Mann, ___ dort steht, ist mein Lehrer.|der|den|dem|dessen",
    "Das Haus wurde 1990 ___.|gebaut|bauen|baute|gebaute",
    "Ich weiß nicht, ob er morgen ___.|kommt|kommen|komme|kommt er",
    "Trotz ___ Regens gingen wir spazieren.|des|dem|den|der",
    "Nachdem er gegessen ___, ging er schlafen.|hatte|hat|ist|war",
    "Ich warte ___ den Bus.|auf|für|an|zu",
    "Ich habe keine Lust, ins Kino ___ gehen.|zu|zum|um|für"
  ],
  B2: [
    "Wenn ich das gewusst ___, wäre ich gekommen.|hätte|habe|würde|wäre",
    "Er tut so, als ___ er alles.|wüsste|weiß|wusste|gewusst",
    "Die Frau, ___ Auto gestohlen wurde, rief die Polizei.|deren|dessen|die|der",
    "Der Brief muss heute noch geschrieben ___.|werden|worden|wurden|wird",
    "Anstatt zu arbeiten, ___ er den ganzen Tag.|schlief|schlafen|zu schlafen|geschlafen",
    "Je mehr man übt, ___ besser wird man.|desto|als|so|wie",
    "Das ist das Buch, ___ ich dir erzählt habe.|von dem|das|dem|wovon das",
    "Er hat das Problem lösen ___.|können|gekonnt|zu können|kann",
    "Es ist wichtig, dass man sich ___ die Regeln hält.|an|auf|zu|für"
  ],
  C1: [
    "Hätte ich mehr Zeit gehabt, ___ ich dir geholfen.|hätte|habe|würde|wäre",
    "Er behauptet, nichts davon gewusst zu ___.|haben|sein|hatten|werden",
    "Die von der Regierung ___ Reform ist umstritten.|geplante|geplant|planende|geplanten",
    "Kaum ___ er angekommen, als es zu regnen begann.|war|ist|hatte|wurde",
    "Ungeachtet ___ Kritik hielt er an seinem Plan fest.|der|die|den|dem",
    "Es wird behauptet, die Firma ___ pleite.|sei|seien|sein|gewesen",
    "Sie hat sich die Haare schneiden ___.|lassen|gelassen|zu lassen|lässt",
    "Das ist eine Frage, ___ wir später zurückkommen.|auf die|zu der|an die|für die"
  ],
  C2: [
    "Wäre er pünktlich gewesen, ___ wir den Zug nicht verpasst.|hätten|wären|würden|haben",
    "___ er sich nicht beeilen, verpassen wir den Zug.|Sollte|Würde|Hätte|Wenn",
    "Angesichts ___ Lage müssen wir sofort handeln.|der|die|dem|den",
    "Das Problem ist schwieriger, als es auf den ersten Blick ___.|scheint|scheinen|schien es|zu scheinen",
    "Er tat, als ob nichts geschehen ___.|wäre|hätte|würde|war",
    "Man hätte das Problem früher erkennen ___.|müssen|gemusst|zu müssen|muss",
    "Wie dem auch ___, wir müssen weitermachen.|sei|ist|wäre|war",
    "Der zu ___ Antrag liegt auf dem Tisch.|prüfende|prüfen|geprüfte|prüfenden",
    "Hätte er doch nur auf mich ___!|gehört|hören|gehört hätte|zu hören"
  ]
};

const FR = {
  A1: [
    "Je ___ étudiant.|suis|es|est|ai",
    "Nous ___ à Paris.|habitons|habitez|habitent|habite",
    "Elle a ___ chat noir.|un|une|du|de",
    "Tu ___ quel âge ?|as|es|a|est",
    "J'aime ___ chocolat.|le|la|les|du",
    "Ils ___ au cinéma ce soir.|vont|va|allons|allez",
    "Je ne parle ___ anglais.|pas|rien|ne|non",
    "Les filles sont ___.|contentes|content|contente|contents",
    "Vous ___ français ?|parlez|parlons|parle|parlent"
  ],
  A2: [
    "Hier, nous ___ au restaurant.|sommes allés|avons allé|allons|irons",
    "Elle s'est ___ à sept heures.|levée|levé|lever|levait",
    "Quand j'étais petit, je ___ au foot tous les jours.|jouais|jouerais|joue|jouerai",
    "Je vais ___ voir demain.|le|lui|leur|y",
    "Il y a ___ pommes sur la table.|des|de|du|un",
    "Elle a acheté beaucoup ___ livres.|de|des|les|du",
    "Paris est ___ grand que Lyon.|plus|très|le plus|autant",
    "Demain, il ___ beau.|fera|faisait|a fait|ferait",
    "Je ___ téléphonerai ce soir.|te|tu|toi|ton"
  ],
  B1: [
    "Si j'avais de l'argent, j'___ une voiture.|achèterais|achèterai|achetais|achète",
    "Il faut que tu ___ tes devoirs.|fasses|fais|feras|faire",
    "C'est le livre ___ je t'ai parlé.|dont|que|qui|où",
    "Quand j'arriverai, tu ___ déjà parti.|seras|es|étais|serais",
    "Des pommes ? J'en ai ___ trois.|acheté|achetés|achetée|acheter",
    "La maison a été ___ en 1900.|construite|construit|construire|construites",
    "Je cherche quelqu'un ___ parle chinois.|qui|que|dont|où",
    "Tu as vu Marie ? Oui, je l'ai ___ hier.|vue|vu|vus|voir",
    "Il est parti sans ___ au revoir.|dire|dit|disant|dise"
  ],
  B2: [
    "Si j'avais su, je ___ venu.|serais|aurais|suis|serai",
    "Bien qu'il ___ malade, il est venu.|soit|est|était|sera",
    "Je doute qu'elle ___ raison.|ait|a|aura|avait",
    "Les lettres qu'il a ___ sont sur la table.|écrites|écrit|écrits|écrite",
    "En ___ le journal, j'ai appris la nouvelle.|lisant|lire|lu|lisait",
    "Je partirai avant qu'il ne ___.|revienne|revient|reviendra|revenait",
    "C'est la raison pour ___ je suis parti.|laquelle|lequel|quoi|que",
    "Il aurait dû ___ plus tôt.|partir|parti|partant|partait"
  ],
  C1: [
    "Quoi qu'il ___, je ne changerai pas d'avis.|dise|dit|dira|disait",
    "Pour peu qu'il ___ beau, nous sortirons.|fasse|fait|fera|ferait",
    "Elle s'est ___ les mains.|lavé|lavée|lavées|laver",
    "À peine ___ arrivé que le téléphone sonna.|fut-il|il fut|il est|soit-il",
    "Je ne crois pas qu'il ___ venu hier.|soit|est|était|serait",
    "Les efforts qu'il a ___ sont remarquables.|faits|fait|faite|faites",
    "Il se peut qu'il ___ en retard.|soit|est|sera|était",
    "Quels que ___ vos problèmes, parlez-en.|soient|sont|seront|soit"
  ],
  C2: [
    "N'eût été votre aide, nous ___ échoué.|aurions|serions|avions|aurons",
    "Il eût fallu qu'il ___ plus tôt.|partît|part|partira|partant",
    "Quelque ___ que soient ses efforts, il échouera.|grands|grand|grande|grandeur",
    "Si riche ___, il n'est pas heureux.|soit-il|il soit|il est|est-il",
    "Elle s'est ___ dire que c'était facile.|laissé|laissée|laissés|laisser",
    "Vous n'êtes pas sans ___ que la réunion est annulée.|savoir|ignorer|connaître|apprendre",
    "Pour autant que je ___, il n'est pas encore arrivé.|sache|sais|saurai|savais",
    "Qu'il ___ ou qu'il neige, nous partirons.|pleuve|pleut|pleuvra|pleuvait",
    "Dût-il ___ seul, il ira jusqu'au bout.|rester|resté|reste|restant"
  ]
};

const ES = {
  A1: [
    "Yo ___ estudiante.|soy|estoy|es|eres",
    "Nosotros ___ en Madrid.|vivimos|vivís|viven|vivo",
    "¿Cómo te ___?|llamas|llamo|llama|llaman",
    "Ella ___ cansada hoy.|está|es|son|estoy",
    "Me ___ el chocolate.|gusta|gustan|gusto|gustas",
    "___ casa es muy grande.|La|El|Los|Las",
    "Hay ___ libro en la mesa.|un|una|unos|el",
    "¿Dónde ___ el baño?|está|es|hay|están",
    "Ellos no ___ café.|beben|bebe|bebo|bebemos"
  ],
  A2: [
    "Ayer yo ___ al cine.|fui|voy|fue|iré",
    "Cuando era niño, ___ en el parque.|jugaba|juego|jugaré|jugara",
    "Esta mañana yo ___ desayunado tarde.|he|ha|has|hemos",
    "Mi hermano es ___ alto que yo.|más|muy|tan|mucho",
    "Voy ___ estudiar esta noche.|a|de|para|en",
    "Estos libros son ___.|míos|mis|mío|mía",
    "Estoy ___ la televisión.|viendo|ver|visto|veo",
    "A mis padres ___ gusta viajar.|les|los|las|se",
    "Mañana ___ a mis abuelos.|visitaré|visitaba|visité|visitara"
  ],
  B1: [
    "Quiero que tú ___ conmigo.|vengas|vienes|vendrás|venir",
    "Si tengo tiempo, te ___.|llamaré|llamaría|llamara|llamé",
    "Cuando ___ a casa, te llamaré.|llegue|llego|llegaré|llegaba",
    "El libro fue ___ por Cervantes.|escrito|escribido|escribió|escrita",
    "Es la chica ___ te hablé.|de la que|que|la cual|quien",
    "No creo que ___ razón.|tenga|tiene|tendrá|tener",
    "¿Has terminado los deberes? Sí, ya ___ he terminado.|los|les|las|lo",
    "Llevo dos años ___ español.|estudiando|estudiar|estudio|estudiado"
  ],
  B2: [
    "Si ___ dinero, viajaría por el mundo.|tuviera|tengo|tendría|tenía",
    "Si hubiera estudiado, ___ aprobado.|habría|había|habré|haya",
    "Me pidió que ___ la puerta.|cerrara|cerraré|cerraba|cerré",
    "Ojalá ___ buen tiempo mañana.|haga|hace|hará|hizo",
    "Era necesario que todos ___ a tiempo.|llegaran|llegan|llegarán|llegaban",
    "Por mucho que ___, no lo conseguirás.|lo intentes|lo intentarás|lo intentado|intentar",
    "Me alegro de que ___ venido.|hayas|has|habías|habrás",
    "Se lo dije para que lo ___.|supiera|sabía|sabe|sabrá",
    "Dijo que ___ al día siguiente.|vendría|vendré|viniendo|venga"
  ],
  C1: [
    "De haberlo sabido, ___ venido antes.|habría|había|haya|habré",
    "Como no te ___ prisa, llegaremos tarde.|des|das|darás|dabas",
    "No es que no ___ ayudarte, es que no puedo.|quiera|quiero|querré|quería",
    "Quienquiera que ___, dile que no estoy.|sea|es|será|fuera",
    "Siempre y cuando ___ a tiempo, no habrá problema.|llegues|llegas|llegarás|llegabas",
    "Le molestó que no lo ___ invitado.|hubieran|habían|han|habrían",
    "Hubiera preferido que me lo ___ antes.|dijeras|dices|dirías|dirás",
    "Lo hizo sin que nadie se ___ cuenta.|diera|daba|da|dará"
  ],
  C2: [
    "___ sido por ti, no lo habría logrado.|De no haber|Si no habría|Sin haber|No habiendo",
    "Fuera cual ___ la razón, no debió hacerlo.|fuera|era|sea|fue",
    "A no ser que ___ algo inesperado, terminaremos hoy.|ocurra|ocurre|ocurrirá|ocurría",
    "Con tal de que ___ feliz, haré lo que sea.|seas|eres|serás|serías",
    "Me extraña que no ___ llamado todavía.|haya|ha|había|habrá",
    "Por muy ___ que sean, no lo conseguirán.|listos|listo|listamente|listeza",
    "Ni que ___ millonario, gastaría tanto.|fuera|es|sería|será",
    "Habríamos llegado a tiempo de no ___ por el tráfico.|ser|haber|estar|sido",
    "Que yo ___, nadie ha llamado.|sepa|sé|sabía|sabré"
  ]
};

const TR = {
  A1: [
    "Ben her gün okula ___.|giderim|gider|gidersin|gideriz",
    "Biz İstanbul'da ___.|yaşıyoruz|yaşıyorum|yaşıyorsun|yaşıyorlar",
    "Bu kitap ___.|benim|ben|bana|beni",
    "Masada iki ___ var.|elma|elmalar|elmayı|elmanın",
    "Ben kahve ___.|içiyorum|içiyorsun|içiyor|içiyoruz",
    "Ben ___ gidiyorum.|okula|okul|okulu|okulda",
    "Annem ___ çalışıyor.|hastanede|hastaneye|hastaneyi|hastane",
    "Siz Türkçe ___?|konuşuyor musunuz|konuşuyor musun|konuşuyorlar mı|konuşuyor muyum"
  ],
  A2: [
    "Dün sinemaya ___.|gittim|gidiyorum|gideceğim|giderim",
    "Yarın seni ___.|arayacağım|aradım|arıyordum|aramıştım",
    "Bu ev o evden ___ büyük.|daha|en|gibi|kadar",
    "Kitabı ___ verdim.|arkadaşıma|arkadaşım|arkadaşımı|arkadaşımda",
    "Çocukken her yaz köye ___.|giderdik|gideceğiz|gidiyoruz|gidelim",
    "Türkçe ___ istiyorum.|öğrenmek|öğreniyorum|öğrendim|öğren",
    "Ben ___ daha iyi yüzerim.|senden|sana|seni|sende",
    "Kapıyı ___ mısın?|açar|açtı|aç|açmak",
    "Geçen yıl Ankara'da ___.|yaşadık|yaşayacağız|yaşarız|yaşıyoruz"
  ],
  B1: [
    "Eğer yağmur ___, evde kalırız.|yağarsa|yağar|yağdı|yağacak",
    "Okuduğum ___ çok ilginçti.|kitap|kitabı|kitapta|kitaba",
    "Ben geldiğimde o çoktan ___.|gitmişti|gidiyor|gidecek|gider",
    "Bu mektup dün ___.|yazıldı|yazdı|yazar|yazıyor",
    "Yemek ___ önce ellerini yıka.|yemeden|yedikten|yerken|yiyince",
    "Ahmet'in ___ söyledi.|geleceğini|gelecek|gelmek|gelir",
    "Sınavı geçmek ___ çok çalıştı.|için|gibi|kadar|diye",
    "Ben ders ___ telefon çaldı.|çalışırken|çalıştıktan|çalışmak|çalışacak"
  ],
  B2: [
    "Keşke daha çok ___.|çalışsaydım|çalıştım|çalışırım|çalışacağım",
    "Zamanım olsaydı sana ___.|yardım ederdim|yardım ederim|yardım edeceğim|yardım ettim",
    "Kapıyı ___ kişi komşumuzdu.|açan|açtı|açar|açmak",
    "Onun bu kadar ___ bilmiyordum.|zengin olduğunu|zengin olduğu|zengindir|zengin olmak",
    "Çocuğa odasını ___.|temizlettim|temizledim|temizlendi|temizlenmiş",
    "Hava ___ rağmen dışarı çıktık.|soğuk olmasına|soğuk olduğu|soğuk olsa|soğuktu",
    "O, hasta ___ işe gitti.|olduğu halde|olunca|olursa|olmak için",
    "Ne kadar çok ___, o kadar iyi konuşursun.|pratik yaparsan|pratik yaptın|pratik yap|pratik yapmak"
  ],
  C1: [
    "Duyduğuma ___, istifa etmiş.|göre|karşın|rağmen|kadar",
    "İşi ___ bitirmez seni ararım.|bitirir|bitirdi|bitirecek|bitirmek",
    "Ona ne kadar ___ dinlemedi.|anlattıysam da|anlattım|anlatırsam|anlatmak",
    "Toplantıya ___ olsaydın, bunu bilirdin.|katılmış|katılan|katılacak|katılma",
    "Söylediklerinin doğru ___ inanmıyorum.|olduğuna|olduğunu|olmasını|olan",
    "Mektubun ___ gönderildiği belli değil.|kim tarafından|kimin|kime|kimi",
    "O kadar ___ ki yürüyemiyordu.|yorgundu|yorgun|yorgunken|yorgunluk",
    "Polis tarafından ___ adam serbest bırakıldı.|yakalanan|yakalayan|yakaladı|yakalanır"
  ],
  C2: [
    "Bunu bilmiyor ___, bilmezden geliyor.|değil|mi|ise|da",
    "Gelecek ___ gelmeyecek mi, belli değil.|mi|da|ise|ki",
    "Öyle bir ___ ki herkes şaşırdı.|konuştu|konuşan|konuşarak|konuşma",
    "Okula ___ sokaklarda dolaşıyor.|gideceğine|gidecek|gitmek|gidince",
    "Hava sıcak ___ sıcak!|mı|da|ki|ise",
    "Çalıştı ___ çalıştı, sonunda başardı.|da|mi|ki|ise",
    "Ne ___ ne de dinlenebildim.|çalışabildim|çalışabilen|çalışabilmek|çalışabilir",
    "Ali gelse ___, bir şey değişmezdi.|bile|ki|mi|ise"
  ]
};

const RU = {
  A1: [
    "Меня ___ Анна.|зовут|зовёт|зову|звать",
    "Я ___ по-русски.|говорю|говоришь|говорит|говорим",
    "Это ___ книга.|моя|мой|моё|мои",
    "Мы ___ в Москве.|живём|живёте|живут|живу",
    "У меня ___ брат.|есть|быть|есть ли|будь",
    "Он читает ___.|книгу|книга|книгой|книге",
    "Где ___ вокзал?|находится|находятся|находиться|находишься",
    "Я иду в ___.|школу|школа|школе|школы",
    "Вы ___ чай?|хотите|хочешь|хотят|хочу"
  ],
  A2: [
    "Вчера я ___ в кино.|ходил|хожу|пойду|ходить",
    "Я живу в ___.|Москве|Москва|Москву|Москвы",
    "У меня нет ___.|машины|машина|машину|машиной",
    "Я дал книгу ___.|брату|брат|брата|братом",
    "Он выше ___.|меня|мне|я|мной",
    "Завтра я ___ письмо.|напишу|написал|писал|написать",
    "Я пишу ___.|ручкой|ручка|ручку|ручке",
    "Мне ___ эта песня.|нравится|нравятся|нравлюсь|нравишься"
  ],
  B1: [
    "Если бы у меня было время, я ___ тебе.|помог бы|помогу|помогал|помочь",
    "Это дом, в ___ я живу.|котором|который|которого|которому",
    "Я не знаю, придёт ___ он.|ли|бы|же|то",
    "Нам нужно купить пять ___.|билетов|билета|билеты|билет",
    "Он сказал, что ___ завтра.|придёт|пришёл|приходил|прийти",
    "Я хочу, чтобы ты ___.|пришёл|придёшь|приходишь|прийти",
    "Студенты ___ к экзамену.|готовятся|готовят|готовится|готовиться",
    "Я горжусь ___.|тобой|тебя|тебе|ты",
    "Письмо было ___ вчера.|написано|написана|написал|писать"
  ],
  B2: [
    "___ домой, он сразу лёг спать.|Вернувшись|Вернулся|Вернуть|Вернувший",
    "Книга, ___ мной вчера, очень интересная.|прочитанная|прочитавшая|прочитанный|читающая",
    "Он говорит так, как будто ___ всё.|знает|знать|знающий|знаем",
    "Не забудь ___ мне завтра.|позвонить|позвонил|позвони|звонит",
    "Я ни ___ не видел.|кого|кому|кем|кто",
    "Чем больше читаешь, ___ больше знаешь.|тем|чем|так|то",
    "Мне ___ уйти пораньше.|пришлось|пришёл|пришлась|прийти",
    "Дом, ___ построили в прошлом году, уже продан.|который|которого|котором|которому",
    "Он вошёл, не ___.|постучав|постучать|постучал|постучит"
  ],
  C1: [
    "Будь у меня деньги, я ___ машину.|купил бы|куплю|покупал|купив",
    "Сколько ___ ни пытался, ничего не вышло.|он|его|ему|им",
    "Что бы ты ни ___, я тебе верю.|сказал|сказать|скажешь|говоришь",
    "Где бы он ни ___, он везде находит друзей.|был|есть|будет|быть",
    "Из-за ___ мы опоздали.|пробок|пробками|пробкам|пробкой",
    "Благодаря ___ помощи мы справились.|вашей|вашу|ваша|ваши",
    "Не может быть, ___ он это сказал.|чтобы|что бы|если|ли",
    "Согласно ___, поезд опаздывает.|расписанию|расписания|расписание|расписанием"
  ],
  C2: [
    "Знай я об этом раньше, я бы ___.|пришёл|приду|прихожу|прийти",
    "Стоило ему войти, ___ все замолчали.|как|что|чтобы|когда",
    "Как ___ было трудно, он не сдавался.|ни|не|бы|же",
    "Он ушёл, ___ попрощавшись.|не|ни|без|нет",
    "Ни ___ не было слышно.|звука|звук|звуком|звуку",
    "Того и ___, пойдёт дождь.|гляди|смотри|глядя|видно",
    "Кто бы мог ___, что всё так закончится!|подумать|подумал|подумав|подумает",
    "Мне не до ___.|шуток|шутки|шуткам|шутками",
    "Чуть ___ не упал.|было|бы|же|ли"
  ]
};

const FA = {
  A1: [
    "من دانشجو ___.|هستم|هستی|هست|هستیم",
    "ما در تهران زندگی ___.|می‌کنیم|می‌کنم|می‌کنند|می‌کنی",
    "اسم ___ علی است.|من|مرا|منم|به من",
    "او هر روز به مدرسه ___.|می‌رود|می‌روم|می‌روی|می‌رویم",
    "شما چای ___؟|می‌خورید|می‌خورم|می‌خورد|می‌خوریم",
    "من دو ___ دارم.|برادر|برادرها|برادران|برادری",
    "کتاب ___ میز است.|روی|به|از|با",
    "آنها خوشحال ___.|هستند|هستم|هست|هستی",
    "من سیب ___ دوست دارم.|را|به|از|که"
  ],
  A2: [
    "دیروز به سینما ___.|رفتم|می‌روم|خواهم رفت|بروم",
    "فردا به تو زنگ ___.|خواهم زد|زدم|می‌زدم|زده بودم",
    "علی از من ___ است.|بلندتر|بلند|بلندترین|بلندتری",
    "وقتی بچه بودم، هر روز فوتبال ___.|بازی می‌کردم|بازی کردم|بازی می‌کنم|بازی خواهم کرد",
    "او کتاب را به ___ داد.|من|مرا|منم|ما را",
    "من باید فردا ___.|بروم|رفتم|می‌روم|رفته‌ام",
    "تا حالا به ایران ___؟|رفته‌ای|می‌روی|بروی|خواهی رفت",
    "این بهترین فیلمی است که ___.|دیده‌ام|می‌بینم|ببینم|دیدن"
  ],
  B1: [
    "اگر وقت داشته باشم، به تو ___.|کمک می‌کنم|کمک کرده بودم|کمک کردم|کمک کنم",
    "وقتی رسیدم، قطار ___.|رفته بود|می‌رود|برود|خواهد رفت",
    "می‌خواهم فارسی ___.|یاد بگیرم|یاد گرفتم|یاد می‌گیرم|یاد گرفتن",
    "این نامه دیروز ___.|نوشته شد|نوشت|نویسد|می‌نوشت",
    "کسی ___ دیروز آمد برادرم بود.|که|را|چه|تا",
    "شاید فردا باران ___.|ببارد|بارید|باریده بود|می‌بارید",
    "او گفت که فردا ___.|می‌آید|آمد|آمده بود|بیاید",
    "قبل از اینکه ___، در را ببند.|بروی|رفتی|می‌روی|رفته‌ای"
  ],
  B2: [
    "اگر بیشتر درس خوانده بودی، قبول ___.|می‌شدی|می‌شوی|شدی|بشوی",
    "کاش زودتر ___.|آمده بودی|آمدی|می‌آیی|خواهی آمد",
    "با اینکه خسته ___، به کارش ادامه داد.|بود|باشد|می‌شد|بودن",
    "ممکن است او خانه ___.|نباشد|نبودن|نبود|نبوده",
    "خانه‌ای که در آن ___، خیلی قدیمی است.|زندگی می‌کنیم|زندگی کنیم|زندگی کردن|زندگی‌کننده",
    "قبل از اینکه او ___، ما رفته بودیم.|بیاید|آمد|می‌آمد|آمده",
    "نباید این کار را ___.|می‌کردی|کردی|خواهی کرد|کرده‌ای",
    "هر چه بیشتر تمرین کنی، ___ می‌شوی.|بهتر|بهترین|خوب|خوبی"
  ],
  C1: [
    "اگر می‌دانستم، حتماً ___.|می‌آمدم|آمدم|می‌آیم|بیایم",
    "گویا او از کارش ___.|استعفا داده است|استعفا بدهد|استعفا دادن|استعفا دهنده",
    "هر قدر ___، فایده‌ای نداشت.|تلاش کرد|تلاش کند|تلاش کردن|تلاش‌کننده",
    "مگر اینکه ___، دیر می‌رسیم.|عجله کنیم|عجله کردیم|عجله می‌کنیم|عجله کردن",
    "نامه‌ای که ___ بودی به دستم رسید.|فرستاده|فرستادی|بفرستی|فرستادن",
    "چنانچه سؤالی ___، با ما تماس بگیرید.|داشتید|داشتن|داشته|دارنده",
    "او طوری حرف می‌زد که ___ همه‌چیز را می‌داند.|گویی|زیرا|اگرچه|تا",
    "نه تنها دیر آمد، ___ عذرخواهی هم نکرد.|بلکه|چون|تا|اگر"
  ],
  C2: [
    "چه بیایی ___ نیایی، ما می‌رویم.|چه|یا|و|نه",
    "هرچند ___، کوتاه نیامد.|خسته بود|خسته باشد|خسته شدن|خستگی",
    "او ___ بود که زمین بخورد.|نزدیک|نزد|نزدیکی|نزدیکتر",
    "مبادا این راز را به کسی ___!|بگویی|گفتی|می‌گویی|گفتن",
    "ای کاش هرگز او را ___.|ندیده بودم|ندیدم|نمی‌بینم|نبینم",
    "چه بسا او حقیقت را ___.|نداند|ندانست|ندانستن|نداننده",
    "تا ___ نکنی، نمی‌فهمی.|تجربه|تجربی|مجرب|تجارب",
    "گویی سال‌هاست که یکدیگر را ___.|می‌شناسند|شناختند|بشناسند|شناختن"
  ]
};

export const GRAMMAR = { en: EN, it: IT, de: DE, fr: FR, es: ES, tr: TR, ru: RU, fa: FA };
