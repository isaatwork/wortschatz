# Wortschatz

A German ⇄ English flashcard app for iPhone, built as one HTML file with spaced repetition.

## Features
- **Spaced repetition (SM-2, Anki-style):** cards come back right before you would forget them. You grade each card Again, Hard, Good or Easy.
- **Recognition before production:** a word starts as German→English. The English→German card unlocks only after you know the first direction.
- **Articles in colour:** der is blue, die is red, das is green. In type mode, leaving out the article or using the wrong one is flagged.
- **Two answer modes:** flip, or type the answer. Type mode forgives small typos and has buttons for ä, ö, ü and ß.
- **CEFR levels A1–C2**, with a per-level "ladder", streaks, a 7-day forecast and recall rate.
- **Bulk import:** paste a Quizlet export (tab-separated), or lines like `der Hund, die Hunde = dog`.
- **German pronunciation** using the iPhone's built-in voice.
- **Offline**, with JSON backup and restore.

## Run locally
```
node serve.js
```
Then open http://localhost:5173.

## On iPhone
1. Host the folder on any HTTPS static host, such as GitHub Pages.
2. Open it in Safari and tap Share → **Add to Home Screen**.
3. Open the app from the Home Screen icon before adding any words. Safari and the Home Screen app keep separate storage.
4. Export a backup now and then (Stats → Backup).
