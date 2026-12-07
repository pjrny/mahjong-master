# Task 21: progress
Files: js/progress.js, css/style.css
Context: js/storage.js

Implement js/progress.js: export RANKS = [{name, xp}] for Novice 0, Student 200, Apprentice 600, Adept 1200, Strategist 2200, Expert 3600, Master 5500, Grandmaster 8000, Legend 12000, Mythic 18000. `rankForXp(xp)` returns the highest rank name reached. `xpProgress(xp)` returns {rank, next (name or null), pct 0-100 toward next rank, current, needed}. `addXp(amount)` uses updateState from ./storage.js to add xp, update profile.rank, and returns {xp, rank, rankedUp:boolean, previousRank}. `renderRankBar(container)` draws a progress bar: rank name, a bar div `.xpbar > .xpfill` with width pct, and text 'xp / next'. Add `.xpbar`, `.xpfill` styles (accent colour, rounded, height 14px) to css/style.css. Also export `xpForResult({won, baseScore, mode})` -> integer: 20 for playing; plus 30 if won; plus floor(baseScore/100); mode 'race' x1.2, 'daily' x1.5 (round).

Acceptance criteria:
- rankForXp(0)==='Novice', rankForXp(18000)==='Mythic'.
- Only progress.js touches profile via storage.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
