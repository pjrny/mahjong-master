# Task 17: play-flow
Files: js/play.js, js/app.js
Context: js/game-screen.js, js/storage.js

Create js/play.js exporting `playNew(options)` which ties everything: reads settings via loadState from ./storage.js, picks layout by difficulty (easy -> 'easy-rows' or 'pyramid' alternating by seed; normal and hard -> 'turtle'; expert -> 'fortress'), seed = options.seed ?? Date.now(), rulesetId = settings.variation, calls startGame from ./game-screen.js with symbolSetId = settings.symbolSet[variation] and customMap = settings.customMaps[variation], showScreen('screen-game'). onFinish(result): if the game was played (not just quit with 0 pairs removed) update stats via updateState: stats[variation].played++, wins++ if won, totalSeconds += seconds, bestScore = max(bestScore, baseScore), bestTimes[layoutId] = min if won; then showResults from ./results.js with Play again -> playNew(), Home -> goHome().
In js/app.js make the home menu Play button call playNew() (import from ./play.js).

Acceptance criteria:
- Stats update only through updateState.
- Play again starts a fresh deal.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
