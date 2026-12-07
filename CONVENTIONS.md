# Conventions (follow exactly)
- Vanilla HTML, CSS, JavaScript only. No frameworks, no npm, no build step, no CDN, no external fonts or images.
- Plain ES modules: `<script type="module">`, named `export` / `import ... from './x.js'` with the .js extension. No default exports, no globals except what index.html needs.
- All URLs are RELATIVE (`./js/app.js`, `assets/...`, never a leading `/`) so it works from a GitHub Pages subpath.
- Mobile-first for Chrome on Android and iPhone as a home-screen PWA: viewport meta, dark theme, touch targets at least 48px, no hover-only features, no horizontal scrolling.
- Minimal animation: only fade, a quick scale on tap, and tile removal. Respect settings.animations (add class `no-anim` on <body> when off).
- All persistent state in localStorage under ONE key (`mahjongMaster`) via js/storage.js only. Versioned schema (schemaVersion) with JSON export/import. No other module touches localStorage.
- Small focused files: each module under about 150 lines, one job each. Short functions, clear names, brief comments. Pure logic modules (rng, tiles, layouts, deal, engine, score, rulesets, cards, progress) must NOT touch the DOM.
- Do not rename or change exports defined in SPEC.md "Module contracts". Only edit the files named in the task's `Files:` line.
- No emojis in code comments. Do not add tests frameworks. Do not output explanations longer than a few lines.
