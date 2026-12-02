# Lingora — Language Learning App

A friendly website for learning a new language a few minutes a day.
Learners choose the language they speak and the one they want to learn. A short
placement test finds their level, and then they follow a path of bite-sized lessons.

**Languages to learn:** Spanish, Italian, French and German. Instructions are in English for now.

## How it works

1. **Get to know you:** name, native language, language to learn, why you're learning, how much you know, daily goal and preferred practice time.
2. **Placement test:** 9 questions that get harder. Your level (A0 Starter → A2 Pre-intermediate) decides which unit you start at.
3. **Learning path:** 6 units (Greetings, Food & drink, Family & friends, Around town, Daily life, Travel). Each has 3 lessons: *New words*, *Sentences* and *Conversation*.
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
  js/content.js       ← ALL course content and onboarding questions
  js/store.js         ← saving data (Supabase account or browser storage)
  js/config.js        ← your Supabase keys go here
supabase/schema.sql   ← database table + security rules (run once in Supabase)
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
3. Open **Project Settings → API** and copy the **Project URL** and the **anon public** key.
   Paste them into `docs/js/config.js`. These two values are meant to be public; never put the `service_role` key in the website.
4. Open **Authentication → URL Configuration**. Set **Site URL** to your website address (your domain).
   The links in sign-up and password-reset emails use this address.
5. Optional: under **Authentication → Providers → Email**, you can turn off "Confirm email" so new users can start right away.
6. Commit and push. Vercel redeploys, and the welcome screen shows "I already have an account".

You can see every user and their saved data in Supabase under **Authentication → Users** and **Table Editor → profiles**.

## Add content

Everything learners see is in `docs/js/content.js`. Each text has one translation per course language:

```js
t("I drink water", "Bebo {agua}", "Bevo {acqua}", "Je bois de l'{eau}", "Ich trinke {Wasser}")
//  English          Spanish        Italian         French                German
```

- **Words** have an emoji picture (`img`) and include the article, for example `"la mela"`. Learners may leave the article out when typing.
- **Sentences:** the `{word}` in curly braces is the gap in "complete the sentence".
- **Dialogs:** each has a line, the correct reply, and two wrong replies.
- **New unit:** copy one block in `UNITS` and change the texts.
- **New language:** add it to `LANGUAGES`, then add one more translation to every `t(...)`.

## Open-source pieces

- [canvas-confetti](https://github.com/catdad/canvas-confetti) (MIT): celebrations
- [Supabase JS](https://github.com/supabase/supabase-js) (MIT): accounts and database
- [Nunito](https://fonts.google.com/specimen/Nunito) (SIL Open Font License): font
- The browser's built-in Web Speech API: pronunciation
