# Task 38: tile-render
Files: js/tile-render.js, js/render.js
Context: js/symbols.js, js/tiles.js, ASSET-BRIEF.md, ASSETS.md

Create js/tile-render.js exporting spriteIdFor(face) and renderTile(tile, symbolSet, customMap).
spriteIdFor(face): map the GAME face id to the sprite symbol id in ./assets/tiles/tiles.svg (see mapping table at top of ASSET-BRIEF.md): dots-N -> dotN, bamboo-N -> bamN, char-N -> charN, wind-east/south/west/north -> wind_e/wind_s/wind_w/wind_n, dragon-red/green/white -> dragon_r/dragon_g/dragon_w, flower-N -> flowerN, season-N -> seasonN. Unknown face returns ''.
renderTile(tile, symbolSet, customMap): returns an HTML string for the face; tile is {face, red?}. Brief section "Symbol Swapping System":
- traditional: '<svg class="tile-face" aria-hidden="true" viewBox="0 0 52 64"><use href="./assets/tiles/tiles.svg#SPRITE_ID"/></svg>'. The sprite already contains the tile frame. If tile.red is true wrap in <span class="red-five">.
- letters / numbers: big centered bold text from symbolFor(face, symbolSet) (>= 18px) plus '<span class="suit-bar suit-SUIT"></span>' where SUIT is suitOf(face) from js/tiles.js.
- animals / emoji / flags: '<span class="tile-emoji">' + symbolFor(...) + '</span>' (28px by CSS).
- glyphs: text from symbolFor.
- custom: customMap[face] if non-empty, max 8 chars, '<span class="tile-custom">TEXT</span>' (16px bold, centered, wrapped). Empty -> behave as traditional.
In js/render.js replace the line `tileEl.textContent = opts.symbolFor(tile.face);` with `tileEl.innerHTML = renderTile(tile, opts.symbolSetId || 'traditional', opts.customMap || {});` and import renderTile from './tile-render.js'. Also: tiles that are not free (isFree from ./engine.js) get class 'blocked'. Leave positions, classes and click handling unchanged.

Acceptance criteria:
- spriteIdFor('bamboo-3')==='bam3', spriteIdFor('wind-east')==='wind_e', spriteIdFor('flower-2')==='flower2'.
- render.js uses renderTile; sprite path is relative ./assets/....
- Non-free tiles have class blocked.

Follow CONVENTIONS.md, SPEC.md, ASSET-BRIEF.md and ASSETS.md (brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
