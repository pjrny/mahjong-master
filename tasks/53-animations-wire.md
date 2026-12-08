# Task 53: animations-wire
Files: js/render.js, js/game-screen.js
Context: CONVENTIONS.md, js/engine.js, brief/animations.md, brief/spec-contracts.md

Wire the CSS animation classes from task 52 (classes: .tile.removing, .tile.invalid, .tile.deal, .board.shuffling, .tile.undo) into the game. CSS only animates; JS just adds/removes classes.
js/render.js renderBoard: accept opts.anim = {deal:boolean, undoUids:[], removingUids:[]}. When deal, add class 'deal' to each tile and set style '--row-delay' = (row index * 10) + 'ms' (row index = Math.round(tile.y / 2)). Tiles whose uid is in removingUids get class 'removing'. Tiles in undoUids get class 'undo'.
js/game-screen.js: on a successful match mark the two matched tile elements with class 'removing' and wait 180ms before the re-render. When the second tapped tile does NOT match (and is not the same tile), add class 'invalid' to both tile elements for 200ms then remove it. Pass anim.deal = true only on the first render of a new board. After Shuffle add class 'shuffling' to the board for 250ms. After Undo pass the restored tile uids as undoUids.

Acceptance criteria:
- Match, invalid, deal, shuffle, undo trigger their CSS classes.
- No rules changes.

Follow CONVENTIONS.md and the Context files (the brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
