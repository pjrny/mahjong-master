# Task 38b: wire tile-render into render.js
Files: js/render.js
Context: CONVENTIONS.md, js/tile-render.js, js/engine.js

In js/render.js import { renderTile } from './tile-render.js' and replace the line `tileEl.textContent = opts.symbolFor(tile.face);` with `tileEl.innerHTML = renderTile(tile, opts.symbolSetId || 'traditional', opts.customMap || {});`. Also: tiles that are not free (use isFree from './engine.js'; check its signature in js/engine.js) get class 'blocked'. Leave positions, classes and click handling unchanged.

Acceptance criteria:
- render.js uses renderTile; non-free tiles have class blocked.

Follow CONVENTIONS.md and the Context files (the brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
