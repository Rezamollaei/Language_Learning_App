# Patente B track — plan for approval

Status: **proposal, no code written yet.** Exam research and sources: [EXAM_RULES.md](EXAM_RULES.md).

## 1. What the book contains

"Patente di guida italiana (B) — flashcards con traduzione persiano", 418 pages (made August 2024).

- **25 chapters + 1 appendix**. The 25 chapters are the 25 official exam topics (argomenti), in the official order, except that chapters 9 and 10 are swapped (the book has *Pannelli integrativi* before *Segnali complementari*). The app tags each season with its official topic number, so this doesn't matter for the exam.
- **567 numbered sections**, about **56,000 Italian words**. Every paragraph is in Italian followed by its Persian translation, and almost every section ends with a "New Words" list (Italian → Persian), **679 lists in total**.
- **352 pictures**, mostly road signs (chapters 2–10), the 43 precedence-at-crossroads drawings (chapter 14), dashboard symbols (chapter 18), plus some diagrams.
- **Appendix: Italian–Persian word table** (pages 413–418), which becomes the glossary together with the New Words lists.
- **No true/false questions.** The book teaches the theory but has no exam statements. The lesson quizzes and the exam simulator need a separate source of statements (see decision B below).

How I read it: the Italian text and the structure of all 567 sections were extracted and measured, and I sampled the content of several chapters. The Persian text is stored in the PDF with each word's letters reversed (a font quirk). A script can turn it back into normal Persian; I checked this on samples. A line-by-line read of every section happens during import, season by season, with a check that nothing is left out (every section, sentence, New Word and picture must map to something in the app).

## 2. Things in the book that are outdated or wrong

The book was written before **Law 177/2024** (new Codice della Strada rules, in force since 14 December 2024). Lessons on these topics get a visible "updated rule" note instead of copying the old text silently. They need checking against the official text before release:

| Book section | Issue |
|---|---|
| §20.9 Neopatentati | Lists only speed limits and double points. Says nothing about the power limits for new drivers (art. 117), which the reform changed (longer period, new limits). |
| §20.5–20.8, 20.10 Sospensione, revoca, patente a punti | The reform changed suspensions (for example for phone use) and point deductions. |
| Chapter 22 (alcohol, drugs) | Art. 186/187 changed: alcolock, stricter rules after drink-driving convictions, drug-driving rule changed. |
| §1.25–1.29 vehicle classes, §17.13 | E-scooters (monopattini) now need a plate, insurance and a helmet. The book mentions them once. |
| §20.11–20.19 licence categories | Check against the current rules (B with code 96, BE, AM age). |
| Chapter 15 / §17.13 overtaking cyclists | Check whether a minimum side distance applies now. |
| §3.12 | Heading has no title (a missing sign name in the book). |
| Small typos in headings | e.g. "DISCESA PERICOLOOSA", "IREZIONI", "VOLTA A SINISTRA" (fixed in the app, original kept in the import log). |

## 3. Seasons and lessons

