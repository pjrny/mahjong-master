# Task 38a: tile-render module
Files: js/tile-render.js
Context: CONVENTIONS.md, js/symbols.js, js/tiles.js, brief/tiles.md, brief/ids.md

Create the NEW file js/tile-render.js exporting spriteIdFor(face) and renderTile(tile, symbolSet, customMap). Import symbolFor from './symbols.js' and suitOf from './tiles.js' (check the Context files for the exact exported names).
spriteIdFor(face): map the GAME face id to the sprite symbol id in ./assets/tiles/tiles.svg (mapping table in brief/ids.md): dots-N -> dotN, bamboo-N -> bamN, char-N -> charN, wind-east/south/west/north -> wind_e/wind_s/wind_w/wind_n, dragon-red/green/white -> dragon_r/dragon_g/dragon_w, flower-N -> flowerN, season-N -> seasonN. Unknown face returns ''.
renderTile(tile, symbolSet, customMap): returns an HTML string for the face; tile is {face, red?}. Brief section "Symbol Swapping System" (brief/tiles.md):
- traditional: '<svg class="tile-face" aria-hidden="true" viewBox="0 0 52 64"><use href="./assets/tiles/tiles.svg#SPRITE_ID"/></svg>'. The sprite already contains the tile frame. If tile.red is true wrap in <span class="red-five">.
- letters / numbers: big centered bold text from symbolFor(face, symbolSet) plus '<span class="suit-bar suit-SUIT"></span>' where SUIT is suitOf(face).
- animals / emoji / flags: '<span class="tile-emoji">' + symbolFor(face, symbolSet) + '</span>'.
- glyphs: the text from symbolFor.
- custom: customMap[face] if non-empty, max 8 chars, '<span class="tile-custom">TEXT</span>'. Empty -> behave as traditional.

Acceptance criteria:
- spriteIdFor('bamboo-3')==='bam3', spriteIdFor('wind-east')==='wind_e', spriteIdFor('flower-2')==='flower2'.
- Sprite path is relative ./assets/....

Follow CONVENTIONS.md and the Context files (the brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
