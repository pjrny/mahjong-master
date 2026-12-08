# Task 37: palette-tile-states
Files: css/style.css, css/board.css
Context: index.html

Switch the app from the dark theme to Oscar's cream palette and add the tile state styles.
css/style.css: in :root ADD the palette variables from ASSETS.md (--cream #FFF8E7, --paper #FDF2D5, --jade #0F7A5A, --jade-dark #0A5C44, --gold #E2A92B, --gold-light #F5D67A, --ink #1A1A1A, --ink-soft #4A4A4A, --red #C93A2E, --blue #2A6CB6, --tile-face #FFFDF5). Then point the existing variables at them so nothing breaks: --bg: var(--cream); --panel: var(--paper); --accent: var(--gold); --text: var(--ink); --tile: var(--tile-face); --tile-edge: #D9CFAF. Body background cream, text ink, font-family system-ui, -apple-system, "Segoe UI", Roboto, sans-serif. Header/.topbar and .btn.primary: background jade-dark, white text. .btn: paper background, ink text, 1px border #D9CFAF, min-height 56px. Selected option (.selected) uses gold border. Cards/overlays: paper background, ink text.
css/board.css: .tile face var(--tile-face), border 1px solid #D9CFAF, border-radius 10px, box-shadow 0 2px 4px rgba(0,0,0,.15) (no baked shadows). .tile.selected: 2px solid var(--gold) border, transform translateY(-2px) scale(1.04). .tile.blocked: opacity .4, filter grayscale(20%), cursor default. .tile.hint: gold box-shadow pulse keyframes, 1s loop; add .board.no-hints .tile.hint { animation:none; box-shadow:none } for Expert. .tile.removing / matched: scale 1 to .95 and opacity 1 to 0, 180ms. Add the reduced-motion rule at the end of css/style.css: @media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }.
Keep all existing selectors that other modules rely on.

Acceptance criteria:
- Palette variables exist and existing --bg/--panel/--accent/--text point to them.
- Tile states selected/blocked/hint/removing styled as above.
- Reduced-motion rule present.

Follow CONVENTIONS.md, SPEC.md and ASSETS.md. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response. Do not create or modify any image/SVG file.

