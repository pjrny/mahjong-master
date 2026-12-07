# Task 14: render-board
Files: js/render.js, css/board.css
Context: js/engine.js

Implement js/render.js exporting `renderBoard(container, game, opts)` and `fitBoard(container, game)`.
- Board is an absolutely positioned div (`.board`) inside container; one `<button class="tile" data-uid="...">` per non-removed tile showing symbol text. opts = {symbolFor: (face)=>string, onTileClick:(tile)=>void, selectedUid, hintUids:[]}.
- Compute bounds from min/max of x,y over ALL tiles of the game. Tile unit: unit = scale so that (maxX+2)*unit fits container width and (maxY+2)*unit fits container height (use container.clientWidth/clientHeight; fall back to window sizes); tile width = 2*unit, tile height = 2.6*unit capped; z offset: each z layer shifts tile by (-0.25*unit*z, -0.25*unit*z) px. Set style left/top/width/height and z-index = z*100 + row order. Font-size proportional to tile width.
- Classes: `.tile.free` for free tiles (use isFree from ./engine.js), `.tile.selected`, `.tile.hint`, `.tile.blocked` dims the tile slightly.
- renderBoard re-renders fully each call (clear container then rebuild); keep it simple.
css/board.css: styles for .board, .tile (background var(--tile), border-bottom 3px solid var(--tile-edge), rounded 6px, dark text, no padding, font-weight bold, touch-action manipulation), .tile.selected (outline accent), .tile.hint (pulsing outline via a short fade only), .tile.blocked (opacity .75), `.tile.removing` (scale down + fade 150ms). Add `<link rel="stylesheet" href="css/board.css">` NOT here (done in a later task).

Acceptance criteria:
- Board for the turtle layout fits a 360x560 container with tiles at least 20px wide.
- No localStorage use, no globals.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
