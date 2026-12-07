# Task 25: daily
Files: js/daily.js
Context: js/game-screen.js, js/results.js

Create js/daily.js exporting `todaySeed()` (hashString of the local date string YYYY-MM-DD from ./rng.js), `todayKey()`, `initDaily()` and `playDaily()`. initDaily builds #screen-daily: heading 'Daily Challenge', today's date, whether today is completed (loadState().daily.results[today]), current streak, and a big 'Play today's deal' button calling playDaily. playDaily starts a game via startGame from ./game-screen.js with the seed todaySeed(), layout 'turtle', current variation, normal difficulty (everyone gets the same deal). On finish when won: update daily.results[today] = baseScore (keep best), update streak (increment if lastDate was yesterday, reset to 1 if gap, unchanged if same day), lastDate=today via updateState, award xp with addXp(xpForResult({won:true, baseScore, mode:'daily'})) and show showResults from ./results.js.

Acceptance criteria:
- Same date always yields the same seed.
- Streak logic handles missed days.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
