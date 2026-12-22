# Spark

An offline study app for UK power engineering, built to run on an iPhone (or any phone) with no internet once installed.

- **Today:** what to do next, with the current module drawn as a switchboard that goes live as topics are read.
- **Course:** every module and topic, with lessons in plain language for anyone moving into power design.
- **Practise:** topic quizzes, endless maths questions with full working, timed mock exams, and review cards on a spaced-repetition schedule.
- **Tools:** formula sheet, glossary, scenarios and interview practice.

Conventions: 230/400 V, 50 Hz, BS 7671:2018 (18th edition, Amendment 4:2026), IEC 60909. For learning; not a substitute for the standards when designing real installations.

## Layout

| Folder | What it holds |
| --- | --- |
| `docs/` | The app itself (served by GitHub Pages). Plain HTML, CSS and JavaScript, no third-party code. |
| `docs/content/` | Lesson text, quiz questions and flashcards, one file per module. |
| `docs/gen.js` | The question generators for endless practice. |
| `tools/` | Checks that are run before every release (not part of the app). |

## Checks

```
node tools/testcontent.js docs    # every quiz question has valid options and an explanation
node tools/testgen.js docs        # every generator run 4,000 times; answers re-checked with independent formulas
node tools/teststorage.js docs     # saved progress and backup files are cleaned safely
node tools/testlinks.js docs       # every quiz question links back to the lesson section that covers it
```

`tools/e2e.js` drives the app on an iPhone-sized screen with Playwright (needs `npm i playwright` and `python3 -m http.server 8765 --directory docs`), including an offline reload.

## Security

- No accounts, no tracking, no network requests except to its own address for updates.
- A strict Content Security Policy blocks any script or style that is not Spark's own.
- No `innerHTML`: all text is added as plain text nodes.
- Progress is stored only in the phone's browser storage.

## Installing on iPhone

Open the GitHub Pages address in Safari, tap Share, then **Add to Home Screen**. Open it once while online; after that it works offline.
