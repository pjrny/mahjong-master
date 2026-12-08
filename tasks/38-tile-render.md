# Task 38: tile-render
Files: js/tile-render.js, js/render.js
Context: js/symbols.js, js/tiles.js

Create js/tile-render.js exporting spriteIdFor(face) and renderTile(tile, symbolSet, customMap).
spriteIdFor(face) maps the GAME face id to the sprite symbol id in ./assets/tiles/tiles.svg using this table (see ASSETS.md): dots-N -> dotN, bamboo-N -> bamN, char-N -> charN, wind-east/south/west/north -> wind_e/wind_s/wind_w/wind_n, dragon-red/green/white -> dragon_r/dragon_g/dragon_w, flower-N -> flowerN, season-N -> seasonN. Unknown face returns ''.
renderTile(tile, symbolSet, customMap) returns an HTML string for the face (tile is {face, red?}):
- traditional: '<svg class="tile-face" aria-hidden="true" viewBox="0 0 52 64"><use href="./assets/tiles/tiles.svg#SPRITE_ID"/></svg>'. If tile.red is true add class red-five on a wrapping span.
- letters / numbers: big centered text from symbolFor(face, symbolSet) (js/symbols.js) plus a small bottom bar element .suit-bar with class suit-<suit> where suit is suitOf(face) from js/tiles.js.
- animals / emoji / flags: '<span class="tile-emoji">EMOJI</span>' with the emoji from symbolFor, font-size 28px via CSS class.
- glyphs: text from symbolFor.
- custom: the customMap entry for face (or for its match group), max 8 chars, '<span class="tile-custom">TEXT</span>' 16px bold, centered, wrapped. If empty, behave as traditional.
In js/render.js: replace the line that sets tileEl.textContent = opts.symbolFor(tile.face) with tileEl.innerHTML = renderTile(tile, opts.symbolSetId || 'traditional', opts.customMap || {}). Keep everything else in render.js unchanged (positions, classes, click handler). Import renderTile from ./tile-render.js.

Acceptance criteria:
- spriteIdFor('bamboo-3')==='bam3', spriteIdFor('wind-east')==='wind_e', spriteIdFor('flower-2')==='flower2'.
- render.js still compiles as a module and tiles render faces through renderTile.
- Uses relative ./assets path.

Follow CONVENTIONS.md, SPEC.md and ASSETS.md. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response. Do not create or modify any image/SVG file.

