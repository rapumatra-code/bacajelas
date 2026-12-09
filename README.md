# BacaJelas — Pembaca Aksesibel Bahasa Indonesia

**An accessible Indonesian reading tool for dyslexic, low-vision, elderly, and
low-literacy readers facing dense official text** (school letters, government
announcements, learning materials).

Paste any Indonesian text and BacaJelas makes it readable:

- **Big, adjustable type** — font size 16–40px, line spacing, letter spacing
- **Three themes** — soft light, warm sepia, high-contrast black/yellow
- **Sentence chunking** — long bureaucratic sentences are broken into short
  clauses at natural markers (*yang, karena, sehingga, untuk…*)
- **Listen mode** — Indonesian text-to-speech (Web Speech API) with the
  current sentence highlighted and auto-scrolled, pause/resume/stop, speed control
- **Hard-word glossary** — 50+ common bureaucratic/academic Indonesian words
  detected automatically with plain-language meanings
  (*implementasi → penerapan, signifikan → cukup besar…*)
- **Readability score** — 0–100 ease score, words/sentence, reading time
- **Private by design** — no account, no network calls, works offline;
  text never leaves the device. Important for health/school documents.
- **Accessible itself** — keyboard navigable, visible focus, skip link,
  `aria-live` status, 48px touch targets, `prefers-reduced-motion` respected

## Run

Open `index.html` in any modern browser. No build, no dependencies.
Or serve the folder: `python3 -m http.server` then open localhost.

## Test

```sh
node tests/core.test.js   # 9/9
```

Core logic (`core.js`) is pure functions shared by the page and the tests:
sentence splitting, syllable estimation, readability scoring, glossary
detection, and clause chunking.

## Why

Indonesian official text is notoriously dense: one sentence can carry 40+
words and a dozen loanwords. For a parent with low vision reading a school
letter, or a dyslexic student reading learning material, that density is the
barrier — not intelligence. BacaJelas removes the formatting and vocabulary
barrier without needing a paid app, an account, or an internet connection,
which matters on low-end phones with limited data.

## Disclosure

Built with AI assistance (permitted by both target hackathons), tested with
automated tests. Sample text is synthetic. License: MIT.
