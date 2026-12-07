# Task 21: progress module
Files: js/progress.js
Context: js/storage.js
EditFormat: whole

Rewrite js/progress.js as a complete, valid ES module. The current file is BROKEN: it declares RANKS, rankForXp, xpProgress, addXp, and renderRankBar twice, and it never imports loadState or updateState. Replace the entire file. Do not leave duplicate exports.

Requirements (SPEC.md Module contracts + this list):
- `import { loadState, updateState } from './storage.js';` (named imports, .js extension).
- `export const RANKS = [{name, xp}, ...]` in this exact order and XP thresholds: Novice 0, Student 200, Apprentice 600, Adept 1200, Strategist 2200, Expert 3600, Master 5500, Grandmaster 8000, Legend 12000, Mythic 18000.
- `rankForXp(xp)` returns the highest rank name whose xp threshold is <= xp. rankForXp(0)==='Novice', rankForXp(18000)==='Mythic'.
- `xpProgress(xp)` returns `{rank, next (name or null at Mythic), pct (0-100 toward next, or 100 at Mythic), current (this rank's threshold), needed (xp required to reach next, or 0 at Mythic)}`.
- `addXp(amount)` MUST work with the real updateState: it calls `fn(state)` and then returns the saved state object, IGNORING fn's return value. So compute the result yourself, for example: remember previousRank, call updateState to add amount and set profile.rank = rankForXp(profile.xp), then return `{xp, rank, rankedUp:boolean, previousRank}`.
- `renderRankBar(container)` reads loadState(), calls xpProgress, and fills the container with: the current rank name, a bar `<div class="xpbar"><div class="xpfill" style="width:PCT%"></div></div>`, and text `xp / next` (next threshold or the word Max). No other emoji.
- `xpForResult({won, baseScore, mode})` returns an integer: 20 for playing, plus 30 if won, plus floor(baseScore/100); if mode==='race' multiply by 1.2; if mode==='daily' multiply by 1.5; then Math.round.

Only edit js/progress.js. Do not touch css/style.css (a later task adds .xpbar styles). No DOM except renderRankBar writing to the given container. No localStorage (storage.js only).

Acceptance criteria:
- The file is a valid module: each binding is declared once, imports are present, no syntax errors.
- rankForXp(0)==='Novice', rankForXp(18000)==='Mythic'.
- addXp returns {xp, rank, rankedUp, previousRank} even though updateState returns the state object.
- Only progress.js touches profile via storage.
