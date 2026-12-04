# Italian theory exam (patente B): research notes

Checked on 4 December 2026. "Confirmed" means it was read in an official source (Ministry decree or the Ministry's own manual). Anything else is marked **not confirmed** and becomes a setting in the app (`docs/js/patente/exam-config.js`), not a hard-coded value.

## Confirmed by official sources

| Rule | Value | Source |
|---|---|---|
| Number of statements | **30** | Directorial decree prot. 439 of 13 Dec 2021, quoting DM 27 Oct 2021 (GU n. 292, 9 Dec 2021): "Ciascun questionario consta di trenta affermazioni" [1] |
| Answer type | **V (Vero) / F (Falso)** for each statement | same decree: "il candidato deve barrare la lettera V o F" [1] |
| Time limit | **20 minutes** | same decree: "La prova ha durata di venti minuti" [1] |
| Pass rule | **at most 3 wrong answers**; 4 or more = failed | same decree: "si intende superata se il numero di risposte errate è non superiore a tre" [1] |
| How questions are chosen | drawn **at random** from the Ministry's database | same decree: "estratto da un database ... secondo un metodo di casualità" [1] |
| Categories | A1, A2, A, B1, B, BE | DM 27 Oct 2021 title, quoted in [1] |
| In force since | **20 December 2021** (before: 40 statements, 30 min, max 4 errors) | [1], [3] |
| Screen: one statement at a time | statements are shown **one by one**; buttons "Domanda precedente" / "Domanda successiva" at the bottom right | Ministry candidate manual, "Quiz Patenti 3.0", §4.3 [2] |
| Screen: groups of 10 | a bar at the bottom picks a set of statements (**1–10, 11–20, 21–30**) and shows only those; answered statements are marked with a flag | [2] §4.3 |
| Timer | countdown of the remaining time shown in the middle of the screen | [2] §4.3 |
| Review | a **"Riepilogo"** button shows all statements with the answers given | [2] §4.3 |
| Language | candidate picks the language at login, before the exam | [2] §4.1 |
| Touch screen | the exam is taken on a touch-screen station | [2] §3.1 |

## Not confirmed (settings in the app)

| Detail | What sources say | Default in the app |
|---|---|---|
| **Statements per topic** | The decree only says "at random". Private sites say 5 topics give 2 statements and the other 20 give 1 (2 each: precedence, safety distance, traffic rules, motorways/obstructing the road, physical condition/alcohol/first aid). A second site lists different topics. [4] [5] | `TOPIC_WEIGHTS`: 1 statement from each of the 25 topics, plus 2 from the 5 topics above. Marked `confirmed: false`. |
| Unanswered = wrong | Driving-school sites say so [3] [6]. Logically follows from "risposte errate ≤ 3" only if blanks count as errors; not stated in [1] or [2]. | `BLANK_IS_ERROR = true` |
| Changing answers before submitting | One source says you can move freely, change answers and confirm on the summary screen; after confirming nothing can be changed [6]. The manual [2] shows the Riepilogo but doesn't describe the final confirm. | allowed until "Consegna" (submit), with a confirm dialog |
| Auto-submit at 0:00 | Sources say the sheet closes automatically when time runs out [6] | `AUTO_SUBMIT = true` |
| Size of the database | ~7,000 statements in 25 topics. A new list of **7,185** simpler statements was published by MIT circular n. 19281 of 5 July 2024, but it is **not in use yet**: it starts only after a separate decision, which I could not find as of Oct 2026 [7]. Some statements were withdrawn after the Highway Code reform, and 86 more in Sept 2026 [7]. | import whatever list file is given; the count is not hard-coded |

## Recent changes to watch

- **Law 177/2024 (reform of the Codice della Strada)**, in force since **14 December 2024** [8] [9]. It did not change the exam format, but it changed rules the book (written August 2024) describes: alcohol and drugs (art. 186, 187, alcolock), mobile phone penalties, licence suspensions, new drivers (art. 117), e-scooters (plate and insurance). Statements that became wrong were removed from the exam [7].
- A simpler new question list (2024) is announced but not active.
- The Minister announced a further revision in 2026, with no date [7].

## Sources

1. MIT, Decreto dirigenziale prot. 439 of 13-12-2021 (sets 20-12-2021 as start date; quotes DM 27-10-2021) — https://mit.gov.it/nfsmitgov/files/media/normativa/2021-12/DECRETO_protocollo_0000439_del%20_13-12-2021.pdf
2. Portale dell'Automobilista, "Manuale utente Candidato — Nuovo sistema Quiz Patenti (versione 3.0)" — https://www.ilportaledellautomobilista.it/documents/56611/68214497/QuizPatenti+3.0+-+Manuale+Utente+-+Candidato.pdf/478438b1-fe22-4120-a94b-640c497bf824
3. Leggioggi, "Esame Patente, nuove regole da lunedì 20 dicembre" — https://www.leggioggi.it/2021/12/17/esame-patente-nuove-regole-da-lunedi/
4. PreparaPatente, "Argomenti esame patente B: i 25 capitoli ufficiali" — https://preparapatente.it/argomenti-esame-patente-b/it
5. PatenteQuizB, "Argomenti quiz patente B: i 25 capitoli della teoria" — https://patentequizb.com/guide/quiz-patente-argomenti-esame/
6. SicurAuto, "Quiz patente B: come si svolge l'esame" — https://www.sicurauto.it/guide-utili/patente/esami-patente-b-come-si-svolgono-i-quiz/
7. LaPatenteDiGuida, "Nuovi quiz patente B: quando l'esame sarà aggiornato al CdS?" — https://www.lapatentediguida.com/nuovi-quiz-patente-b/ ; Il Portale dell'Automobilista, "Quiz per le patenti AM, B, superiori e CQC" — https://www.ilportaledellautomobilista.it/web/portale-automobilista/dettaglio-comunicazioni
8. MIT, "Sicurezza stradale: è in vigore il decreto con modifiche al Codice della Strada" — https://www.mit.gov.it/index.php/node/20207
9. AGI, "Il nuovo codice della strada in pillole" — https://www.agi.it/cronaca/news/2024-12-21/nuovo-codice-della-strada-in-pillole-29259482/

Sources 3–7 and 9 are private sites or news; they are used only where marked "not confirmed".