- **25 seasons**, one per chapter, in the book's order.
- **139 lessons** of about 5–15 minutes, each a group of consecutive book sections of about 300–500 Italian words. Short sections are merged; the long towing section §17.8 is split into 3.
- Each lesson has:
  1. Theory text in **Italian and Persian as separate fields**, shown as Italian, Persian or both.
  2. The signs and pictures of those sections.
  3. Key points (the rules and numbers of the lesson, as a short list).
  4. A flashcard set (the section's New Words and its signs).
  5. A short **true/false quiz** with an explanation in Persian and Italian after each answer.
- At the end of each season, a **timed season test** on that season's topics only. Defaults (one setting per season): 20 statements, 15 minutes, at most 2 errors. A season unlocks when the previous season's test is passed.

The full list of lessons, generated from the book's own sections:

### Season 1 — Definizioni generali e doveri nell'uso della strada  (10 lessons)

1. §1.1–1.5 — Strada … Corsia di decelerazione · ~10 min
2. §1.6–1.12 — Banchina … Intersezione (incrocio) a livelli sfalsa · ~10 min
3. §1.13–1.17 — Zona a traffico limitato … Strada extraurbana principale · ~9 min
4. §1.18–1.22 — Autostrada … Strada con 6 corsie - 6 · ~10 min
5. §1.23–1.28 — Esempio di uso di corsie e carreggiate … Tricicli a motore · ~9 min
6. §1.29–1.33 — Quadricicli a motore … Caravan (roulottes) · ~10 min
7. §1.34–1.38 — Rimorchi e semirimorchi … Pannello per veicoli adibiti al trasport · ~11 min
8. §1.39–1.42 — Pannello per rimorchi adibiti al trasporto merci con ma … Doveri del conducente nell'uso della str · ~10 min
9. §1.43–1.45 — Procedendo in fila o in condizioni di traffico intenso … Comportamento del conducente verso gli a · ~10 min
10. §1.46–1.47 — Comportamento del conducente verso gli utenti più debol … Doveri del conducente di un veicolo a du · ~15 min

### Season 2 — Segnali di pericolo  (10 lessons)

1. §2.1–2.3 — Strada deformata … Cunetta · ~9 min
2. §2.4–2.5 — Curva pericolosa a destra … Curva pericolosa a sinistra · ~11 min
3. §2.6–2.7 — Doppia curva, la prima a destra … Doppia curva, la prima a sinistra · ~12 min
4. §2.8–2.10 — Passaggio a livello con barriere o semibarriere … Croce di s.andrea · ~11 min
5. §2.11–2.14 — Doppia croce s.andrea … Attraversamento pedonale · ~11 min
6. §2.15–2.19 — Attraversamento ciclabile … Strettoia asimmetrica a sinistra · ~12 min
7. §2.20–2.24 — Strettoia asimmetrica a destra … Materiale instabile sulla strada · ~12 min
8. §2.25–2.30 — Attenzione ai bambini … Banchina portuale · ~11 min
9. §2.31–2.36 — Caduta massi da destra … Forte vento laterale · ~11 min
10. §2.37–2.38 — Pericolo di incendio … Altri pericoli · ~5 min

### Season 3 — Segnali stradali di divieto  (7 lessons)

1. §3.1–3.6 — Divieto di transito … Divieto di sorpasso per gli autocarri ch · ~11 min
2. §3.7–3.15 — Fine del divieto di sorpasso per gli autocarri che supe … Divieto di transito ai veicoli a trazion · ~10 min
3. §3.16–3.21 — Divieto di transito ai velocipedi … Divieto di transito agli autocarri che s · ~10 min
4. §3.22–3.26 — Divieto di transito ai veicoli a motore trainanti un ri … Divieto di transito ai veicoli che trasp · ~10 min
5. §3.27–3.31 — Divieto di transito ai veicoli con larghezza superiore  … Divieto di transito ai veicoli con massa · ~10 min
6. §3.32–3.35 — Via libera … Divieto di sosta temporaneo · ~10 min
7. §3.36–3.40 — Regolazione flessibile della sosta in centro abitato … Preavviso di parcheggio · ~8 min

### Season 4 — Segnali stradali di obbligo  (5 lessons)

1. §4.1–4.6 — Direzione obbligatoria diritto … Preavviso di deviazione obbligatoria per · ~11 min
2. §4.7–4.13 — Direzione consentite destra e sinistra … Rotatoria · ~10 min
3. §4.14–4.20 — Limite minimo di velocità di 30 km/h - 30 … Fine pista ciclabile · ~10 min
4. §4.21–4.26 — Pista ciclabile accanto al marciapiede … Fine del percorso riservato ai quadruped · ~10 min
5. §4.27–4.29 — Alt-dogana … Alt-stazione · ~5 min

### Season 5 — Segnali stradali di precedenza  (4 lessons)

1. §5.1–5.3 — Dare precedenza … Fermarsi e dare precedenza (stop) - ) ( · ~10 min
2. §5.4–5.9 — Preavviso di stop … Confluenza a destra · ~12 min
3. §5.10–5.13 — Confluenza a sinistra … Dare precedenza nei sensi unici alternat · ~13 min
4. §5.14–5.15 — Diritto di precedenza nei sensi unici alternati … Il comportamento agli incroci · ~8 min

### Season 6 — Segnaletica orizzontale e segni sugli ostacoli  (6 lessons)

1. §6.1–6.4 — La striscia lungo il centro della carreggiata … La doppia striscia continua · ~12 min
2. §6.5–6.9 — Striscia continua centrale affiancata a sinistra una st … Le strisce laterali continue · ~10 min
3. §6.10–6.14 — Le strisce laterali discontinue … Striscia trasversale continua · ~10 min
4. §6.15–6.18 — Scritta stop sulla pavimentazione … Corsie di preselezione con frecce direzi · ~10 min
5. §6.19–6.24 — Zebrature sulla pavimentazione stradale … Segnaletica nei pressi della fermata del · ~11 min
6. §6.25–6.30 — Frecce di rientro … Dosso artificiale rallentatore di veloci · ~7 min

### Season 7 — Segnalazioni semaforiche e degli agenti del traffico  (4 lessons)

1. §7.1–7.2 — Semaforo per veicoli … Semafori veicolari di corsia · ~11 min
2. §7.3–7.7 — Semaforo pedonale … Semaforo di onda verde · ~11 min
3. §7.8–7.12 — Luce gialla lampeggiante … Vigile in posizione di avanti · ~11 min
4. §7.13–7.16 — Vigile in posizione di attenzione … Documenti da mostrare a richiesta degli  · ~5 min

### Season 8 — Segnali di indicazione  (9 lessons)

1. §8.1–8.8 — Segnali di indicazione … Preavviso incrocio urbano con rotatoria · ~10 min
2. §8.9–8.13 — Preavviso incrocio urbana, con divieto di transito per  … Segnale di preselezione urbano · ~10 min
3. §8.14–8.19 — Segnale di preselezione extraurbano … Segnale di conferma autostradale · ~11 min
4. §8.20–8.26 — Segnale di identificazione strada comunale … Area pedonale · ~11 min
5. §8.27–8.32 — Zona a traffico limitato … Limiti di velocità generali · ~10 min
6. §8.33–8.42 — Pronto soccorso … Fermata autobus · ~10 min
7. §8.43–8.50 — Parcheggio di scambio con linee autobus … Ponte · ~11 min
8. §8.51–8.56 — Svolta a sinistra indiretta … Variazione corsie disponibili (aumento) · ~10 min
9. §8.57–8.65 — Variazione corsie disponibili (diminuzione) … Polizia stradale · ~12 min

### Season 9 — Pannelli integrativi dei segnali  (3 lessons)

1. §9.1–9.12 — Pannelli integrativi … Corsia · ~10 min
2. §9.13–9.19 — Segni orizzontali in rifacimento … Coda · ~10 min
3. §9.20–9.26 — Strada sdrucciolevole per ghiaccio … Andamento della strada principale · ~13 min

### Season 10 — Segnali complementari, segnali temporanei e di cantiere  (3 lessons)

1. §10.1–10.7 — Segnali complementari … Delineatore di curva, strettoia o tornan · ~11 min
2. §10.8–10.14 — Delineatore modulare di curva … Barriere normali · ~11 min
3. §10.15–10.23 — Cono … Pannello applicato su veicoli per lavori · ~13 min

### Season 11 — Limiti di velocità, pericolo e intralcio alla circolazione  (3 lessons)

1. §11.1–11.4 — Comportamenti ai passaggi a livello … Passare molto vicino ad un’auto parchegg · ~12 min
2. §11.5 — Regolazione della velocità · ~13 min
3. §11.6–11.8 — Altro sulla velocità … Segnali di velocità da applicare ai veic · ~10 min

### Season 12 — Distanza di sicurezza  (2 lessons)

1. §12.1–12.3 — Tempo di reazione … Spazio totale di arresto · ~10 min
2. §12.4–12.5 — Distanza di sicurezza … Distrazione del conducente · ~13 min

### Season 13 — Norme sulla circolazione dei veicoli  (11 lessons)

1. §13.1 — Su una strada · ~6 min
2. §13.2–13.4 — Uso corretto della strada e comportamenti necessari per … Strada a tre corsie · ~11 min
3. §13.5–13.11 — Strada a quattro corsie … Marcia per file parallele · ~10 min
4. §13.12–13.15 — Cambio di corsia … Svolta a destra · ~10 min
5. §13.16–13.18 — Volta a sinistra … Svolta a sinistra in un incrocio con seg · ~10 min
6. §13.19–13.21 — Immissione nel flusso della circolazione … Fermata sul margine destro della carregg · ~10 min
7. §13.22 — In vicinanza o in corrispondenza degli incroci · ~11 min
8. §13.23–13.27 — Incrocio regolato con circolazione rotatoria … In caso di traffico intenso · ~12 min
9. §13.28–13.31 — In caso di un corteo … Carico dei veicoli · ~10 min
10. §13.32 — Norme sulla precedenza · ~5 min
11. §13.33–13.34 — Specchio retrovisore … Il veicolo s muovendosi in retromarcia d · ~15 min

### Season 14 — Esempi di precedenza (ordine di precedenza agli incroci)  (8 lessons)

1. §14.1–14.4 — Norme di precedenza negli incroci … Ordine di precedenza r - a – c · ~10 min
2. §14.5–14.10 — Ordine di precedenza l - c – h … Ordine di precedenza d - c - a - h · ~10 min
3. §14.11–14.15 — Ordine di precedenza l - a e c - d … Ordine di precedenza s - n – c · ~10 min
4. §14.16–14.19 — Ordine di precedenza t - l ed a insieme – c … Ordine di precedenza h ed l insieme - b  · ~11 min
5. §14.20–14.26 — Ordine di precedenza s - a - e – r … Ordine di precedenza (n) - r - a - n ter · ~12 min
6. §14.27–14.33 — Ordine di precedenza r - a – t … Ordine di precedenza n - a – r · ~10 min
7. §14.34–14.39 — Ordine di precedenza t - p - m … Ordine di precedenza r - a – c · ~10 min
8. §14.40–14.44 — Ordine di precedenza h - d - b … Ordine di precedenza e - c - l · ~9 min

### Season 15 — Norme sul sorpasso  (3 lessons)

1. §15.1–15.4 — Il sorpasso … Lo spazio necessario alla manovra di sor · ~15 min
2. §15.5 — Quando si può sorpassare · ~12 min
3. §15.6–15.7 — Sorpasso in autostrada … Sorpasso in autostrada · ~5 min

### Season 16 — Fermata, sosta, arresto e partenza  (4 lessons)

1. §16.1–16.2 — Guida di un veicolo … Arresto · ~5 min
2. §16.3 — Fermata · ~10 min
3. §16.4 — Sosta · ~15 min
4. §16.5–16.11 — Apertura delle portiere … Alla partenza dal margine della carreggi · ~13 min

### Season 17 — Norme varie  (11 lessons)

1. §17.1 — Norme di transito su autostrade e strade extraurbane pr · ~12 min
2. §17.2–17.5 — Pannelli arancioni per trasporto merci pericolose … Trasporto di persone e animali · ~8 min
3. §17.6–17.7 — Trasporto di carichi … Segnalazione di carichi sporgenti · ~13 min
4. §17.8 (parte 1/3) — Traino di un rimorchio · ~12 min
5. §17.8 (parte 2/3) — Traino di un rimorchio · ~12 min
6. §17.8 (parte 3/3) — Traino di un rimorchio · ~12 min
7. §17.9–17.10 — Caravan (roulotte) … Il traino di un veicolo in avaria · ~9 min
8. §17.11 — Segnale mobile triangolare di pericolo, giubbotto e bre · ~9 min
9. §17.12 — Ingombro della carreggiata e caduta o spargimento di ma · ~5 min
10. §17.13 — Rischi derivanti dalla presenza di velocipedi, ciclomot · ~9 min
11. §17.14 — Rischi derivanti dalla ridotta visibilità · ~5 min

### Season 18 — Uso delle luci e dei dispositivi acustici, spie e simboli  (5 lessons)

1. §18.1–18.3 — Luci di posizione … Luci abbaglianti (proiettori di profondi · ~10 min
2. §18.4–18.7 — Uso degli indicatori di direzione … Luci di sosta · ~11 min
3. §18.8–18.14 — Catadiottri … Simbolo proiettori abbaglianti · ~10 min
4. §18.15–18.22 — Simbolo proiettori anabbaglianti … Simbolo della temperatura eccessiva dell · ~10 min
5. §18.23–18.31 — Simbolo della batteria … Simbolo cinture di sicurezza · ~12 min

### Season 19 — Dispositivi di equipaggiamento: cinture di sicurezza, sistemi di ritenuta, casco (4 lessons)

1. §19.1–19.2 — Airbag … Sistemi di ritenuta per bambini · ~8 min
2. §19.3 — Cinture di sicurezza · ~6 min
3. §19.4–19.5 — Il casco … Stivali ad uso motociclistico · ~11 min
4. §19.6–19.8 — Guanti da motociclisti … Oggiatesta · ~7 min

### Season 20 — Patenti di guida, sistema sanzionatorio, documenti di circolazione, obblighi verso gli agenti (8 lessons)

1. §20.1–20.3 — Norme varie … Ritiro della carta di circolazione · ~11 min
2. §20.4–20.5 — Validità e conferma della patente … Il ritiro della patente · ~8 min
3. §20.6–20.7 — La sospensione della patente … La revisione della patente · ~12 min
4. §20.8–20.9 — Revoca della patente … Neopatentati · ~6 min
5. §20.10–20.11 — Patente a punti … Patente di categoria am · ~12 min
6. §20.12–20.14 — Patente di categoria a1 … Patente di categoria a, detta anche a se · ~12 min
7. §20.15–20.17 — Patente di categoria b1 … Patente di categoria b con codice armoni · ~11 min
8. §20.18–20.19 — Patente di categoria be … Patente di categoria c · ~5 min

### Season 21 — Incidenti stradali e comportamenti in caso di incidente  (4 lessons)

1. §21.1–21.7 — Alla struttura della strada … Acquaplaning · ~11 min
2. §21.8–21.13 — Il conducente coinvolto in un incidente stradale … Pannello figura 334 · ~10 min
3. §21.14–21.15 — Pannello figura 335 … Indicazioni varie per la sicurezza · ~6 min
4. §21.16 — Indicazioni varie per la sicurezza riguardo i veicoli a · ~8 min

### Season 22 — Condizioni fisiche e psichiche, alcool, droga, primo soccorso (3 lessons)

1. §22.1–22.3 — Idoneità alla guida … Ferita sanguinante · ~11 min
2. §22.4–22.6 — Corpo estraneo in un occhio … Stato di incoscienza · ~10 min
3. §22.7–22.10 — Trauma alla gabbia toracica … Occhiali da vista o lenti a contatto · ~10 min

### Season 23 — Responsabilità civile, penale e amministrativa, assicurazione RCA (3 lessons)

1. §23.1–23.3 — Responsabilità civile, penale e amministrativa … Responsabilità penale · ~11 min
2. §23.4–23.6 — Responsabilità amministrativa … Assicurazione r.c.a. · ~13 min
3. §23.7–23.8 — Fondo di garanzia per le vittime della strada … Polizze furto, incendio, atti vandalici  · ~6 min

### Season 24 — Limitazione dei consumi, rispetto dell'ambiente e inquinamento (3 lessons)

1. §24.1–24.2 — Consumo di carburante … Inquinamento acustico (da rumore) · ~9 min
2. §24.3 — Inquinamento dell’aria · ~12 min
3. §24.4 — Inquinamento dell’ambiente · ~6 min

### Season 25 — Elementi del veicolo, manutenzione, stabilità e tenuta di strada (6 lessons)

1. §25.1–25.5 — La forza aderente (l’aderenza) … Sistema anti bloccaggio ruote a.b.s · ~10 min
2. §25.6–25.7 — Pneumatici … Sostituzione di una ruota · ~12 min
3. §25.8–25.9 — Frenata … Le sospensioni di un veicolo a motore · ~13 min
4. §25.10–25.12 — Gli ammortizzatori di un veicolo a motore … Dopo un incidente · ~11 min
5. §25.13–25.14 — Alcune indicazioni … Impianto di scarico · ~10 min
6. §25.15–25.17 — Sui motocicli … Catena di trasmissione nei veicoli a mot · ~9 min

## 4. How it fits the existing app (no new framework)

The app is a static site (`docs/`, vanilla JavaScript modules, no build step) with Supabase login and **one private `profiles` row per user** holding the learner's data as JSON. The Patente track follows the same pattern.

### Content: static data files (update the bank without touching code)

```
docs/data/patente/
  seasons.json            25 seasons: id, order, official topic number (argomento 1–25), titles it/fa, lesson ids, test settings
  lessons/s01.json …      one file per season, loaded when opened: lessons with blocks [{it, fa}], sign ids, key points, flashcards, quiz ids
  signs.json              signs and figures: id, image file, name it/fa, category, meaning it/fa, where it applies, alt text it/fa
  glossary.json           terms: id, it, fa, aliases (for linking inside lesson text), lessons where it appears
  questions/t01.json …    true/false statements per official topic: id, topic, season, it, fa, answer (true/false),
                          explanation it/fa, sign/figure id, source ("listato" or "book"), status (active/withdrawn)
docs/img/patente/         sign and figure images (SVG where possible)
```

### Learner data: inside the existing profile row (no second user system)

```
data.track = "language" | "patente"          which track opens after login
data.patente = {
  settings: { uiLang: "fa", mode: "both" | "it" | "fa", examDate: "2027-03-01" | null },
  lessons:  { "s01-l03": { done: true, quizBest: 8 } },
  seasons:  { "s01": { testBest: 1, passed: true } },   errors in the best test
  attempts: [ { at, kind: "exam" | "season", seconds, errors, perTopic: {1:[ok,total]…},
                sheet: [[questionId, answer]…] } ],      sheet kept for the last 50 attempts, summary kept for all
  mistakes: { questionId: correctInARow },               leaves the list after 2 correct answers in a row
  review:   { itemId: { due, interval, ease } },          spaced repetition for flashcards and statements
  xp, streak, badges: []
}
```

The two tracks keep separate progress, and switching tracks keeps both. `mergeData` in `store.js` gets rules for the new fields, so PC and phone progress still combine. No new Supabase table is needed. If the attempt history grows too large later, it can move to its own table.

### Code

```
docs/js/patente/
  exam-config.js   exam rules as named settings (30, 20 min, 3 errors, topic weights, blank = error, auto-submit)
  exam.js          sheet generator, scoring, per-topic results (pure functions, no screen code, so they can be tested)
  srs.js           spaced repetition queue and mistake bank
  plan.js          study plan from the exam date, readiness estimate
  views.js         screens (season map, lesson, quiz, exam, results, history, settings)
tools/patente/
  import-book.mjs     reads the PDF text, fixes the Persian, splits it into seasons/lessons, extracts pictures,
                      writes docs/data/patente/, and reports any section, sentence or picture not used
  import-questions.mjs  imports a statement list (spreadsheet/JSON), tags topic + season
  validate.mjs        checks every statement has a topic, a season, an answer and both explanations; every sign has
                      names and alt text in both languages; every glossary link points to a real term
tests/patente/        Node's built-in test runner (`node --test`), no new library:
                      generator (30 statements, topic distribution, no duplicates), timer and auto-submit, pass/fail rule
```

All new interface text goes through `T()` in all 8 languages. Persian pages use right-to-left layout and Italian left-to-right, switchable per user. Keyboard support: V / F keys, arrow keys between statements, number keys 1–3 for the groups of 10.

## 5. Screens

1. **After login: choose a track.** Two cards: "Learn a language" and "Patente B (Italian driving licence)". It is shown once, then the choice is remembered; it can be changed from the profile.
2. **Patente onboarding**: interface language, translation language (Persian or English for now; it follows the interface language when that translation exists), exam date (optional), and Italian + translation / Italian only / translation only.
   - Translations offered are listed in `translations` in `docs/data/patente/seasons.json`. To add a language, fill the `xx` field next to every `it`/`fa` text in the data files, add `xx` and `why_xx` columns to the question TSVs, re-import, add the code to `translations` and run the validator (it checks the alphabet and counts missing texts).
3. **Season map.** Same journey style as the language course: 25 seasons, locked and unlocked, with progress bars. A "Today" card shows the study plan: lessons and simulations due today.
4. **Lesson:** theory → signs → key points → flashcards → quiz with explanations.
5. **Season test** (timed).
6. **Exam simulator**, like the real screen:
   - one statement at a time with its picture, V / F buttons, previous/next;
   - group tabs 1–10 / 11–20 / 21–30, with answered statements marked;
   - 20:00 countdown, auto-submit at zero;
   - a review screen (Riepilogo) before "Consegna".
7. **Result:** passed/failed, number of errors, results per topic, then the full sheet with correct answers and explanations in both languages.
8. **Progress:** attempt history with a score chart, weak topics with "practise these", mistake bank, review queue, readiness ("ready when your last 5 simulations have ≤ 2 errors").

The language track keeps its current onboarding. Your list also asks for a **5/15/30/60-minute daily time** question and a **separate interface language** (today the interface follows the native language); both are small additions.

## 6. Order of work

1. Track choice after login, Patente onboarding and settings, data model, `store.js` merge rules.
2. Book importer and validator; **Season 1** fully done (lessons, signs, glossary links, flashcards, quizzes, season test) **for your review**.
3. Exam simulator, generator tests, results, history, mistake bank.
4. Seasons 2–25, a few at a time, each sent for review.
5. Study plan, readiness, badges, spaced repetition.

## 7. Decisions

**Decided:**
- **A → original lessons.** Lessons are written from scratch in Italian and Persian; the book is only the checklist (the validator checks that every book section is covered by exactly one lesson). Figures are original SVG drawings made for the app.
- **B → original statements for now.** Season 1 has 128 original true/false statements with explanations in both languages. `tools/patente/import-questions.mjs` can import the official ministerial list later (same TSV format, `source` column), if you provide the file.

The original options are kept below for reference.

**A. Rights to the book.** The app is a public website. Copying the book's full text, Persian translation and pictures onto it needs the author's permission, unless you are the author or own the rights. Options:
- you have the rights → import the text as it is;
- you don't → I write **original** lessons (Italian + Persian) that cover every topic, rule and number in the book, with the book used only as the checklist and structure. Road signs then come from the official sign drawings, which are freely reusable (public domain on Wikimedia Commons).

**B. Source of the true/false statements.** The book has none. Options:
- import the **official ministerial list** (about 7,000 statements, the ones the real exam uses). You would need to provide the file. Persian translations of 7,000 statements would be machine-translated by me in batches and need review by a native speaker;
- I write **original exam-style statements** from the book (about 10–15 per lesson, roughly 1,700) with explanations in both languages;
- or both: my statements for the lesson quizzes, the official list for full simulations (recommended).
