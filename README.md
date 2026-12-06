# Lingora — Language Learning App

A friendly website for learning a new language a few minutes a day.
Learners choose the language they speak and the one they want to learn. A short
placement test finds their level, and then they follow a path of bite-sized lessons.

**Languages:** English, Italian, Spanish, Turkish, Persian, French, German and Russian. Learners can learn any of them from any other.
The whole interface, including instructions and translations, appears in the learner's own language. Persian uses a right-to-left layout.

## How it works

1. **Get to know you:** native language, name, language to learn, why you're learning, how much you know, daily goal and preferred practice time.
2. **Adaptive placement test (A1 → C2):** it starts at the level the learner says they have. Two right answers at a level move them up, and two wrong answers stop the test (it steps down one level first if that level wasn't checked yet). The result runs from Pre-A1 to C2, and the learner starts at the next level's units.
3. **The journey:** a route with one stop per CEFR level. Each stop folds open to show its unit cards (60 units: 10 per level, from A1 to C2), and each unit has three lesson tickets: *New words*, *Sentences* and *Conversation*. A "Next up" card at the top continues from where you are.
4. **Exercise types:**
   - 🖼️ **Pictures:** pick the picture that matches the word
   - 🔤 **Pick the word:** choose the right translation
   - 🔊 **Listening:** hear a word (normal or slow) and pick it
   - 🧩 **Build the sentence:** tap word tiles in the right order, in both directions
   - ✏️ **Complete the sentence:** fill in the missing word
   - 💬 **Conversation:** choose the best reply in a short chat
   - ⌨️ **Type it:** write the word yourself, with accent buttons, and small typos forgiven
   - 🔗 **Match pairs:** tap words and their meanings
5. **Motivation:** XP, a day streak, a daily goal, and mistakes repeated at the end of each lesson. A *Practice* tab reviews the words you miss most.
6. **Accounts:** sign up or log in with email and password, so progress follows you to any device. You can also continue as a guest.

## Project layout

```
docs/                 ← the website (this folder is what Vercel serves)
  index.html
  css/app.css         ← all styling (warm colour palette at the top)
  js/app.js           ← screens: welcome, onboarding, placement, path, lessons, profile
  js/exercises.js     ← lesson builder and all exercise types
  js/content.js       ← languages, onboarding questions, the first 14 units and the unit order
  js/units/           ← the other 46 units, one file per level (a1.js … c2.js)
  js/i18n.js          ← interface text in all 8 languages
  js/store.js         ← saving data (Supabase account or browser storage)
  js/config.js        ← your Supabase keys go here
supabase/schema.sql   ← database table + security rules (run once in Supabase)
supabase/activity.sql ← activity heartbeat for the admin dashboard (run once, after schema.sql)
Language_Learning_App.py  ← the original command-line quiz
```

No build step and no packages to install: just HTML, CSS and JavaScript.

## Run it on your computer

```
python -m http.server 8000 --directory docs
```

Then open http://localhost:8000. You need a local server like this because the app uses
JavaScript modules, which don't work if you double-click `index.html`.

## Deploy (Vercel)

In your Vercel project, open **Settings → Build & Deployment** and set **Root Directory** to `docs`.
Use **Framework Preset: Other** and leave the build command empty. Every push to `main` redeploys the site.

## Turn on user accounts (Supabase, free)

Until you do this, the app still works: progress is saved in each visitor's browser.

1. Create a free project at [supabase.com](https://supabase.com).
2. In the project, open **SQL Editor → New query**. Paste everything from `supabase/schema.sql` and click **Run**.
   This creates one private row per user. Row Level Security makes sure each user can only read and change their own row.
   It also adds `delete_my_account()`, which the **Delete account** button on the profile page uses: it deletes only the logged-in user's own login and data.
   If your project was set up before that button existed, run the file again once (it is safe to re-run).
3. Open **Project Settings → API** and copy the **Project URL** and the **anon public** key.
   Paste them into `docs/js/config.js`. These two values are meant to be public; never put the `service_role` key in the website.
4. Open **Authentication → URL Configuration**. Set **Site URL** to your website address (your domain).
   The links in sign-up and password-reset emails use this address.
5. Optional: under **Authentication → Providers → Email**, you can turn off "Confirm email" so new users can start right away.
6. Commit and push. Vercel redeploys, and the welcome screen shows "I already have an account".

## Activity for the admin dashboard

The admin dashboard (dashboard.lingora.club) lives in its own private repo. For its live users and activity numbers,
run `supabase/activity.sql` once in the SQL Editor (after `schema.sql`; safe to re-run).

While a tab is open and focused, `js/heartbeat.js` tells the database about once a minute: a random id for the tab,
the screen's name (e.g. "Patente · practice"), the device type and the course track. Logged-in tabs are linked to the
account; guests stay anonymous. Guest rows are deleted after 2 days, the rest after 90 days, and everything of an
account when the account is deleted. Until the SQL is run, the website simply stops sending after the first try.

You can see every user and their saved data in Supabase under **Authentication → Users** and **Table Editor → profiles**.

## Add content

Course content is in `docs/js/content.js` and `docs/js/units/`, and all interface text is in `docs/js/i18n.js`.

**How much content:** 60 units (10 per level), with 8 words, 4 sentences and 2 conversations each.
That is 80 words, 40 sentences and 20 conversations per level, or 480 words in total. Every text is in all 8 languages.
The order of topics loosely follows a classic course-book progression (such as the *Espresso* series): it starts with greetings, numbers and food, and ends with academic, legal and literary language.
All texts were written for this app; nothing is copied from those books.

In `content.js` each content text has one translation per language, in this order:

```js
t("I drink {water}", "Bebo {agua}", "Bevo {acqua}", "Je bois de l'{eau}", "Ich trinke {Wasser}", "{Su} içiyorum", "من {آب} می‌نوشم", "Я пью {воду}")
//  English           Spanish        Italian        French                German                Turkish          Persian            Russian
```

The B1–C2 content and the Turkish, Persian and Russian translations were written for this app.
It's worth having a native speaker of each language review them before a big launch.

- **Words** have an emoji picture (`img`) and include the article, for example `"la mela"`. Learners may leave the article out when typing.
- **Sentences:** the `{word}` in curly braces is the gap in "complete the sentence".
- **Dialogs:** each has a line, the correct reply, and two wrong replies.
- **Unit files** in `docs/js/units/` use a shorter format, with the 8 translations in one string separated by `|`,
  in the order English | Spanish | Italian | French | German | Turkish | Persian | Russian:
  ```js
  W("bread", "🍞", "bread|el pan|il pane|le pain|das Brot|ekmek|نان|хлеб")
  ```
  Conversations there only need the line and the right reply. The wrong replies are taken from other units of the same level.
- **New unit:** copy one block in a file in `docs/js/units/`, change the texts, and add its `id` to `UNIT_ORDER` in `content.js`.
- **Levels:** every unit has a `level` (A1–C2). The placement test draws its questions from the units of the level it is testing.
- **New language:** add it to `LANGUAGE_CODES` and `LANGUAGES`, add one more translation to every `t(...)` and every `|` string in `docs/js/units/` (and to `ORDER` in `units/helpers.js`), and add its interface text to `i18n.js`, `dialog.js` and `patente/strings.js`.

## Open-source pieces

- [canvas-confetti](https://github.com/catdad/canvas-confetti) (MIT): celebrations
- [Supabase JS](https://github.com/supabase/supabase-js) (MIT): accounts and database
- [Nunito](https://fonts.google.com/specimen/Nunito) and [Vazirmatn](https://github.com/rastikerdar/vazirmatn) (SIL Open Font License): fonts, with Vazirmatn for Persian
- The browser's built-in Web Speech API: pronunciation
