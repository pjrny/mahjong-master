# Task 22: home-rank
Files: js/app.js, js/play.js
Context: js/progress.js

Wire XP into the flow. In js/play.js call addXp(xpForResult({won, baseScore, mode:'play'})) in onFinish when the game was played, and toast 'Rank up: <name>!' if rankedUp. In js/app.js render the rank bar (renderRankBar from ./progress.js) at the top of #screen-home above the menu each time the home screen is shown (export a `refreshHome()` from app.js or call it inside goHome flow; keep it simple: call renderRankBar at startup and again after each game finishes by dispatching a custom event 'mm:home' on document and listening for it in app.js). Keep existing behaviour.

Acceptance criteria:
- Rank bar visible on the home screen and updates after a game.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
