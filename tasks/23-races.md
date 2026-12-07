# Task 23: races
Files: js/races.js
Context: js/game-screen.js, js/progress.js, js/storage.js

Create js/races.js exporting `initRaces()` which builds #screen-races content: heading 'Timed Races'; four big buttons 60 seconds, 3 minutes, 5 minutes, 10 minutes (seconds 60,180,300,600) each showing the player's best pairs for the current variation (from loadState().races[variation][seconds] or '-'); and a 'Score Challenges' list of 3 challenges (e.g. 'Clear the Pyramid in under 3:00', 'Clear Turtle in under 12:00', 'Clear Easy Rows without hints'), each a button.
Race mode: `startRace(seconds)` runs a game via startGame from ./game-screen.js on layout 'easy-rows' (normal difficulty, current variation, fresh seed). Count pairs removed (history length plus all earlier boards in the race); when the board is cleared start another deal automatically and keep counting; when time is up (setInterval) end the race, store best pairs via updateState (races[variation][seconds] = max), award xp via addXp(xpForResult({won:true, baseScore: pairs*100, mode:'race'})), and show a results card with pairs cleared. A challenge succeeds when its condition is met; store nothing extra but award xp and toast 'Challenge complete!'.
Keep game-screen.js unchanged: if you need to know the pair count use game.history.length in the onFinish result. Use a small `raceHook` approach: pass an `onFinish` that restarts a deal until the clock runs out.

Acceptance criteria:
- initRaces is called from app.js in a later task; this task must not edit app.js.
- Race end clears the interval.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
