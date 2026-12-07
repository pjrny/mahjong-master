# Task 33: service-worker
Files: sw.js, js/app.js
Context: js/app.js

Create sw.js (classic script, not a module) that caches the app shell for offline use. `const CACHE = 'mahjong-master-v1';` and a RELATIVE file list: './', 'index.html', 'manifest.json', 'css/style.css', 'css/board.css', every file in js/ (app, ui, storage, rng, tiles, symbols, layouts, deal, engine, rulesets, score, render, game-screen, results, play, cards, guide, progress, races, achievements, daily, stats, settings, settings-symbols, settings-data), and the 4 icons under assets/icons/. install: cache.addAll then skipWaiting. activate: delete other caches whose name starts with 'mahjong-master-' and are not CACHE, then clients.claim. fetch: for GET requests respond cache-first with network fallback and update cache; fall back to './index.html' for navigations when offline.
In js/app.js add at the end: if ('serviceWorker' in navigator) register './sw.js' on window load inside try/catch (use navigator.serviceWorker.register('sw.js')).

Acceptance criteria:
- All URLs relative. Bump instructions: change CACHE version when files change (note in a comment).

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
