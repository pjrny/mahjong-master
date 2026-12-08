# Task 39: tile-face-css
Files: css/board.css, js/game-screen.js
Context: js/render.js, js/tile-render.js, ASSET-BRIEF.md, ASSETS.md

css/board.css - tile look and states from the brief ("Tile States - CSS Only"):
- .tile: background var(--tile-face, #FFFDF5); border 1px solid #D9CFAF; border-radius 10px; border-bottom 3px solid #E8DEBE (darker edge for depth); box-shadow 0 2px 4px rgba(0,0,0,.15) (CSS only).
- .tile .tile-face { width:100%; height:100%; display:block; pointer-events:none }
- .tile.selected: 2px solid var(--gold, #E2A92B) border; transform translateY(-2px) scale(1.04); transition transform 120ms ease-out.
- .tile.blocked: opacity .4; filter grayscale(20%); cursor default.
- .tile.hint: gold glow via box-shadow pulse, 1s loop (@keyframes hintPulse alternating box-shadow 0 0 0 0 and 0 0 0 6px rgba(226,169,43,.7)); stops when the tile is selected.
- .board.no-hints .tile.hint { animation:none; box-shadow:none } (Expert mode: no hint glow).
- .tile-emoji { font-size:28px; line-height:1 } .tile-custom { font-size:16px; font-weight:bold; overflow-wrap:anywhere; line-height:1.1 }
- .suit-bar { position:absolute; left:15%; right:15%; bottom:6%; height:4px; border-radius:2px } colors: .suit-bamboo var(--jade,#0F7A5A); .suit-dots var(--blue,#2A6CB6); .suit-char var(--red,#C93A2E); .suit-wind var(--ink,#1A1A1A); .suit-dragon var(--gold,#E2A92B); .suit-flower and .suit-season var(--jade,#0F7A5A).
- .red-five svg { outline:2px solid var(--red,#C93A2E); border-radius:8px }
js/game-screen.js: where renderBoard(...) is called, also pass symbolSetId: opts.symbolSetId and customMap: opts.customMap. When the difficulty is 'expert' add class 'no-hints' to the board container.

Acceptance criteria:
- Tile states default/selected/blocked/hint styled as brief.
- Symbol set and custom map reach renderBoard.
- Expert mode disables hint glow.

Follow CONVENTIONS.md, SPEC.md, ASSET-BRIEF.md and ASSETS.md (brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
