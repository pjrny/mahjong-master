# Task 39: tile-face-css-and-callers
Files: js/game-screen.js, css/board.css
Context: js/render.js, js/tile-render.js

Finish wiring the tile faces.
js/game-screen.js: find where renderBoard(...) is called and pass symbolSetId (the symbol set for the current variation, already available as opts.symbolSetId in startGame) and customMap (opts.customMap). Also: when game.difficulty === 'expert' add class 'no-hints' to the board element (or to the tile container) so hint glow is disabled. Mark blocked tiles: tiles that are not free get class 'blocked' (use isFree from ./engine.js if not already applied).
css/board.css: add .tile .tile-face { width:100%; height:100%; display:block; pointer-events:none } ; .tile-emoji { font-size:28px; line-height:1 } ; .tile-custom { font-size:16px; font-weight:bold; overflow-wrap:anywhere; line-height:1.1 } ; .suit-bar { position:absolute; left:15%; right:15%; bottom:6%; height:4px; border-radius:2px } ; .suit-bamboo { background: var(--jade, #0F7A5A) } ; .suit-dots { background: var(--blue, #2A6CB6) } ; .suit-char { background: var(--red, #C93A2E) } ; .suit-wind { background: var(--ink, #1A1A1A) } ; .suit-dragon { background: var(--gold, #E2A92B) } ; .suit-flower, .suit-season { background: var(--jade, #0F7A5A) } ; .red-five svg { outline: 2px solid var(--red, #C93A2E); border-radius: 8px }. Make sure .tile is position:absolute already and gives the face room; letters/numbers text bold >= 18px.

Acceptance criteria:
- The selected symbol set is passed into renderBoard.
- Suit bar colors match ASSETS.md.
- Expert mode has no hint glow.

Follow CONVENTIONS.md, SPEC.md and ASSETS.md. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response. Do not create or modify any image/SVG file.

