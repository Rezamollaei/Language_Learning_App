// C1 units (added to the two in content.js). Order: en | es | it | fr | de | tr | fa
import { U, W, D } from "./helpers.js";

export const C1 = [
  U({
    id: "psychology", level: "C1", color: "#AE4B31", icon: "🧠",
    title: "Mind and behaviour|Mente y conducta|Mente e comportamento|L'esprit et le comportement|Psyche und Verhalten|Zihin ve davranış|ذهن و رفتار",
    desc: "Stress, habits and resilience|Estrés, hábitos y resiliencia|Stress, abitudini e resilienza|Le stress, les habitudes et la résilience|Stress, Gewohnheiten und Resilienz|Stres, alışkanlıklar ve dayanıklılık|استرس، عادت‌ها و تاب‌آوری",
    words: [
      W("behaviour", "", "behaviour|el comportamiento|il comportamento|le comportement|das Verhalten|davranış|رفتار"),
      W("cope", "", "to cope|sobrellevar|far fronte|faire face|bewältigen|başa çıkmak|کنار آمدن"),
      W("resilience", "", "resilience|la resiliencia|la resilienza|la résilience|die Resilienz|dayanıklılık|تاب‌آوری"),
      W("selfesteem", "", "self-esteem|la autoestima|l'autostima|l'estime de soi|das Selbstwertgefühl|özgüven|عزت نفس"),
      W("anxiety", "", "anxiety|la ansiedad|l'ansia|l'anxiété|die Angst|kaygı|اضطراب"),
      W("unconscious", "", "unconscious|inconsciente|inconscio|inconscient|unbewusst|bilinçdışı|ناخودآگاه"),
      W("overcome", "", "to overcome|superar|superare|surmonter|überwinden|üstesinden gelmek|غلبه کردن"),
      W("motivation", "", "motivation|la motivación|la motivazione|la motivation|die Motivation|motivasyon|انگیزه")
    ],
    sentences: [
      "Her {resilience} after the accident impressed everyone|Su {resiliencia} tras el accidente impresionó a todos|La sua {resilienza} dopo l'incidente ha colpito tutti|Sa {résilience} après l'accident a impressionné tout le monde|Ihre {Resilienz} nach dem Unfall beeindruckte alle|Kazadan sonraki {dayanıklılığı} herkesi etkiledi|{تاب‌آوری} او پس از تصادف همه را تحت‌تأثیر قرار داد",
      "Constant notifications can heighten {anxiety}|Las notificaciones constantes pueden aumentar la {ansiedad}|Le notifiche continue possono aumentare l'{ansia}|Les notifications incessantes peuvent accroître l'{anxiété}|Ständige Benachrichtigungen können die {Angst} verstärken|Sürekli bildirimler {kaygıyı} artırabilir|اعلان‌های مداوم می‌تواند {اضطراب} را تشدید کند",
      "It took him years to {overcome} his fear of flying|Le llevó años {superar} su miedo a volar|Gli ci sono voluti anni per {superare} la paura di volare|Il lui a fallu des années pour {surmonter} sa peur de l'avion|Er brauchte Jahre, um seine Flugangst zu {überwinden}|Uçma korkusunun {üstesinden} gelmesi yıllar sürdü|سال‌ها طول کشید تا بر ترس از پرواز {غلبه} کند",
      "Much of our {behaviour} is driven by habits rather than choices|Gran parte de nuestro {comportamiento} se rige por hábitos más que por decisiones|Gran parte del nostro {comportamento} è guidata dalle abitudini più che dalle scelte|Une grande partie de notre {comportement} relève de l'habitude plutôt que du choix|Ein Großteil unseres {Verhaltens} wird eher von Gewohnheiten als von Entscheidungen gesteuert|{Davranışlarımızın} çoğu seçimlerden çok alışkanlıklarla yönlenir|بخش زیادی از {رفتار} ما بیشتر از عادت‌ها ناشی می‌شود تا انتخاب‌ها"
    ],
    dialogs: [
      D("How do you cope with pressure at work?|¿Cómo sobrellevas la presión en el trabajo?|Come gestisci la pressione al lavoro?|Comment fais-tu face à la pression au travail ?|Wie gehst du mit Druck bei der Arbeit um?|İşteki baskıyla nasıl başa çıkıyorsun?|با فشار کاری چطور کنار می‌آیی؟",
        "I've learnt to set boundaries and not to take everything personally.|He aprendido a poner límites y a no tomármelo todo como algo personal.|Ho imparato a pormi dei limiti e a non prendere tutto sul personale.|J'ai appris à poser des limites et à ne pas tout prendre personnellement.|Ich habe gelernt, Grenzen zu setzen und nicht alles persönlich zu nehmen.|Sınır koymayı ve her şeyi kişisel algılamamayı öğrendim.|یاد گرفته‌ام مرز بگذارم و همه چیز را شخصی نگیرم."),
      D("Why do you think people procrastinate?|¿Por qué crees que la gente lo deja todo para mañana?|Secondo te, perché la gente rimanda?|À ton avis, pourquoi les gens procrastinent-ils ?|Warum schieben Menschen deiner Meinung nach Dinge auf?|Sence insanlar neden işleri erteler?|به نظرت چرا آدم‌ها کارها را به تعویق می‌اندازند؟",
        "Often it's not laziness but fear of failing that holds them back.|A menudo no es pereza, sino miedo a fracasar lo que los frena.|Spesso non è pigrizia, ma la paura di fallire a frenarli.|Souvent, ce n'est pas la paresse mais la peur d'échouer qui les retient.|Oft ist es nicht Faulheit, sondern die Angst vor dem Scheitern, die sie bremst.|Çoğu zaman onları durduran tembellik değil, başarısız olma korkusudur.|اغلب تنبلی نیست، بلکه ترس از شکست است که مانعشان می‌شود.")
    ]
  }),
  U({
    id: "politics", level: "C1", color: "#9E4330", icon: "🏛️",
    title: "Politics|Política|Politica|La politique|Politik|Siyaset|سیاست",
    desc: "Elections, campaigns and coalitions|Elecciones, campañas y coaliciones|Elezioni, campagne e coalizioni|Les élections, les campagnes et les coalitions|Wahlen, Wahlkämpfe und Koalitionen|Seçimler, kampanyalar ve koalisyonlar|انتخابات، کارزارها و ائتلاف‌ها",
    words: [
      W("election", "🗳️", "election|las elecciones|le elezioni|les élections|die Wahl|seçim|انتخابات"),
      W("candidate", "", "candidate|el candidato|il candidato|le candidat|der Kandidat|aday|نامزد"),
      W("coalition", "🤝", "coalition|la coalición|la coalizione|la coalition|die Koalition|koalisyon|ائتلاف"),
      W("vote", "", "to vote|votar|votare|voter|wählen|oy vermek|رأی دادن"),
      W("campaign", "📣", "campaign|la campaña|la campagna|la campagne|der Wahlkampf|kampanya|کارزار"),
      W("turnout", "", "turnout|la participación|l'affluenza|la participation|die Wahlbeteiligung|katılım oranı|میزان مشارکت"),
      W("policy", "", "policy|la política|la politica|la politique|die Politik|politika|سیاست"),
      W("resign", "", "to resign|dimitir|dimettersi|démissionner|zurücktreten|istifa etmek|استعفا دادن")
    ],
    sentences: [
      "{Turnout} was the lowest in fifty years|La {participación} fue la más baja en cincuenta años|L'{affluenza} è stata la più bassa degli ultimi cinquant'anni|La {participation} a été la plus faible depuis cinquante ans|Die {Wahlbeteiligung} war die niedrigste seit fünfzig Jahren|{Katılım} oranı son elli yılın en düşüğüydü|{میزان} مشارکت در پنجاه سال گذشته پایین‌ترین بود",
      "The minister was forced to {resign} after the scandal|El ministro se vio obligado a {dimitir} tras el escándalo|Il ministro è stato costretto a {dimettersi} dopo lo scandalo|Le ministre a été contraint de {démissionner} après le scandale|Der Minister musste nach dem Skandal {zurücktreten}|Bakan skandalın ardından {istifa} etmek zorunda kaldı|وزیر پس از رسوایی مجبور به {استعفا} شد",
      "No party won a majority, so a {coalition} is likely|Ningún partido obtuvo la mayoría, así que es probable una {coalición}|Nessun partito ha ottenuto la maggioranza, quindi è probabile una {coalizione}|Aucun parti n'a obtenu la majorité, une {coalition} est donc probable|Keine Partei hat die Mehrheit, daher ist eine {Koalition} wahrscheinlich|Hiçbir parti çoğunluğu alamadı, bu yüzden bir {koalisyon} olası|هیچ حزبی اکثریت را به دست نیاورد، پس {ائتلاف} محتمل است",
      "The {campaign} focused almost entirely on immigration|La {campaña} se centró casi por completo en la inmigración|La {campagna} si è concentrata quasi interamente sull'immigrazione|La {campagne} s'est presque entièrement concentrée sur l'immigration|Der {Wahlkampf} drehte sich fast nur um Einwanderung|{Kampanya} neredeyse tamamen göç üzerine kuruluydu|{کارزار} تقریباً به‌طور کامل بر مهاجرت متمرکز بود"
    ],
    dialogs: [
      D("Why do you think so many young people don't vote?|¿Por qué crees que tantos jóvenes no votan?|Perché pensi che tanti giovani non votino?|Pourquoi penses-tu que tant de jeunes ne votent pas ?|Warum gehen deiner Meinung nach so viele junge Leute nicht wählen?|Sence neden bu kadar çok genç oy kullanmıyor?|به نظرت چرا این‌همه جوان رأی نمی‌دهند؟",
        "Many feel that politicians ignore the issues that matter to them.|Muchos sienten que los políticos ignoran los temas que les importan.|Molti sentono che i politici ignorano i temi che stanno loro a cuore.|Beaucoup ont le sentiment que les politiques ignorent ce qui compte pour eux.|Viele haben das Gefühl, dass Politiker ihre Themen ignorieren.|Birçoğu politikacıların kendileri için önemli konuları görmezden geldiğini düşünüyor.|بسیاری احساس می‌کنند سیاستمداران مسائل مهم برایشان را نادیده می‌گیرند."),
      D("Should voting be compulsory?|¿Debería ser obligatorio votar?|Il voto dovrebbe essere obbligatorio?|Le vote devrait-il être obligatoire ?|Sollte die Wahl Pflicht sein?|Oy kullanmak zorunlu olmalı mı?|آیا رأی دادن باید اجباری باشد؟",
        "I doubt it; forcing people to vote doesn't make them better informed.|Lo dudo; obligar a la gente a votar no hace que esté mejor informada.|Ne dubito; costringere la gente a votare non la rende più informata.|J'en doute ; forcer les gens à voter ne les rend pas mieux informés.|Das bezweifle ich; Menschen zur Wahl zu zwingen, macht sie nicht besser informiert.|Sanmıyorum; insanları oy vermeye zorlamak onları daha bilgili yapmaz.|شک دارم؛ اجبار مردم به رأی دادن آن‌ها را آگاه‌تر نمی‌کند.")
    ]
  }),
  U({
    id: "globalisation", level: "C1", color: "#B5562F", icon: "🌐",
    title: "Globalisation|Globalización|Globalizzazione|La mondialisation|Globalisierung|Küreselleşme|جهانی‌شدن",
    desc: "Trade, supply chains and their costs|Comercio, cadenas de suministro y sus costes|Commercio, catene di approvvigionamento e i loro costi|Le commerce, les chaînes d'approvisionnement et leur coût|Handel, Lieferketten und ihre Kosten|Ticaret, tedarik zincirleri ve bedelleri|تجارت، زنجیره‌های تأمین و هزینه‌هایشان",
    words: [
      W("trade", "🚢", "trade|el comercio|il commercio|le commerce|der Handel|ticaret|تجارت"),
      W("tariff", "", "tariff|el arancel|il dazio|le droit de douane|der Zoll|gümrük vergisi|تعرفه"),
      W("multinational", "", "multinational|la multinacional|la multinazionale|la multinationale|der Konzern|çok uluslu şirket|شرکت چندملیتی"),
      W("outsourcing", "", "outsourcing|la deslocalización|la delocalizzazione|la délocalisation|die Auslagerung|dış kaynak kullanımı|برون‌سپاری"),
      W("supplychain", "🔗", "supply chain|la cadena de suministro|la catena di approvvigionamento|la chaîne d'approvisionnement|die Lieferkette|tedarik zinciri|زنجیره تأمین"),
      W("exploit", "", "to exploit|explotar|sfruttare|exploiter|ausbeuten|sömürmek|استثمار کردن"),
      W("interdependence", "", "interdependence|la interdependencia|l'interdipendenza|l'interdépendance|die gegenseitige Abhängigkeit|karşılıklı bağımlılık|وابستگی متقابل"),
      W("workforce", "", "workforce|la mano de obra|la manodopera|la main-d'œuvre|die Arbeitskräfte|iş gücü|نیروی کار")
    ],
    sentences: [
      "New {tariffs} could trigger a trade war|Los nuevos {aranceles} podrían desencadenar una guerra comercial|I nuovi {dazi} potrebbero scatenare una guerra commerciale|Les nouveaux {droits} de douane pourraient déclencher une guerre commerciale|Neue {Zölle} könnten einen Handelskrieg auslösen|Yeni gümrük {vergileri} bir ticaret savaşını tetikleyebilir|{تعرفه‌های} جدید می‌تواند جنگ تجاری به راه بیندازد",
      "The pandemic exposed how fragile the global supply {chain} is|La pandemia reveló lo frágil que es la {cadena} de suministro mundial|La pandemia ha mostrato quanto sia fragile la {catena} di approvvigionamento globale|La pandémie a révélé la fragilité de la {chaîne} d'approvisionnement mondiale|Die Pandemie hat gezeigt, wie anfällig die globale {Lieferkette} ist|Pandemi küresel tedarik {zincirinin} ne kadar kırılgan olduğunu gösterdi|همه‌گیری نشان داد {زنجیره} تأمین جهانی چقدر شکننده است",
      "Some brands are accused of {exploiting} cheap labour|Algunas marcas son acusadas de {explotar} mano de obra barata|Alcuni marchi sono accusati di {sfruttare} manodopera a basso costo|Certaines marques sont accusées d'{exploiter} une main-d'œuvre bon marché|Manchen Marken wird vorgeworfen, billige Arbeitskräfte {auszubeuten}|Bazı markalar ucuz iş gücünü {sömürmekle} suçlanıyor|برخی برندها به {استثمار} نیروی کار ارزان متهم‌اند",
      "{Outsourcing} cut costs but cost thousands of local jobs|La {deslocalización} redujo costes pero costó miles de empleos locales|La {delocalizzazione} ha ridotto i costi ma è costata migliaia di posti di lavoro|La {délocalisation} a réduit les coûts mais a coûté des milliers d'emplois|Die {Auslagerung} senkte die Kosten, kostete aber Tausende Arbeitsplätze|Dış {kaynak} kullanımı maliyetleri düşürdü ama binlerce yerel işe mal oldu|{برون‌سپاری} هزینه‌ها را کاهش داد اما هزاران شغل محلی را از بین برد"
    ],
    dialogs: [
      D("Has globalisation done more good than harm?|¿La globalización ha hecho más bien que mal?|La globalizzazione ha fatto più bene che male?|La mondialisation a-t-elle fait plus de bien que de mal ?|Hat die Globalisierung mehr genützt als geschadet?|Küreselleşme zarardan çok fayda mı sağladı?|آیا جهانی‌شدن بیشتر سود داشته تا زیان؟",
        "On the whole, yes, though its benefits have been very unevenly distributed.|En conjunto sí, aunque sus beneficios se han repartido de forma muy desigual.|Nel complesso sì, anche se i benefici sono stati distribuiti in modo molto disuguale.|Dans l'ensemble, oui, même si ses bienfaits ont été très inégalement répartis.|Insgesamt ja, auch wenn ihre Vorteile sehr ungleich verteilt sind.|Genel olarak evet, ancak faydaları çok eşitsiz dağıldı.|در مجموع بله، هرچند منافعش بسیار نابرابر توزیع شده است."),
      D("Should we buy local products, even if they cost more?|¿Deberíamos comprar productos locales aunque cuesten más?|Dovremmo comprare prodotti locali, anche se costano di più?|Devrait-on acheter local, même si c'est plus cher ?|Sollten wir regionale Produkte kaufen, auch wenn sie mehr kosten?|Daha pahalı olsalar bile yerel ürünler mi almalıyız?|آیا باید محصولات محلی بخریم، حتی اگر گران‌تر باشند؟",
        "Whenever we can afford it, since it supports the local economy and cuts emissions.|Siempre que podamos permitírnoslo, ya que apoya la economía local y reduce las emisiones.|Ogni volta che possiamo permettercelo, perché sostiene l'economia locale e riduce le emissioni.|Chaque fois qu'on peut se le permettre, car cela soutient l'économie locale et réduit les émissions.|Wann immer wir es uns leisten können, denn es stärkt die regionale Wirtschaft und senkt Emissionen.|Gücümüz yettikçe, çünkü yerel ekonomiyi destekliyor ve emisyonları azaltıyor.|هر وقت توانش را داشته باشیم، چون از اقتصاد محلی حمایت می‌کند و آلایندگی را کم می‌کند.")
    ]
  }),
  U({
    id: "leadership", level: "C1", color: "#A3502F", icon: "🧭",
    title: "Leading a team|Dirigir un equipo|Guidare un team|Diriger une équipe|Ein Team führen|Ekip yönetmek|رهبری تیم",
    desc: "Delegate, give feedback and reach consensus|Delega, da tu opinión y llega a acuerdos|Delega, dai feedback e raggiungi il consenso|Déléguer, faire des retours et trouver un consensus|Delegieren, Feedback geben und Konsens finden|Yetki devret, geri bildirim ver ve uzlaşıya var|تفویض کن، بازخورد بده و به اجماع برس",
    words: [
      W("delegate", "", "to delegate|delegar|delegare|déléguer|delegieren|yetki devretmek|تفویض کردن"),
      W("accountability", "", "accountability|la rendición de cuentas|la responsabilità|la responsabilité|die Verantwortlichkeit|hesap verebilirlik|پاسخ‌گویی"),
      W("feedback", "🗨️", "feedback|la retroalimentación|il feedback|le retour|das Feedback|geri bildirim|بازخورد"),
      W("deadline", "⏳", "deadline|el plazo|la scadenza|l'échéance|die Frist|son tarih|مهلت"),
      W("consensus", "", "consensus|el consenso|l'accordo|le consensus|der Konsens|uzlaşı|اجماع"),
      W("prioritise", "", "to prioritise|priorizar|dare priorità|prioriser|priorisieren|önceliklendirmek|اولویت‌بندی کردن"),
      W("initiative", "", "initiative|la iniciativa|l'iniziativa|l'initiative|die Initiative|inisiyatif|ابتکار"),
      W("workload", "", "workload|la carga de trabajo|il carico di lavoro|la charge de travail|die Arbeitsbelastung|iş yükü|حجم کار")
    ],
    sentences: [
      "A good manager knows when to {delegate}|Un buen jefe sabe cuándo {delegar}|Un buon manager sa quando {delegare}|Un bon manager sait quand {déléguer}|Eine gute Führungskraft weiß, wann sie {delegieren} muss|İyi bir yönetici ne zaman yetki {devredeceğini} bilir|یک مدیر خوب می‌داند کی کار را {تفویض} کند",
      "We'll never meet the {deadline} at this rate|A este ritmo nunca cumpliremos el {plazo}|Di questo passo non rispetteremo mai la {scadenza}|À ce rythme, nous ne respecterons jamais l'{échéance}|So halten wir die {Frist} niemals ein|Bu gidişle {son} tarihe asla yetişemeyiz|با این روند هرگز به {مهلت} نمی‌رسیم",
      "Constructive {feedback} helps the whole team grow|La {retroalimentación} constructiva ayuda a crecer a todo el equipo|Un {feedback} costruttivo aiuta tutto il team a crescere|Un {retour} constructif aide toute l'équipe à progresser|Konstruktives {Feedback} hilft dem ganzen Team zu wachsen|Yapıcı {geri} bildirim tüm ekibin gelişmesine yardımcı olur|{بازخورد} سازنده به رشد کل تیم کمک می‌کند",
      "After hours of discussion we finally reached a {consensus}|Tras horas de debate por fin llegamos a un {consenso}|Dopo ore di discussione abbiamo finalmente trovato un {accordo}|Après des heures de discussion, nous sommes enfin parvenus à un {consensus}|Nach stundenlanger Diskussion haben wir endlich einen {Konsens} erzielt|Saatlerce tartıştıktan sonra nihayet bir {uzlaşıya} vardık|پس از ساعت‌ها بحث سرانجام به {اجماع} رسیدیم"
    ],
    dialogs: [
      D("Your team seems exhausted. What's going on?|Tu equipo parece agotado. ¿Qué está pasando?|Il tuo team sembra esausto. Cosa sta succedendo?|Ton équipe a l'air épuisée. Que se passe-t-il ?|Dein Team wirkt erschöpft. Was ist los?|Ekibin bitkin görünüyor. Neler oluyor?|تیمت خسته به نظر می‌رسد. چه خبر است؟",
        "The workload has doubled, so I need to prioritise and push back on new requests.|La carga de trabajo se ha duplicado, así que debo priorizar y rechazar nuevas peticiones.|Il carico di lavoro è raddoppiato, quindi devo stabilire delle priorità e respingere nuove richieste.|La charge de travail a doublé, je dois donc prioriser et refuser de nouvelles demandes.|Die Arbeitsbelastung hat sich verdoppelt, also muss ich priorisieren und neue Anfragen ablehnen.|İş yükü iki katına çıktı, bu yüzden önceliklendirip yeni talepleri geri çevirmeliyim.|حجم کار دو برابر شده، پس باید اولویت‌بندی کنم و درخواست‌های جدید را رد کنم."),
      D("What makes someone a good leader, in your view?|En tu opinión, ¿qué hace a alguien un buen líder?|Secondo te, cosa rende qualcuno un buon leader?|Selon toi, qu'est-ce qui fait un bon leader ?|Was macht deiner Meinung nach eine gute Führungskraft aus?|Sence birini iyi bir lider yapan nedir?|به نظر تو چه چیزی کسی را رهبر خوبی می‌کند؟",
        "Taking responsibility for failures while giving the team credit for successes.|Asumir la responsabilidad de los fracasos y atribuir los éxitos al equipo.|Assumersi la responsabilità dei fallimenti e dare al team il merito dei successi.|Assumer les échecs tout en attribuant les réussites à l'équipe.|Verantwortung für Misserfolge zu übernehmen und Erfolge dem Team zuzuschreiben.|Başarısızlıkların sorumluluğunu üstlenip başarıları ekibe mal etmek.|مسئولیت شکست‌ها را بپذیرد و موفقیت‌ها را به تیم نسبت دهد.")
    ]
  }),
  U({
    id: "language", level: "C1", color: "#B9603B", icon: "🗣️",
    title: "Language and communication|Lengua y comunicación|Lingua e comunicazione|Langue et communication|Sprache und Kommunikation|Dil ve iletişim|زبان و ارتباط",
    desc: "Accents, idioms and misunderstandings|Acentos, modismos y malentendidos|Accenti, modi di dire e malintesi|Les accents, les expressions et les malentendus|Akzente, Redewendungen und Missverständnisse|Aksanlar, deyimler ve yanlış anlamalar|لهجه‌ها، اصطلاحات و سوءتفاهم‌ها",
    words: [
      W("idiom", "", "idiom|el modismo|il modo di dire|l'expression idiomatique|die Redewendung|deyim|اصطلاح"),
      W("accent", "", "accent|el acento|l'accento|l'accent|der Akzent|aksan|لهجه"),
      W("fluent", "", "fluent|fluido|fluente|courant|fließend|akıcı|روان"),
      W("dialect", "", "dialect|el dialecto|il dialetto|le dialecte|der Dialekt|lehçe|گویش"),
      W("mothertongue", "", "mother tongue|la lengua materna|la lingua madre|la langue maternelle|die Muttersprache|ana dil|زبان مادری"),
      W("misunderstand", "", "to misunderstand|malinterpretar|fraintendere|mal comprendre|missverstehen|yanlış anlamak|اشتباه فهمیدن"),
      W("slang", "", "slang|la jerga|il gergo|l'argot|der Slang|argo|زبان عامیانه"),
      W("bilingual", "", "bilingual|bilingüe|bilingue|bilingue|zweisprachig|iki dilli|دوزبانه")
    ],
    sentences: [
      "Children raised {bilingual} often switch languages mid-sentence|Los niños criados en un entorno {bilingüe} suelen cambiar de idioma a mitad de frase|I bambini cresciuti {bilingui} spesso cambiano lingua a metà frase|Les enfants élevés {bilingues} changent souvent de langue en pleine phrase|{Zweisprachig} aufgewachsene Kinder wechseln oft mitten im Satz die Sprache|{İki} dilli büyüyen çocuklar sık sık cümle ortasında dil değiştirir|کودکانی که {دوزبانه} بزرگ می‌شوند اغلب وسط جمله زبان عوض می‌کنند",
      "Although she is {fluent}, she still has a slight accent|Aunque habla con {fluidez}, todavía tiene un ligero acento|Anche se parla in modo {fluente}, ha ancora un leggero accento|Bien qu'elle parle {couramment}, elle a encore un léger accent|Obwohl sie {fließend} spricht, hat sie noch einen leichten Akzent|{Akıcı} konuşsa da hâlâ hafif bir aksanı var|با اینکه {روان} صحبت می‌کند، هنوز کمی لهجه دارد",
      "{Idioms} are almost impossible to translate word for word|Los {modismos} son casi imposibles de traducir palabra por palabra|I {modi} di dire sono quasi impossibili da tradurre parola per parola|Les {expressions} idiomatiques sont presque impossibles à traduire mot à mot|{Redewendungen} lassen sich kaum wörtlich übersetzen|{Deyimleri} kelimesi kelimesine çevirmek neredeyse imkânsız|ترجمه تحت‌اللفظی {اصطلاحات} تقریباً غیرممکن است",
      "I think you {misunderstood} what I meant|Creo que {malinterpretaste} lo que quise decir|Credo che tu abbia {frainteso} quello che intendevo|Je crois que tu as {mal} compris ce que je voulais dire|Ich glaube, du hast {missverstanden}, was ich meinte|Sanırım ne demek istediğimi yanlış {anladın}|فکر کنم منظورم را {اشتباه} فهمیدی"
    ],
    dialogs: [
      D("Why is it so hard to understand native speakers?|¿Por qué cuesta tanto entender a los nativos?|Perché è così difficile capire i madrelingua?|Pourquoi est-ce si difficile de comprendre les natifs ?|Warum ist es so schwer, Muttersprachler zu verstehen?|Anadili konuşanları anlamak neden bu kadar zor?|چرا فهمیدن گویشوران بومی این‌قدر سخت است؟",
        "They speak fast, swallow syllables and use slang you won't find in textbooks.|Hablan rápido, se comen sílabas y usan una jerga que no aparece en los libros.|Parlano veloce, si mangiano le sillabe e usano un gergo che non trovi sui libri.|Ils parlent vite, avalent des syllabes et utilisent un argot absent des manuels.|Sie sprechen schnell, verschlucken Silben und benutzen Slang, der in keinem Lehrbuch steht.|Hızlı konuşuyorlar, heceleri yutuyorlar ve ders kitaplarında olmayan argo kullanıyorlar.|تند حرف می‌زنند، هجاها را می‌خورند و از زبان عامیانه‌ای استفاده می‌کنند که در کتاب‌ها نیست."),
      D("Will translation apps make learning languages pointless?|¿Harán las aplicaciones de traducción que aprender idiomas sea inútil?|Le app di traduzione renderanno inutile imparare le lingue?|Les applis de traduction rendront-elles inutile l'apprentissage des langues ?|Werden Übersetzungs-Apps das Sprachenlernen überflüssig machen?|Çeviri uygulamaları dil öğrenmeyi anlamsız hale getirecek mi?|آیا اپلیکیشن‌های ترجمه یادگیری زبان را بی‌فایده می‌کنند؟",
        "Hardly; a language is also a way into a culture, not just a code.|Difícilmente; un idioma es también una puerta a una cultura, no solo un código.|Difficilmente; una lingua è anche una porta su una cultura, non solo un codice.|Peu probable ; une langue ouvre aussi sur une culture, ce n'est pas qu'un code.|Kaum; eine Sprache ist auch ein Zugang zu einer Kultur, nicht nur ein Code.|Pek sanmam; bir dil sadece bir kod değil, aynı zamanda bir kültüre açılan kapıdır.|بعید است؛ زبان فقط یک رمز نیست، دریچه‌ای به یک فرهنگ هم هست.")
    ]
  }),
  U({
    id: "history", level: "C1", color: "#94472E", icon: "⏳",
    title: "History and memory|Historia y memoria|Storia e memoria|Histoire et mémoire|Geschichte und Erinnerung|Tarih ve bellek|تاریخ و حافظه",
    desc: "Empires, revolutions and heritage|Imperios, revoluciones y patrimonio|Imperi, rivoluzioni e patrimonio|Les empires, les révolutions et le patrimoine|Reiche, Revolutionen und Kulturerbe|İmparatorluklar, devrimler ve miras|امپراتوری‌ها، انقلاب‌ها و میراث",
    words: [
      W("century", "", "century|el siglo|il secolo|le siècle|das Jahrhundert|yüzyıl|قرن"),
      W("empire", "👑", "empire|el imperio|l'impero|l'empire|das Reich|imparatorluk|امپراتوری"),
      W("revolution", "", "revolution|la revolución|la rivoluzione|la révolution|die Revolution|devrim|انقلاب"),
      W("heritage", "🏺", "heritage|el patrimonio|il patrimonio|le patrimoine|das Erbe|miras|میراث"),
      W("commemorate", "", "to commemorate|conmemorar|commemorare|commémorer|gedenken|anmak|گرامی داشتن"),
      W("decline", "📉", "decline|el declive|il declino|le déclin|der Niedergang|çöküş|افول"),
      W("ancestor", "", "ancestor|el antepasado|l'antenato|l'ancêtre|der Vorfahre|ata|نیا"),
      W("treaty", "📃", "treaty|el tratado|il trattato|le traité|der Vertrag|antlaşma|پیمان")
    ],
    sentences: [
      "The city's architecture reflects five {centuries} of history|La arquitectura de la ciudad refleja cinco {siglos} de historia|L'architettura della città riflette cinque {secoli} di storia|L'architecture de la ville reflète cinq {siècles} d'histoire|Die Architektur der Stadt spiegelt fünf {Jahrhunderte} Geschichte wider|Şehrin mimarisi beş {yüzyıllık} tarihi yansıtıyor|معماری شهر پنج {قرن} تاریخ را بازتاب می‌دهد",
      "The {treaty} ended decades of conflict between the two nations|El {tratado} puso fin a décadas de conflicto entre ambas naciones|Il {trattato} pose fine a decenni di conflitto tra le due nazioni|Le {traité} a mis fin à des décennies de conflit entre les deux nations|Der {Vertrag} beendete jahrzehntelange Konflikte zwischen beiden Nationen|{Antlaşma} iki ulus arasındaki onlarca yıllık çatışmayı sona erdirdi|{پیمان} به دهه‌ها درگیری میان دو ملت پایان داد",
      "Historians still debate the causes of the empire's {decline}|Los historiadores aún debaten las causas del {declive} del imperio|Gli storici discutono ancora le cause del {declino} dell'impero|Les historiens débattent encore des causes du {déclin} de l'empire|Historiker streiten noch über die Ursachen für den {Niedergang} des Reiches|Tarihçiler imparatorluğun {çöküşünün} nedenlerini hâlâ tartışıyor|مورخان هنوز درباره علل {افول} امپراتوری بحث می‌کنند",
      "Protecting cultural {heritage} is a shared responsibility|Proteger el {patrimonio} cultural es una responsabilidad compartida|Proteggere il {patrimonio} culturale è una responsabilità condivisa|Protéger le {patrimoine} culturel est une responsabilité partagée|Der Schutz des kulturellen {Erbes} ist eine gemeinsame Verantwortung|Kültürel {mirası} korumak ortak bir sorumluluktur|حفاظت از {میراث} فرهنگی مسئولیتی مشترک است"
    ],
    dialogs: [
      D("Why should we study events that happened centuries ago?|¿Por qué deberíamos estudiar hechos que ocurrieron hace siglos?|Perché dovremmo studiare eventi accaduti secoli fa?|Pourquoi étudier des événements qui ont eu lieu il y a des siècles ?|Warum sollten wir Ereignisse studieren, die Jahrhunderte zurückliegen?|Yüzyıllar önce olmuş olayları neden incelemeliyiz?|چرا باید رویدادهایی را بررسی کنیم که قرن‌ها پیش رخ داده‌اند؟",
        "Because without understanding the past, we're likely to repeat its mistakes.|Porque si no entendemos el pasado, es probable que repitamos sus errores.|Perché senza capire il passato rischiamo di ripeterne gli errori.|Parce que sans comprendre le passé, nous risquons d'en répéter les erreurs.|Weil wir ohne Verständnis der Vergangenheit wahrscheinlich ihre Fehler wiederholen.|Çünkü geçmişi anlamazsak hatalarını tekrarlamamız muhtemel.|چون بدون فهم گذشته احتمالاً اشتباهاتش را تکرار می‌کنیم."),
      D("Should statues of controversial figures be removed?|¿Deberían retirarse las estatuas de personajes polémicos?|Le statue di personaggi controversi andrebbero rimosse?|Faut-il retirer les statues de personnages controversés ?|Sollten Statuen umstrittener Persönlichkeiten entfernt werden?|Tartışmalı kişilerin heykelleri kaldırılmalı mı?|آیا مجسمه‌های چهره‌های جنجالی باید برداشته شوند؟",
        "Perhaps moved to museums, where they can be explained in context.|Quizá trasladarse a museos, donde puedan explicarse en su contexto.|Forse spostate nei musei, dove possono essere spiegate nel loro contesto.|Peut-être déplacées dans des musées, où on peut les expliquer dans leur contexte.|Vielleicht ins Museum gebracht, wo man sie im Kontext erklären kann.|Belki bağlamlarıyla açıklanabilecekleri müzelere taşınmalı.|شاید به موزه‌ها منتقل شوند، جایی که بتوان آن‌ها را در بافت خودشان توضیح داد.")
    ]
  }),
  U({
    id: "bioethics", level: "C1", color: "#A9453A", icon: "🧬",
    title: "Medical ethics|Ética médica|Etica medica|L'éthique médicale|Medizinethik|Tıp etiği|اخلاق پزشکی",
    desc: "Consent, genes and difficult choices|Consentimiento, genes y decisiones difíciles|Consenso, geni e scelte difficili|Le consentement, les gènes et les choix difficiles|Einwilligung, Gene und schwierige Entscheidungen|Rıza, genler ve zor seçimler|رضایت، ژن‌ها و انتخاب‌های دشوار",
    words: [
      W("consent", "✍️", "consent|el consentimiento|il consenso|le consentement|die Einwilligung|rıza|رضایت"),
      W("gene", "🧬", "gene|el gen|il gene|le gène|das Gen|gen|ژن"),
      W("clone", "🐑", "to clone|clonar|clonare|cloner|klonen|klonlamak|شبیه‌سازی کردن"),
      W("dilemma", "", "dilemma|el dilema|il dilemma|le dilemme|das Dilemma|ikilem|دوراهی اخلاقی"),
      W("donor", "", "donor|el donante|il donatore|le donneur|der Spender|bağışçı|اهداکننده"),
      W("euthanasia", "", "euthanasia|la eutanasia|l'eutanasia|l'euthanasie|die Sterbehilfe|ötanazi|اتانازی"),
      W("experiment", "🧪", "experiment|el experimento|l'esperimento|l'expérience|das Experiment|deney|آزمایش"),
      W("lifeexpectancy", "", "life expectancy|la esperanza de vida|l'aspettativa di vita|l'espérance de vie|die Lebenserwartung|yaşam beklentisi|امید به زندگی")
    ],
    sentences: [
      "No treatment should be given without the patient's {consent}|No debe darse ningún tratamiento sin el {consentimiento} del paciente|Nessuna cura va somministrata senza il {consenso} del paziente|Aucun traitement ne doit être administré sans le {consentement} du patient|Ohne die {Einwilligung} des Patienten darf keine Behandlung erfolgen|Hastanın {rızası} olmadan hiçbir tedavi uygulanmamalı|هیچ درمانی نباید بدون {رضایت} بیمار انجام شود",
      "Editing human {genes} raises serious ethical questions|Editar {genes} humanos plantea graves cuestiones éticas|Modificare i {geni} umani solleva gravi questioni etiche|Modifier les {gènes} humains soulève de graves questions éthiques|Das Verändern menschlicher {Gene} wirft ernste ethische Fragen auf|İnsan {genlerini} düzenlemek ciddi etik sorular doğuruyor|ویرایش {ژن‌های} انسانی پرسش‌های اخلاقی جدی به وجود می‌آورد",
      "Doctors face a {dilemma} when resources are limited|Los médicos se enfrentan a un {dilema} cuando los recursos son limitados|I medici si trovano davanti a un {dilemma} quando le risorse sono limitate|Les médecins sont face à un {dilemme} quand les ressources sont limitées|Ärzte stehen vor einem {Dilemma}, wenn die Mittel begrenzt sind|Kaynaklar sınırlı olduğunda doktorlar bir {ikilemle} karşı karşıya kalır|وقتی منابع محدود است، پزشکان با یک {دوراهی} اخلاقی روبه‌رو می‌شوند",
      "Life {expectancy} has risen sharply over the last century|La {esperanza} de vida ha aumentado mucho en el último siglo|L'{aspettativa} di vita è aumentata molto nell'ultimo secolo|L'{espérance} de vie a fortement augmenté au cours du dernier siècle|Die {Lebenserwartung} ist im letzten Jahrhundert stark gestiegen|Yaşam {beklentisi} son yüzyılda keskin bir şekilde arttı|{امید} به زندگی در قرن گذشته به‌شدت افزایش یافته است"
    ],
    dialogs: [
      D("Would you register as an organ donor?|¿Te harías donante de órganos?|Ti registreresti come donatore di organi?|T'inscrirais-tu comme donneur d'organes ?|Würdest du dich als Organspender registrieren?|Organ bağışçısı olarak kaydolur muydun?|آیا به‌عنوان اهداکننده عضو ثبت‌نام می‌کنی؟",
        "I already have; it seems the least I can do to save someone's life.|Ya lo soy; me parece lo mínimo que puedo hacer para salvar una vida.|L'ho già fatto; mi sembra il minimo per salvare una vita.|C'est déjà fait ; c'est bien le moins que je puisse faire pour sauver une vie.|Habe ich schon; das scheint mir das Mindeste, um ein Leben zu retten.|Zaten kaydoldum; birinin hayatını kurtarmak için yapabileceğim en az şey bu.|قبلاً کرده‌ام؛ به نظرم کمترین کاری است که برای نجات جان کسی می‌توانم بکنم."),
      D("Is it ethical to test new drugs on animals?|¿Es ético probar nuevos fármacos en animales?|È etico testare nuovi farmaci sugli animali?|Est-il éthique de tester de nouveaux médicaments sur les animaux ?|Ist es ethisch vertretbar, neue Medikamente an Tieren zu testen?|Yeni ilaçları hayvanlar üzerinde denemek etik mi?|آیا آزمایش داروهای جدید روی حیوانات اخلاقی است؟",
        "Only as a last resort, and only when no alternative method exists.|Solo como último recurso y cuando no exista ningún método alternativo.|Solo come ultima risorsa e solo quando non esistono metodi alternativi.|Seulement en dernier recours, et uniquement s'il n'existe aucune méthode alternative.|Nur als letztes Mittel und nur, wenn es keine Alternative gibt.|Sadece son çare olarak ve hiçbir alternatif yöntem yoksa.|فقط به‌عنوان آخرین راه، و فقط وقتی هیچ روش جایگزینی وجود ندارد.")
    ]
  }),
  U({
    id: "misinformation", level: "C1", color: "#B04F36", icon: "📡",
    title: "Truth and misinformation|Verdad y desinformación|Verità e disinformazione|Vérité et désinformation|Wahrheit und Desinformation|Gerçek ve dezenformasyon|حقیقت و اطلاعات نادرست",
    desc: "Algorithms, bias and checking facts|Algoritmos, sesgos y verificar datos|Algoritmi, pregiudizi e verifica dei fatti|Les algorithmes, les biais et la vérification des faits|Algorithmen, Voreingenommenheit und Faktencheck|Algoritmalar, önyargılar ve doğrulama|الگوریتم‌ها، سوگیری و راستی‌آزمایی",
    words: [
      W("misinformation", "", "misinformation|la desinformación|la disinformazione|la désinformation|die Desinformation|dezenformasyon|اطلاعات نادرست"),
      W("verify", "✅", "to verify|verificar|verificare|vérifier|überprüfen|doğrulamak|راستی‌آزمایی کردن"),
      W("conspiracy", "", "conspiracy|la conspiración|il complotto|le complot|die Verschwörung|komplo|توطئه"),
      W("propaganda", "", "propaganda|la propaganda|la propaganda|la propagande|die Propaganda|propaganda|پروپاگاندا"),
      W("bias", "", "bias|el sesgo|il pregiudizio|le biais|die Voreingenommenheit|önyargı|سوگیری"),
      W("viral", "🔥", "viral|viral|virale|viral|viral|viral|وایرال"),
      W("credible", "", "credible|creíble|credibile|crédible|glaubwürdig|inandırıcı|معتبر"),
      W("algorithm", "🤖", "algorithm|el algoritmo|l'algoritmo|l'algorithme|der Algorithmus|algoritma|الگوریتم")
    ],
    sentences: [
      "The video went {viral} before anyone checked it|El vídeo se hizo {viral} antes de que nadie lo comprobara|Il video è diventato {virale} prima che qualcuno lo verificasse|La vidéo est devenue {virale} avant que quiconque ne la vérifie|Das Video ging {viral}, bevor es jemand überprüft hatte|Video kimse kontrol etmeden {viral} oldu|ویدیو پیش از آنکه کسی بررسی‌اش کند {وایرال} شد",
      "The {algorithm} shows us what we already agree with|El {algoritmo} nos muestra lo que ya pensamos|L'{algoritmo} ci mostra ciò con cui siamo già d'accordo|L'{algorithme} nous montre ce avec quoi nous sommes déjà d'accord|Der {Algorithmus} zeigt uns, was wir ohnehin denken|{Algoritma} bize zaten katıldığımız şeyleri gösteriyor|{الگوریتم} چیزهایی را نشان‌مان می‌دهد که از قبل با آن موافقیم",
      "Everyone has some {bias}, even journalists|Todo el mundo tiene algún {sesgo}, incluso los periodistas|Tutti hanno qualche {pregiudizio}, anche i giornalisti|Tout le monde a des {biais}, même les journalistes|Jeder hat eine gewisse {Voreingenommenheit}, selbst Journalisten|Herkesin bir {önyargısı} vardır, gazetecilerin bile|همه کمی {سوگیری} دارند، حتی روزنامه‌نگاران",
      "It took hours to {verify} where the photo came from|Llevó horas {verificar} de dónde venía la foto|Ci sono volute ore per {verificare} da dove venisse la foto|Il a fallu des heures pour {vérifier} d'où venait la photo|Es dauerte Stunden, zu {überprüfen}, woher das Foto stammte|Fotoğrafın nereden geldiğini {doğrulamak} saatler sürdü|{راستی‌آزمایی} منشأ عکس ساعت‌ها طول کشید"
    ],
    dialogs: [
      D("My uncle keeps sharing conspiracy theories. What should I do?|Mi tío no para de compartir teorías conspirativas. ¿Qué hago?|Mio zio continua a condividere teorie del complotto. Cosa dovrei fare?|Mon oncle n'arrête pas de partager des théories du complot. Que faire ?|Mein Onkel teilt ständig Verschwörungstheorien. Was soll ich tun?|Amcam sürekli komplo teorileri paylaşıyor. Ne yapmalıyım?|عمویم مدام نظریه‌های توطئه را به اشتراک می‌گذارد. چه کار کنم؟",
        "Ask him calmly where the information comes from, rather than mocking him.|Pregúntale con calma de dónde sale la información, en vez de burlarte de él.|Chiedigli con calma da dove vengono le informazioni, invece di prenderlo in giro.|Demande-lui calmement d'où viennent ces informations, plutôt que de te moquer de lui.|Frag ihn ruhig, woher die Informationen stammen, statt dich über ihn lustig zu machen.|Onunla alay etmek yerine bilginin nereden geldiğini sakince sor.|به‌جای مسخره کردنش، با آرامش بپرس اطلاعات از کجا آمده است."),
      D("Should social networks be held responsible for fake news?|¿Deberían las redes sociales ser responsables de las noticias falsas?|I social network dovrebbero essere responsabili delle notizie false?|Les réseaux sociaux devraient-ils être tenus responsables des fausses informations ?|Sollten soziale Netzwerke für Falschmeldungen haften?|Sosyal ağlar sahte haberlerden sorumlu tutulmalı mı?|آیا شبکه‌های اجتماعی باید مسئول اخبار جعلی باشند؟",
        "Partly, but without turning them into censors of free speech.|En parte, pero sin convertirlas en censoras de la libertad de expresión.|In parte, ma senza trasformarli in censori della libertà di parola.|En partie, mais sans en faire des censeurs de la liberté d'expression.|Teilweise, aber ohne sie zu Zensoren der Meinungsfreiheit zu machen.|Kısmen, ama onları ifade özgürlüğünün sansürcülerine dönüştürmeden.|تا حدی، اما بدون اینکه آن‌ها را به سانسورچیان آزادی بیان تبدیل کنیم.")
    ]
  })
];
