# Task 15: game-screen
Files: js/game-screen.js, index.html
Context: js/render.js, js/engine.js

Create js/game-screen.js exporting `startGame(opts)` where opts = {rulesetId, layoutId, seed, difficulty, symbolSetId, customMap, onFinish(result)}. It builds the UI inside #screen-game (clear it first): a topbar showing timer (m:ss via formatTime from ./score.js, updated each second by setInterval), remaining tiles, and bonusScore; a board container (flex:1); a bottom button row with Undo, Hint, Shuffle, Menu (each min 56px tall). Uses createGame/removePair/undo/findHint/shuffleRemaining/getStatus/hintsAllowed/undoAllowed from ./engine.js, setupRuleset/onPairRemoved from ./rulesets.js, renderBoard from ./render.js, symbolFor from ./symbols.js, computeScore from ./score.js, mulberry32 from ./rng.js, showScreen/toast from ./ui.js.
Behaviour: tap a free tile to select it; tap a second tile: if it matches (canMatch) remove both (add class `removing`, then re-render after 150ms), call onPairRemoved and toast any events; if not matching select the new one instead. Hint highlights a pair and increments hintsUsed (respect hintsAllowed; toast when none left). Undo respects undoAllowed and increments undosUsed. Shuffle calls shuffleRemaining with mulberry32(seed+game.shuffles+1). After each move call getStatus: on 'won' stop the timer and call onFinish({won:true, seconds, game, base: computeScore(...)}); on 'stuck' toast 'No moves left - shuffle or undo'. Menu button stops the timer and calls onFinish({won:false, quit:true, seconds, game}).
In index.html add `<link rel="stylesheet" href="css/board.css">` next to the other stylesheet.

Acceptance criteria:
- startGame can be called repeatedly without leaking intervals (clear the previous interval).
- All user-facing text is plain English.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
