// C2 units (added to the two in content.js). Order: en | es | it | fr | de | tr | fa
import { U, W, D } from "./helpers.js";

export const C2 = [
  U({
    id: "academia", level: "C2", color: "#9A4130", icon: "🔎",
    title: "Academic language|Lenguaje académico|Linguaggio accademico|La langue universitaire|Wissenschaftssprache|Akademik dil|زبان دانشگاهی",
    desc: "Hypotheses, methods and careful conclusions|Hipótesis, métodos y conclusiones prudentes|Ipotesi, metodi e conclusioni prudenti|Les hypothèses, les méthodes et les conclusions prudentes|Hypothesen, Methoden und vorsichtige Schlüsse|Hipotezler, yöntemler ve temkinli sonuçlar|فرضیه‌ها، روش‌ها و نتیجه‌گیری‌های محتاطانه",
    words: [
      W("hypothesis", "", "hypothesis|la hipótesis|l'ipotesi|l'hypothèse|die Hypothese|hipotez|فرضیه"),
      W("empirical", "", "empirical|empírico|empirico|empirique|empirisch|ampirik|تجربی"),
      W("methodology", "", "methodology|la metodología|la metodologia|la méthodologie|die Methodik|yöntem bilim|روش‌شناسی"),
      W("corroborate", "", "to corroborate|corroborar|corroborare|corroborer|untermauern|teyit etmek|تأیید کردن"),
      W("paradigm", "", "paradigm|el paradigma|il paradigma|le paradigme|das Paradigma|paradigma|پارادایم"),
      W("extrapolate", "", "to extrapolate|extrapolar|estrapolare|extrapoler|extrapolieren|ekstrapolasyon yapmak|تعمیم دادن"),
      W("caveat", "", "caveat|la salvedad|l'avvertenza|la mise en garde|der Vorbehalt|çekince|قید"),
      W("rigorous", "", "rigorous|riguroso|rigoroso|rigoureux|rigoros|titiz|سخت‌گیرانه")
    ],
    sentences: [
      "The {hypothesis} was not supported by the data|La {hipótesis} no se vio respaldada por los datos|L'{ipotesi} non è stata confermata dai dati|L'{hypothèse} n'a pas été confirmée par les données|Die {Hypothese} wurde durch die Daten nicht gestützt|{Hipotez} verilerle desteklenmedi|{فرضیه} با داده‌ها تأیید نشد",
      "Further studies are needed to {corroborate} these findings|Se necesitan más estudios para {corroborar} estos hallazgos|Servono ulteriori studi per {corroborare} questi risultati|D'autres études sont nécessaires pour {corroborer} ces résultats|Weitere Studien sind nötig, um diese Ergebnisse zu {untermauern}|Bu bulguları {teyit} etmek için daha fazla çalışma gerekiyor|برای {تأیید} این یافته‌ها مطالعات بیشتری لازم است",
      "It would be unwise to {extrapolate} from such a small sample|Sería imprudente {extrapolar} a partir de una muestra tan pequeña|Sarebbe imprudente {estrapolare} da un campione così piccolo|Il serait imprudent d'{extrapoler} à partir d'un échantillon aussi réduit|Es wäre unklug, aus einer so kleinen Stichprobe zu {extrapolieren}|Bu kadar küçük bir örneklemden {ekstrapolasyon} yapmak akıllıca olmaz|{تعمیم} دادن از چنین نمونه کوچکی عاقلانه نیست",
      "One important {caveat} is that all participants were students|Una {salvedad} importante es que todos los participantes eran estudiantes|Un'{avvertenza} importante è che tutti i partecipanti erano studenti|Une {mise} en garde importante : tous les participants étaient étudiants|Ein wichtiger {Vorbehalt} ist, dass alle Teilnehmer Studierende waren|Önemli bir {çekince}, katılımcıların hepsinin öğrenci olması|یک {قید} مهم این است که همه شرکت‌کنندگان دانشجو بودند"
    ],
    dialogs: [
      D("Your conclusions seem rather sweeping. How robust is the methodology?|Sus conclusiones parecen bastante tajantes. ¿Hasta qué punto es sólida la metodología?|Le sue conclusioni sembrano piuttosto generalizzanti. Quanto è solida la metodologia?|Vos conclusions semblent assez générales. Votre méthodologie est-elle solide ?|Ihre Schlussfolgerungen wirken recht pauschal. Wie belastbar ist die Methodik?|Vardığınız sonuçlar oldukça genel görünüyor. Yönteminiz ne kadar sağlam?|نتیجه‌گیری‌هایتان نسبتاً کلی به نظر می‌رسد. روش‌شناسی‌تان چقدر محکم است؟",
        "Fair point; the sample is limited, so the findings should be treated as preliminary.|Es justo; la muestra es limitada, así que los resultados deben considerarse preliminares.|Osservazione giusta; il campione è limitato, quindi i risultati vanno considerati preliminari.|C'est juste ; l'échantillon est limité, les résultats doivent donc être considérés comme préliminaires.|Berechtigter Einwand; die Stichprobe ist begrenzt, daher sind die Ergebnisse als vorläufig zu betrachten.|Haklısınız; örneklem sınırlı, bu yüzden bulgular ön bulgu olarak değerlendirilmeli.|نکته بجایی است؛ نمونه محدود است، پس یافته‌ها باید مقدماتی تلقی شوند."),
      D("Does this study overturn the prevailing paradigm?|¿Este estudio derriba el paradigma imperante?|Questo studio ribalta il paradigma dominante?|Cette étude renverse-t-elle le paradigme dominant ?|Stürzt diese Studie das vorherrschende Paradigma?|Bu çalışma hâkim paradigmayı altüst ediyor mu?|آیا این پژوهش پارادایم غالب را واژگون می‌کند؟",
        "Not quite; it refines it rather than refuting it outright.|No del todo; más que refutarlo, lo matiza.|Non proprio; più che confutarlo, lo affina.|Pas vraiment ; elle l'affine plus qu'elle ne le réfute.|Nicht ganz; sie verfeinert es eher, als es zu widerlegen.|Pek sayılmaz; onu çürütmekten çok inceltiyor.|نه کاملاً؛ بیشتر آن را پالایش می‌کند تا اینکه یکسره ردش کند.")
    ]
  }),
  U({
    id: "rhetoric", level: "C2", color: "#A84A33", icon: "📣",
    title: "Rhetoric|Retórica|Retorica|La rhétorique|Rhetorik|Retorik|فن بیان",
    desc: "Persuasion, irony and fallacies|Persuasión, ironía y falacias|Persuasione, ironia e fallacie|La persuasion, l'ironie et les sophismes|Überzeugung, Ironie und Fehlschlüsse|İkna, ironi ve safsatalar|اقناع، کنایه و مغالطه",
    words: [
      W("eloquent", "", "eloquent|elocuente|eloquente|éloquent|redegewandt|belagatli|شیوا"),
      W("rebut", "", "to rebut|rebatir|confutare|réfuter|widerlegen|çürütmek|رد کردن"),
      W("fallacy", "", "fallacy|la falacia|la fallacia|le sophisme|der Fehlschluss|safsata|مغالطه"),
      W("persuasive", "", "persuasive|persuasivo|persuasivo|persuasif|überzeugend|ikna edici|متقاعدکننده"),
      W("irony", "😏", "irony|la ironía|l'ironia|l'ironie|die Ironie|ironi|کنایه"),
      W("allude", "", "to allude|aludir|alludere|faire allusion|anspielen|ima etmek|اشاره کردن"),
      W("euphemism", "", "euphemism|el eufemismo|l'eufemismo|l'euphémisme|der Euphemismus|örtmece|حسن تعبیر"),
      W("hyperbole", "", "hyperbole|la hipérbole|l'iperbole|l'hyperbole|die Übertreibung|abartı|اغراق")
    ],
    sentences: [
      "She managed to {rebut} every argument point by point|Consiguió {rebatir} cada argumento punto por punto|È riuscita a {confutare} ogni argomento punto per punto|Elle a réussi à {réfuter} chaque argument point par point|Sie konnte jedes Argument Punkt für Punkt {widerlegen}|Her argümanı tek tek {çürütmeyi} başardı|او توانست همه استدلال‌ها را نکته به نکته {رد} کند",
      "Calling mass layoffs restructuring is a classic {euphemism}|Llamar reestructuración a los despidos masivos es un {eufemismo} clásico|Chiamare ristrutturazione i licenziamenti di massa è un classico {eufemismo}|Appeler restructuration des licenciements massifs est un {euphémisme} classique|Massenentlassungen Umstrukturierung zu nennen, ist ein klassischer {Euphemismus}|Toplu işten çıkarmalara yeniden yapılanma demek klasik bir {örtmecedir}|بازسازی نامیدن اخراج‌های گسترده یک {حسن} تعبیر کلاسیک است",
      "His argument rests on a familiar {fallacy}|Su argumento se basa en una {falacia} bien conocida|Il suo argomento si basa su una nota {fallacia}|Son argument repose sur un {sophisme} bien connu|Sein Argument beruht auf einem bekannten {Fehlschluss}|Argümanı bilinen bir {safsataya} dayanıyor|استدلال او بر یک {مغالطه} شناخته‌شده استوار است",
      "The speech {alluded} to the scandal without ever naming it|El discurso {aludió} al escándalo sin nombrarlo nunca|Il discorso ha {alluso} allo scandalo senza mai nominarlo|Le discours a fait {allusion} au scandale sans jamais le nommer|Die Rede {spielte} auf den Skandal an, ohne ihn je zu nennen|Konuşma skandalı hiç adını anmadan {ima} etti|سخنرانی بی‌آنکه نامی ببرد به رسوایی {اشاره} کرد"
    ],
    dialogs: [
      D("Was the candidate's speech persuasive, in your opinion?|En tu opinión, ¿fue persuasivo el discurso del candidato?|Secondo te, il discorso del candidato è stato persuasivo?|À ton avis, le discours du candidat était-il persuasif ?|War die Rede des Kandidaten deiner Meinung nach überzeugend?|Sence adayın konuşması ikna edici miydi?|به نظرت سخنرانی نامزد متقاعدکننده بود؟",
        "Eloquent, certainly, but the rhetoric masked a lack of concrete proposals.|Elocuente, sin duda, pero la retórica ocultaba la falta de propuestas concretas.|Eloquente, certo, ma la retorica mascherava la mancanza di proposte concrete.|Éloquent, certes, mais la rhétorique masquait l'absence de propositions concrètes.|Redegewandt, sicher, aber die Rhetorik verdeckte das Fehlen konkreter Vorschläge.|Belagatli olduğu kesin, ama retorik somut önerilerin eksikliğini gizliyordu.|شیوا بود، بی‌شک، اما لفاظی فقدان پیشنهادهای مشخص را پنهان می‌کرد."),
      D("Are you being ironic, or do you genuinely mean that?|¿Lo dices con ironía o lo piensas de verdad?|Stai facendo dell'ironia o lo pensi davvero?|Tu es ironique ou tu le penses vraiment ?|Meinst du das ironisch oder ernst?|İroni mi yapıyorsun, yoksa gerçekten öyle mi düşünüyorsun?|کنایه می‌زنی یا واقعاً منظورت همین است؟",
        "A bit of both, if I'm honest; there's a grain of truth in every joke.|Un poco de ambas, si te soy sincero; en toda broma hay algo de verdad.|Un po' tutte e due, a dire il vero; in ogni battuta c'è un fondo di verità.|Un peu des deux, pour être honnête ; il y a un fond de vérité dans chaque blague.|Ehrlich gesagt beides; in jedem Witz steckt ein Körnchen Wahrheit.|Açıkçası biraz ikisi de; her şakada bir parça gerçek vardır.|راستش کمی از هر دو؛ در هر شوخی ذره‌ای حقیقت هست.")
    ]
  }),
  U({
    id: "criticism", level: "C2", color: "#8E3E2D", icon: "🪶",
    title: "Criticism|La crítica|La critica|La critique|Kritik|Eleştiri|نقد",
    desc: "Judge films, books and art in depth|Juzga en profundidad cine, libros y arte|Giudica a fondo film, libri e arte|Juger en profondeur films, livres et œuvres d'art|Filme, Bücher und Kunst eingehend beurteilen|Filmleri, kitapları ve sanatı derinlemesine değerlendir|فیلم، کتاب و هنر را عمیق نقد کن",
    words: [
      W("aesthetic", "", "aesthetic|estético|estetico|esthétique|ästhetisch|estetik|زیبایی‌شناختی"),
      W("pretentious", "", "pretentious|pretencioso|pretenzioso|prétentieux|prätentiös|yapmacık|پرمدعا"),
      W("derivative", "", "derivative|poco original|derivativo|peu original|epigonal|özgün olmayan|تقلیدی"),
      W("convey", "", "to convey|transmitir|trasmettere|transmettre|vermitteln|aktarmak|منتقل کردن"),
      W("poignant", "", "poignant|conmovedor|struggente|poignant|ergreifend|dokunaklı|تأثیرگذار"),
      W("juxtaposition", "", "juxtaposition|la yuxtaposición|la giustapposizione|la juxtaposition|die Gegenüberstellung|yan yana koyma|کنار هم نهادن"),
      W("sublime", "", "sublime|sublime|sublime|sublime|erhaben|yüce|والا"),
      W("acclaim", "👏", "acclaim|los elogios|i consensi|les éloges|der Beifall|beğeni|تحسین")
    ],
    sentences: [
      "The film's {juxtaposition} of wealth and poverty is striking|La {yuxtaposición} de riqueza y pobreza en la película es impactante|La {giustapposizione} di ricchezza e povertà nel film è sorprendente|La {juxtaposition} de la richesse et de la pauvreté dans le film est saisissante|Die {Gegenüberstellung} von Reichtum und Armut im Film ist eindrucksvoll|Filmde zenginlik ve yoksulluğun yan yana {konması} çarpıcı|{کنار} هم نهادن ثروت و فقر در فیلم چشمگیر است",
      "Critics dismissed the novel as {derivative}|La crítica despachó la novela como {poco} original|La critica ha liquidato il romanzo come {derivativo}|Les critiques ont jugé le roman {peu} original|Die Kritik tat den Roman als {epigonal} ab|Eleştirmenler romanı {özgün} olmamakla eleştirdi|منتقدان رمان را {تقلیدی} دانستند",
      "Few artists can {convey} grief with such restraint|Pocos artistas saben {transmitir} el dolor con tanta contención|Pochi artisti sanno {trasmettere} il dolore con tanta misura|Peu d'artistes savent {transmettre} le chagrin avec autant de retenue|Nur wenige Künstler können Trauer so zurückhaltend {vermitteln}|Çok az sanatçı acıyı bu kadar ölçülü {aktarabilir}|هنرمندان کمی می‌توانند اندوه را با چنین خویشتن‌داری {منتقل} کنند",
      "The final scene is quietly {poignant}|La escena final es serenamente {conmovedora}|La scena finale è silenziosamente {struggente}|La scène finale est discrètement {poignante}|Die Schlussszene ist auf leise Weise {ergreifend}|Son sahne sessizce {dokunaklı}|صحنه پایانی به شکلی آرام {تأثیرگذار} است"
    ],
    dialogs: [
      D("Isn't this installation rather pretentious?|¿No es esta instalación un poco pretenciosa?|Questa installazione non è un po' pretenziosa?|Cette installation n'est-elle pas un peu prétentieuse ?|Ist diese Installation nicht etwas prätentiös?|Bu enstalasyon biraz yapmacık değil mi?|این چیدمان کمی پرمدعا نیست؟",
        "Perhaps, but it does provoke a reaction, which is arguably the point.|Quizá, pero provoca una reacción, que posiblemente es lo que busca.|Forse, ma suscita una reazione, che in fondo è lo scopo.|Peut-être, mais elle suscite une réaction, ce qui est sans doute le but.|Vielleicht, aber sie provoziert eine Reaktion, und darum geht es wohl.|Belki, ama bir tepki uyandırıyor ki asıl amaç da muhtemelen bu.|شاید، اما واکنش برمی‌انگیزد، که احتمالاً هدف همین است."),
      D("Why do you think the album received such acclaim?|¿Por qué crees que el disco recibió tantos elogios?|Perché pensi che l'album abbia ricevuto tanti consensi?|Pourquoi penses-tu que l'album a reçu autant d'éloges ?|Warum hat das Album deiner Meinung nach so viel Beifall bekommen?|Sence albüm neden bu kadar beğeni topladı?|به نظرت چرا این آلبوم این‌قدر تحسین شد؟",
        "It blends genres effortlessly without ever sounding contrived.|Mezcla géneros sin esfuerzo y nunca suena forzado.|Mescola i generi con naturalezza senza mai sembrare artificioso.|Il mélange les genres avec aisance sans jamais paraître artificiel.|Es verbindet Genres mühelos, ohne je gekünstelt zu wirken.|Türleri zahmetsizce harmanlıyor ve hiç yapay durmuyor.|ژانرها را بی‌زحمت در هم می‌آمیزد، بی‌آنکه هرگز تصنعی به نظر برسد.")
    ]
  }),
  U({
    id: "philosophy", level: "C2", color: "#9F4A36", icon: "🤔",
    title: "Philosophy|Filosofía|Filosofia|La philosophie|Philosophie|Felsefe|فلسفه",
    desc: "Mind, free will and moral questions|La mente, el libre albedrío y la moral|La mente, il libero arbitrio e la morale|L'esprit, le libre arbitre et la morale|Geist, freier Wille und Moral|Zihin, özgür irade ve ahlak|ذهن، اختیار و پرسش‌های اخلاقی",
    words: [
      W("consciousness", "", "consciousness|la conciencia|la coscienza|la conscience|das Bewusstsein|bilinç|آگاهی"),
      W("freewill", "", "free will|el libre albedrío|il libero arbitrio|le libre arbitre|der freie Wille|özgür irade|اختیار"),
      W("presuppose", "", "to presuppose|presuponer|presupporre|présupposer|voraussetzen|varsaymak|پیش‌فرض گرفتن"),
      W("relativism", "", "relativism|el relativismo|il relativismo|le relativisme|der Relativismus|görecelik|نسبی‌گرایی"),
      W("dichotomy", "☯️", "dichotomy|la dicotomía|la dicotomia|la dichotomie|die Dichotomie|ikilik|دوگانگی"),
      W("tenet", "", "tenet|el principio|il principio|le principe|der Grundsatz|ilke|اصل"),
      W("intrinsic", "", "intrinsic|intrínseco|intrinseco|intrinsèque|intrinsisch|içkin|ذاتی"),
      W("existential", "", "existential|existencial|esistenziale|existentiel|existenziell|varoluşsal|وجودی")
    ],
    sentences: [
      "Neuroscience has revived the debate about {consciousness}|La neurociencia ha reavivado el debate sobre la {conciencia}|Le neuroscienze hanno riacceso il dibattito sulla {coscienza}|Les neurosciences ont relancé le débat sur la {conscience}|Die Neurowissenschaft hat die Debatte über das {Bewusstsein} neu entfacht|Sinirbilim {bilinç} tartışmasını yeniden alevlendirdi|علوم اعصاب بحث درباره {آگاهی} را دوباره زنده کرده است",
      "Your argument {presupposes} that people always act rationally|Tu argumento {presupone} que la gente siempre actúa racionalmente|Il tuo argomento {presuppone} che le persone agiscano sempre razionalmente|Ton argument {présuppose} que les gens agissent toujours rationnellement|Dein Argument {setzt} voraus, dass Menschen immer rational handeln|Argümanın insanların her zaman rasyonel davrandığını {varsayıyor}|استدلال تو {پیش‌فرض} می‌گیرد که مردم همیشه عقلانی رفتار می‌کنند",
      "The {dichotomy} between mind and body is increasingly questioned|La {dicotomía} entre mente y cuerpo se cuestiona cada vez más|La {dicotomia} tra mente e corpo è sempre più messa in discussione|La {dichotomie} entre l'esprit et le corps est de plus en plus remise en cause|Die {Dichotomie} von Geist und Körper wird zunehmend infrage gestellt|Zihin ve beden arasındaki {ikilik} giderek daha çok sorgulanıyor|{دوگانگی} ذهن و بدن روزبه‌روز بیشتر زیر سؤال می‌رود",
      "Does nature have {intrinsic} value, or only value for us|¿Tiene la naturaleza un valor {intrínseco} o solo un valor para nosotros|La natura ha un valore {intrinseco} o solo un valore per noi|La nature a-t-elle une valeur {intrinsèque} ou seulement une valeur pour nous|Hat die Natur einen {intrinsischen} Wert oder nur einen Wert für uns|Doğanın {içkin} bir değeri mi var, yoksa sadece bizim için mi değerli|آیا طبیعت ارزش {ذاتی} دارد یا فقط برای ما ارزشمند است"
    ],
    dialogs: [
      D("If everything is determined, can we still be held responsible?|Si todo está determinado, ¿podemos seguir siendo responsables?|Se tutto è determinato, possiamo ancora essere ritenuti responsabili?|Si tout est déterminé, peut-on encore être tenu pour responsable ?|Wenn alles determiniert ist, können wir dann noch verantwortlich sein?|Her şey önceden belirlenmişse, hâlâ sorumlu tutulabilir miyiz?|اگر همه چیز از پیش تعیین شده باشد، آیا هنوز می‌توان ما را مسئول دانست؟",
        "Compatibilists would say yes, as long as we act according to our own reasons.|Los compatibilistas dirían que sí, siempre que actuemos según nuestras propias razones.|I compatibilisti direbbero di sì, purché agiamo secondo le nostre ragioni.|Les compatibilistes diraient oui, pour peu que nous agissions selon nos propres raisons.|Kompatibilisten würden Ja sagen, solange wir aus eigenen Gründen handeln.|Bağdaşırcılar, kendi gerekçelerimize göre davrandığımız sürece evet derdi.|سازگارگرایان می‌گویند بله، تا وقتی بر اساس دلایل خودمان عمل کنیم."),
      D("Isn't moral relativism just an excuse for indifference?|¿No es el relativismo moral solo una excusa para la indiferencia?|Il relativismo morale non è solo una scusa per l'indifferenza?|Le relativisme moral n'est-il pas qu'une excuse pour l'indifférence ?|Ist moralischer Relativismus nicht bloß eine Ausrede für Gleichgültigkeit?|Ahlaki görecelik sadece kayıtsızlık için bir bahane değil mi?|آیا نسبی‌گرایی اخلاقی فقط بهانه‌ای برای بی‌تفاوتی نیست؟",
        "Not necessarily; acknowledging other values needn't mean abandoning one's own.|No necesariamente; reconocer otros valores no implica abandonar los propios.|Non necessariamente; riconoscere altri valori non significa abbandonare i propri.|Pas forcément ; reconnaître d'autres valeurs ne signifie pas renoncer aux siennes.|Nicht unbedingt; andere Werte anzuerkennen heißt nicht, die eigenen aufzugeben.|Şart değil; başka değerleri tanımak kendi değerlerinden vazgeçmek anlamına gelmez.|لزوماً نه؛ به رسمیت شناختن ارزش‌های دیگر به معنای کنار گذاشتن ارزش‌های خود نیست.")
    ]
  }),
  U({
    id: "diplomacy", level: "C2", color: "#B0553A", icon: "🕊️",
    title: "Diplomacy|Diplomacia|Diplomazia|La diplomatie|Diplomatie|Diplomasi|دیپلماسی",
    desc: "Negotiation, sanctions and peace talks|Negociación, sanciones y conversaciones de paz|Negoziati, sanzioni e colloqui di pace|Les négociations, les sanctions et les pourparlers de paix|Verhandlungen, Sanktionen und Friedensgespräche|Müzakere, yaptırımlar ve barış görüşmeleri|مذاکره، تحریم و گفت‌وگوهای صلح",
    words: [
      W("sanctions", "", "sanctions|las sanciones|le sanzioni|les sanctions|die Sanktionen|yaptırımlar|تحریم‌ها"),
      W("ceasefire", "🏳️", "ceasefire|el alto el fuego|il cessate il fuoco|le cessez-le-feu|der Waffenstillstand|ateşkes|آتش‌بس"),
      W("mediate", "", "to mediate|mediar|mediare|servir de médiateur|vermitteln|arabuluculuk yapmak|میانجی‌گری کردن"),
      W("sovereignty", "", "sovereignty|la soberanía|la sovranità|la souveraineté|die Souveränität|egemenlik|حاکمیت"),
      W("envoy", "", "envoy|el enviado|l'inviato|l'émissaire|der Gesandte|elçi|فرستاده"),
      W("stalemate", "", "stalemate|el punto muerto|lo stallo|l'impasse|die Pattsituation|çıkmaz|بن‌بست"),
      W("concession", "", "concession|la concesión|la concessione|la concession|das Zugeständnis|taviz|امتیاز"),
      W("rapprochement", "🤝", "rapprochement|el acercamiento|il riavvicinamento|le rapprochement|die Annäherung|yakınlaşma|نزدیکی")
    ],
    sentences: [
      "Norway offered to {mediate} between the two sides|Noruega se ofreció a {mediar} entre ambas partes|La Norvegia si è offerta di {mediare} tra le due parti|La Norvège a proposé de servir de {médiateur} entre les deux camps|Norwegen bot an, zwischen beiden Seiten zu {vermitteln}|Norveç iki taraf arasında {arabuluculuk} yapmayı teklif etti|نروژ پیشنهاد داد میان دو طرف {میانجی‌گری} کند",
      "The {ceasefire} was broken within hours|El {alto} el fuego se rompió en cuestión de horas|Il {cessate} il fuoco è stato violato nel giro di poche ore|Le {cessez-le-feu} a été rompu en quelques heures|Der {Waffenstillstand} wurde binnen Stunden gebrochen|{Ateşkes} birkaç saat içinde bozuldu|{آتش‌بس} ظرف چند ساعت نقض شد",
      "Talks reached a {stalemate} over the question of borders|Las conversaciones llegaron a un {punto} muerto sobre la cuestión de las fronteras|I negoziati sono arrivati a uno {stallo} sulla questione dei confini|Les pourparlers sont dans l'{impasse} sur la question des frontières|Die Gespräche sind in der Grenzfrage in eine {Pattsituation} geraten|Görüşmeler sınır meselesinde {çıkmaza} girdi|مذاکرات بر سر مسئله مرزها به {بن‌بست} رسید",
      "Neither side was willing to make a {concession}|Ninguna de las partes estaba dispuesta a hacer una {concesión}|Nessuna delle parti era disposta a fare una {concessione}|Aucune des parties n'était prête à faire la moindre {concession}|Keine Seite war zu einem {Zugeständnis} bereit|Hiçbir taraf {taviz} vermeye razı değildi|هیچ طرفی حاضر به دادن {امتیاز} نبود"
    ],
    dialogs: [
      D("Do sanctions actually change a government's behaviour?|¿Las sanciones cambian realmente el comportamiento de un gobierno?|Le sanzioni cambiano davvero il comportamento di un governo?|Les sanctions changent-elles vraiment le comportement d'un gouvernement ?|Ändern Sanktionen tatsächlich das Verhalten einer Regierung?|Yaptırımlar bir hükümetin davranışını gerçekten değiştirir mi?|آیا تحریم‌ها واقعاً رفتار یک دولت را تغییر می‌دهند؟",
        "Seldom on their own; they tend to hurt ordinary citizens more than the elite.|Rara vez por sí solas; suelen perjudicar más a los ciudadanos de a pie que a la élite.|Raramente da sole; tendono a colpire più i cittadini comuni che l'élite.|Rarement à elles seules ; elles frappent souvent davantage les citoyens ordinaires que l'élite.|Selten allein; sie treffen meist eher die einfachen Bürger als die Elite.|Tek başına nadiren; genellikle seçkinlerden çok sıradan vatandaşlara zarar verir.|به‌تنهایی به‌ندرت؛ معمولاً به شهروندان عادی بیش از نخبگان آسیب می‌زنند."),
      D("How would you describe the envoy's approach?|¿Cómo describirías el enfoque del enviado?|Come descriveresti l'approccio dell'inviato?|Comment décrirais-tu l'approche de l'émissaire ?|Wie würdest du das Vorgehen des Gesandten beschreiben?|Elçinin yaklaşımını nasıl tanımlarsın?|رویکرد فرستاده را چطور توصیف می‌کنی؟",
        "Patient and discreet: he prefers quiet back channels to public ultimatums.|Paciente y discreto: prefiere los canales discretos a los ultimátums públicos.|Paziente e discreto: preferisce i canali riservati agli ultimatum pubblici.|Patient et discret : il préfère les canaux officieux aux ultimatums publics.|Geduldig und diskret: Er bevorzugt stille Hintergrundkanäle statt öffentlicher Ultimaten.|Sabırlı ve ketum: kamuoyu önünde ültimatom yerine sessiz arka kanalları tercih ediyor.|صبور و رازدار: کانال‌های پشت‌پرده را به اولتیماتوم‌های علنی ترجیح می‌دهد.")
    ]
  }),
  U({
    id: "legal", level: "C2", color: "#8A3B2A", icon: "🔏",
    title: "Legal language|Lenguaje jurídico|Linguaggio giuridico|La langue juridique|Rechtssprache|Hukuk dili|زبان حقوقی",
    desc: "Contracts, rulings and liability|Contratos, sentencias y responsabilidad|Contratti, sentenze e responsabilità|Les contrats, les jugements et la responsabilité|Verträge, Urteile und Haftung|Sözleşmeler, kararlar ve sorumluluk|قراردادها، احکام و مسئولیت",
    words: [
      W("loophole", "", "loophole|el resquicio legal|la scappatoia|la faille juridique|das Schlupfloch|yasal boşluk|خلأ قانونی"),
      W("liable", "", "liable|responsable|responsabile|responsable|haftbar|sorumlu|مسئول"),
      W("waive", "", "to waive|renunciar a|rinunciare a|renoncer à|verzichten auf|feragat etmek|صرف‌نظر کردن"),
      W("precedent", "", "precedent|el precedente|il precedente|le précédent|der Präzedenzfall|emsal|سابقه قضایی"),
      W("clause", "📑", "clause|la cláusula|la clausola|la clause|die Klausel|madde|بند"),
      W("uphold", "", "to uphold|confirmar|confermare|confirmer|bestätigen|onamak|ابرام کردن"),
      W("jurisdiction", "", "jurisdiction|la jurisdicción|la giurisdizione|la juridiction|die Zuständigkeit|yargı yetkisi|صلاحیت قضایی"),
      W("binding", "", "binding|vinculante|vincolante|contraignant|verbindlich|bağlayıcı|الزام‌آور")
    ],
    sentences: [
      "Wealthy firms exploit every {loophole} in the tax code|Las grandes empresas aprovechan cada {resquicio} del código fiscal|Le grandi aziende sfruttano ogni {scappatoia} del codice fiscale|Les grandes entreprises exploitent chaque {faille} du code fiscal|Reiche Konzerne nutzen jedes {Schlupfloch} im Steuerrecht|Zengin şirketler vergi yasasındaki her {boşluğu} kullanıyor|شرکت‌های ثروتمند از هر {خلأ} قانون مالیاتی سوءاستفاده می‌کنند",
      "The ruling set a {precedent} for future cases|La sentencia sentó un {precedente} para casos futuros|La sentenza ha creato un {precedente} per i casi futuri|Le jugement a créé un {précédent} pour les affaires futures|Das Urteil schuf einen {Präzedenzfall} für künftige Verfahren|Karar gelecekteki davalar için bir {emsal} oluşturdu|این حکم برای پرونده‌های آینده یک {سابقه} قضایی ایجاد کرد",
      "The company was held {liable} for the damage|La empresa fue declarada {responsable} de los daños|L'azienda è stata ritenuta {responsabile} dei danni|L'entreprise a été tenue pour {responsable} des dommages|Das Unternehmen wurde für den Schaden {haftbar} gemacht|Şirket hasardan {sorumlu} tutuldu|شرکت {مسئول} خسارت شناخته شد",
      "The appeal court {upheld} the original verdict|El tribunal de apelación {confirmó} el veredicto original|La corte d'appello ha {confermato} il verdetto originale|La cour d'appel a {confirmé} le verdict initial|Das Berufungsgericht {bestätigte} das ursprüngliche Urteil|İstinaf mahkemesi ilk kararı {onadı}|دادگاه تجدیدنظر حکم اولیه را {ابرام} کرد"
    ],
    dialogs: [
      D("Is the agreement legally binding?|¿Es el acuerdo jurídicamente vinculante?|L'accordo è giuridicamente vincolante?|L'accord est-il juridiquement contraignant ?|Ist die Vereinbarung rechtlich bindend?|Anlaşma hukuken bağlayıcı mı?|آیا این توافق از نظر حقوقی الزام‌آور است؟",
        "Only once both parties have signed it; until then it's merely a declaration of intent.|Solo cuando lo firmen ambas partes; hasta entonces es una mera declaración de intenciones.|Solo quando entrambe le parti l'avranno firmato; fino ad allora è solo una dichiarazione d'intenti.|Seulement une fois signé par les deux parties ; d'ici là, ce n'est qu'une déclaration d'intention.|Erst wenn beide Parteien unterschrieben haben; bis dahin ist es nur eine Absichtserklärung.|Ancak iki taraf da imzaladığında; o zamana kadar sadece bir niyet beyanı.|فقط پس از امضای هر دو طرف؛ تا آن زمان صرفاً یک اعلام قصد است."),
      D("Can I waive my right to a refund?|¿Puedo renunciar a mi derecho a un reembolso?|Posso rinunciare al mio diritto al rimborso?|Puis-je renoncer à mon droit au remboursement ?|Kann ich auf mein Recht auf Erstattung verzichten?|İade hakkımdan feragat edebilir miyim?|می‌توانم از حق بازپرداختم صرف‌نظر کنم؟",
        "In principle, yes, but such a clause may be void under consumer law.|En principio sí, pero esa cláusula podría ser nula según la ley de consumo.|In linea di principio sì, ma una clausola simile può essere nulla secondo il codice del consumo.|En principe, oui, mais une telle clause peut être nulle au regard du droit de la consommation.|Grundsätzlich ja, aber eine solche Klausel kann nach Verbraucherrecht unwirksam sein.|İlke olarak evet, ama böyle bir madde tüketici hukukuna göre geçersiz olabilir.|در اصل بله، اما چنین بندی ممکن است طبق قانون حمایت از مصرف‌کننده باطل باشد.")
    ]
  }),
  U({
    id: "nuance", level: "C2", color: "#A0442F", icon: "🧵",
    title: "Register and nuance|Registro y matices|Registro e sfumature|Registre et nuances|Register und Nuancen|Üslup ve nüans|سبک گفتار و ظرافت‌ها",
    desc: "Connotation, understatement and tone|Connotación, atenuación y tono|Connotazione, litote e tono|La connotation, la litote et le ton|Konnotation, Untertreibung und Tonfall|Yan anlam, az söyleme ve ton|دلالت ضمنی، کم‌گویی و لحن",
    words: [
      W("colloquial", "", "colloquial|coloquial|colloquiale|familier|umgangssprachlich|gündelik|محاوره‌ای"),
      W("connotation", "", "connotation|la connotación|la connotazione|la connotation|die Konnotation|yan anlam|دلالت ضمنی"),
      W("understatement", "", "understatement|la litote|la litote|la litote|die Untertreibung|az söyleme|کم‌گویی"),
      W("register", "", "register|el registro|il registro|le registre|das Register|üslup|سبک گفتار"),
      W("pun", "🎭", "pun|el juego de palabras|il gioco di parole|le jeu de mots|das Wortspiel|kelime oyunu|بازی با کلمات"),
      W("nuance", "", "nuance|el matiz|la sfumatura|la nuance|die Nuance|nüans|ظرافت معنایی"),
      W("wry", "", "wry|socarrón|ironico|ironique|trocken|alaycı|طعنه‌آمیز"),
      W("paraphrase", "", "to paraphrase|parafrasear|parafrasare|paraphraser|paraphrasieren|başka sözcüklerle anlatmak|بازگویی کردن")
    ],
    sentences: [
      "That word has a negative {connotation} in Spain|Esa palabra tiene una {connotación} negativa en España|Quella parola ha una {connotazione} negativa in Spagna|Ce mot a une {connotation} négative en Espagne|Dieses Wort hat in Spanien eine negative {Konnotation}|O kelimenin İspanya'da olumsuz bir {yan} anlamı var|آن واژه در اسپانیا {دلالت} ضمنی منفی دارد",
      "To say the exam went badly would be an {understatement}|Decir que el examen salió mal sería una {litote}|Dire che l'esame è andato male sarebbe una {litote}|Dire que l'examen s'est mal passé serait une {litote}|Zu sagen, die Prüfung sei schlecht gelaufen, wäre eine {Untertreibung}|Sınavın kötü geçtiğini söylemek {az} söylemek olur|اینکه بگوییم امتحان بد پیش رفت {کم‌گویی} است",
      "His humour is so {wry} that people miss half the jokes|Su humor es tan {socarrón} que la gente se pierde la mitad de los chistes|Il suo umorismo è così {ironico} che la gente perde metà delle battute|Son humour est si {ironique} qu'on rate la moitié de ses blagues|Sein Humor ist so {trocken}, dass man die Hälfte der Witze verpasst|Mizahı o kadar {alaycı} ki insanlar şakaların yarısını kaçırıyor|شوخ‌طبعی‌اش آن‌قدر {طعنه‌آمیز} است که مردم نیمی از شوخی‌ها را نمی‌فهمند",
      "Could you {paraphrase} that in simpler terms|¿Podrías {parafrasear} eso en términos más sencillos|Potresti {parafrasare} in termini più semplici|Pourrais-tu {paraphraser} cela plus simplement|Könntest du das einfacher {paraphrasieren}|Bunu daha basit sözcüklerle {anlatabilir} misin|می‌توانی آن را به زبان ساده‌تر {بازگویی} کنی"
    ],
    dialogs: [
      D("Can I use this expression in a job interview?|¿Puedo usar esta expresión en una entrevista de trabajo?|Posso usare questa espressione in un colloquio di lavoro?|Puis-je utiliser cette expression en entretien d'embauche ?|Kann ich diesen Ausdruck in einem Vorstellungsgespräch verwenden?|Bu ifadeyi iş görüşmesinde kullanabilir miyim?|می‌توانم این اصطلاح را در مصاحبه کاری به کار ببرم؟",
        "Better not; it's rather colloquial and might come across as flippant.|Mejor no; es bastante coloquial y podría parecer frívola.|Meglio di no; è piuttosto colloquiale e potrebbe sembrare irriverente.|Mieux vaut éviter ; elle est assez familière et pourrait paraître désinvolte.|Lieber nicht; er ist ziemlich umgangssprachlich und könnte salopp wirken.|Kullanmasan iyi olur; oldukça gündelik ve laubali algılanabilir.|بهتر است نه؛ نسبتاً محاوره‌ای است و ممکن است سبک‌سرانه به نظر برسد."),
      D("Is there a difference between stubborn and determined?|¿Hay diferencia entre terco y decidido?|C'è differenza tra testardo e determinato?|Y a-t-il une différence entre têtu et déterminé ?|Gibt es einen Unterschied zwischen stur und entschlossen?|İnatçı ile kararlı arasında bir fark var mı?|میان لجباز و مصمم فرقی هست؟",
        "They mean almost the same, but one is a criticism and the other a compliment.|Significan casi lo mismo, pero uno es una crítica y el otro un elogio.|Significano quasi la stessa cosa, ma uno è una critica e l'altro un complimento.|Ils veulent presque dire la même chose, mais l'un est une critique et l'autre un compliment.|Sie bedeuten fast dasselbe, aber das eine ist Kritik, das andere ein Kompliment.|Neredeyse aynı anlama geliyorlar ama biri eleştiri, diğeri iltifat.|تقریباً یک معنا دارند، اما یکی انتقاد است و دیگری تعریف.")
    ]
  }),
  U({
    id: "futures", level: "C2", color: "#96462F", icon: "🌱",
    title: "Our shared future|Nuestro futuro común|Il nostro futuro comune|Notre avenir commun|Unsere gemeinsame Zukunft|Ortak geleceğimiz|آینده مشترک ما",
    desc: "Climate, responsibility and future generations|Clima, responsabilidad y generaciones futuras|Clima, responsabilità e generazioni future|Le climat, la responsabilité et les générations futures|Klima, Verantwortung und künftige Generationen|İklim, sorumluluk ve gelecek kuşaklar|اقلیم، مسئولیت و نسل‌های آینده",
    words: [
      W("irreversible", "", "irreversible|irreversible|irreversibile|irréversible|unumkehrbar|geri döndürülemez|برگشت‌ناپذیر"),
      W("threshold", "", "threshold|el umbral|la soglia|le seuil|die Schwelle|eşik|آستانه"),
      W("curb", "", "to curb|frenar|frenare|freiner|eindämmen|dizginlemek|مهار کردن"),
      W("jeopardise", "⚠️", "to jeopardise|comprometer|compromettere|compromettre|gefährden|tehlikeye atmak|به خطر انداختن"),
      W("stewardship", "", "stewardship|la gestión responsable|la tutela|la gestion responsable|die Verantwortung|sorumlu yönetim|سرپرستی مسئولانه"),
      W("foresight", "🔭", "foresight|la previsión|la lungimiranza|la clairvoyance|die Weitsicht|öngörü|آینده‌نگری"),
      W("intergenerational", "", "intergenerational|intergeneracional|intergenerazionale|intergénérationnel|generationenübergreifend|kuşaklararası|بین‌نسلی"),
      W("deplete", "", "to deplete|agotar|esaurire|épuiser|erschöpfen|tüketmek|تمام کردن")
    ],
    sentences: [
      "Scientists warn that some of the damage may already be {irreversible}|Los científicos advierten de que parte del daño podría ser ya {irreversible}|Gli scienziati avvertono che parte del danno potrebbe essere già {irreversibile}|Les scientifiques avertissent qu'une partie des dégâts est peut-être déjà {irréversible}|Wissenschaftler warnen, dass manche Schäden bereits {unumkehrbar} sein könnten|Bilim insanları hasarın bir kısmının çoktan {geri} döndürülemez olabileceği konusunda uyarıyor|دانشمندان هشدار می‌دهند که بخشی از آسیب شاید دیگر {برگشت‌ناپذیر} باشد",
      "Once a certain {threshold} is crossed, the ice sheets will collapse|Una vez superado cierto {umbral}, los casquetes de hielo colapsarán|Superata una certa {soglia}, le calotte glaciali crolleranno|Une fois un certain {seuil} franchi, les calottes glaciaires s'effondreront|Sobald eine bestimmte {Schwelle} überschritten ist, werden die Eisschilde kollabieren|Belli bir {eşik} aşıldığında buz tabakaları çökecek|وقتی از {آستانه} معینی عبور شود، صفحه‌های یخی فرو می‌ریزند",
      "Quick profits must not {jeopardise} the wellbeing of future generations|Los beneficios rápidos no deben {comprometer} el bienestar de las generaciones futuras|I profitti facili non devono {compromettere} il benessere delle generazioni future|Les profits rapides ne doivent pas {compromettre} le bien-être des générations futures|Schnelle Gewinne dürfen das Wohl künftiger Generationen nicht {gefährden}|Hızlı kârlar gelecek kuşakların refahını {tehlikeye} atmamalı|سودهای زودگذر نباید رفاه نسل‌های آینده را به {خطر} بیندازند",
      "We are {depleting} groundwater faster than it can be replenished|Estamos {agotando} las aguas subterráneas más rápido de lo que se reponen|Stiamo {esaurendo} le falde acquifere più in fretta di quanto si ricarichino|Nous {épuisons} les nappes phréatiques plus vite qu'elles ne se renouvellent|Wir {erschöpfen} das Grundwasser schneller, als es sich erneuern kann|Yeraltı sularını yenilenebileceklerinden daha hızlı {tüketiyoruz}|ما آب‌های زیرزمینی را سریع‌تر از آنکه جایگزین شوند {تمام} می‌کنیم"
    ],
    dialogs: [
      D("Do we owe anything to generations not yet born?|¿Les debemos algo a las generaciones que aún no han nacido?|Dobbiamo qualcosa alle generazioni non ancora nate?|Devons-nous quelque chose aux générations qui ne sont pas encore nées ?|Schulden wir den noch ungeborenen Generationen etwas?|Henüz doğmamış kuşaklara bir borcumuz var mı?|آیا به نسل‌هایی که هنوز به دنیا نیامده‌اند دِینی داریم؟",
        "Surely; we're merely custodians of a planet we have borrowed from them.|Sin duda; somos meros custodios de un planeta que les hemos tomado prestado.|Certamente; siamo semplici custodi di un pianeta che abbiamo preso in prestito da loro.|Assurément ; nous ne sommes que les gardiens d'une planète que nous leur avons empruntée.|Gewiss; wir sind nur Hüter eines Planeten, den wir von ihnen geliehen haben.|Elbette; biz onlardan ödünç aldığımız bir gezegenin yalnızca emanetçileriyiz.|بی‌شک؛ ما فقط امانت‌داران سیاره‌ای هستیم که از آن‌ها قرض گرفته‌ایم."),
      D("Is technological innovation enough to curb emissions?|¿Basta la innovación tecnológica para frenar las emisiones?|L'innovazione tecnologica basta a frenare le emissioni?|L'innovation technologique suffit-elle à freiner les émissions ?|Reicht technologische Innovation aus, um Emissionen einzudämmen?|Teknolojik yenilik emisyonları dizginlemeye yeter mi?|آیا نوآوری فناورانه برای مهار آلایندگی کافی است؟",
        "It's necessary but hardly sufficient without a shift in how we consume.|Es necesaria, pero difícilmente suficiente sin un cambio en nuestra forma de consumir.|È necessaria, ma difficilmente sufficiente senza un cambiamento nel modo in cui consumiamo.|Elle est nécessaire mais guère suffisante sans un changement de nos modes de consommation.|Sie ist notwendig, aber kaum ausreichend, ohne dass sich unser Konsum ändert.|Gerekli, ama tüketim biçimimiz değişmeden pek yeterli değil.|لازم است، اما بدون تغییر در شیوه مصرف ما به‌سختی کافی است.")
    ]
  })
];
