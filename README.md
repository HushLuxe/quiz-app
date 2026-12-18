# Quiz App

A simple, fun quiz app built with plain HTML, CSS and JavaScript — no frameworks, no build step.

## Features

- 10 general-knowledge questions
- 15-second timer per question
- Instant feedback showing the correct answer
- Progress bar and live score
- Final results screen with a score message
- Play again button

## How to run

Open `index.html` in any web browser. That's it.

Or serve it locally:

```bash
npx serve .
```

## Project structure

```
quiz-app/
├── index.html   # page structure
├── style.css    # styling
└── script.js    # questions and quiz logic
```

## Customising

Edit the `QUESTIONS` array in `script.js` to add your own questions. Each question needs a `question`, four `options`, and the `answer` index (0–3) of the correct option.
