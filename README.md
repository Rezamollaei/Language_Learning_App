# Spanish Flashcards — Language Learning App

A friendly flashcard quiz for learning Spanish vocabulary. It started as a Python
command-line quiz and now also runs as a website.

## The website (`docs/`)

Open it in any browser, on a computer or phone. It has:

- **6 topics, 68 words:** Basics, People & Feelings, Food & Drink, Places & Things, Numbers and Colors. Pick one or several.
- **Two directions:** Spanish → English or English → Spanish.
- **Two answer styles:** type the answer, or pick from 4 choices. You can press keys 1–4 to choose.
- **Lenient checking:** case, punctuation, missing accents and small typos still count. You're shown the exact spelling.
- **More than one accepted answer:** "thanks" or "thank you" both work for *gracias*.
- **Hints** that reveal the answer one letter at a time, plus buttons for typing á é í ó ú ñ ü.
- **Pronunciation:** 🔊 reads the Spanish word aloud using your browser's built-in speech.
- **Results screen:** score, a list of right and wrong answers, and a **Practise my mistakes** button.
- **Progress saved in your browser:** words learned, best score, quizzes done and a daily streak.
- **Dark and light mode,** keyboard support, and a layout that fits phones.

### Run it on your computer

```
python -m http.server 8000 --directory docs
```

Then open http://localhost:8000. You can also just double-click `docs/index.html`.

### Put it online for free (GitHub Pages)

1. Push this branch to GitHub and merge it into `main`.
2. On GitHub, open the repo's **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**. Pick branch `main` and folder `/docs`, then save.
4. After a minute or two, the site is live at
   `https://rezamollaei.github.io/Language_Learning_App/`.

### Add or change words

Edit `docs/words.js`. Each word looks like this:

```js
{ es: "gracias", en: ["thank you", "thanks"] }
```

The first English answer is the one shown on screen, and the others are also accepted.
To add a topic, add a new block with its own `id`, `name`, `icon` and `words`.

### Open-source pieces used

- [canvas-confetti](https://github.com/catdad/canvas-confetti) (MIT): the celebration when you score 80% or more.
- [Nunito](https://fonts.google.com/specimen/Nunito) font (SIL Open Font License).
- The browser's built-in Web Speech API for pronunciation.

There's no build step and nothing to install. It's just HTML, CSS and JavaScript.

## The original Python version

```
python Language_Learning_App.py
```

It shuffles the word list and asks you to translate each Spanish word into English.
It checks your answer (ignoring case), keeps score and shows the total at the end.
