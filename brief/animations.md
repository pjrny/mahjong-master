<!-- Section of ASSET-BRIEF.md (Oscar's original wording, unchanged). Master copy: ASSET-BRIEF.md -->
6. Animations - CSS Only

All durations below are maximums. Use ease-out. No JavaScript animation loops.

- Select tile: scale 1 to 1.04, 120ms, gold border fades in
- Match pair: scale 1 to 0.95 and opacity 1 to 0, 180ms, then remove
- Invalid pair: translateX 0 to -4px to 4px to 0, 200ms, shake only
- Deal new board: opacity 0 to 1 and translateY 8px to 0, 200ms, stagger 10ms per row
- Shuffle: opacity 1 to 0 to 1, 250ms total
- Undo: last pair slides back, opacity 0 to 1, 180ms
- Win board: mascot scale 0.8 to 1, 300ms, trophy badge scale 0.8 to 1
- Rank up: badge scale 1 to 1.1 to 1, gold ring pulse once, 400ms
- Tab change: opacity and translateY 12px, 150ms
- Timer warning: stopwatch scale 1 to 1.1 loop, 500ms, only when under 10 seconds
- Hint pulse: box-shadow gold pulse, 1000ms loop, stop on select

Reduced motion:
@media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }

7. 3D - Optional Only

Do not use Three.js or WebGL for the board. Fake depth with CSS.

- Tile depth: 2px bottom edge plus CSS shadow
- Card tilt: CSS transform rotateX and rotateY max 6 degrees on tap for variation cards and yearly cards
- Optional one hero 3D: if wanted, one low-poly GLB under 250KB of stacked tiles or mascot, used only on Home, loaded lazily, fallback to home-hero.svg if it fails. Do not use 3D in gameplay, Time Attack, or Daily Challenge.

Do not create GLB files unless the user explicitly asks for the hero 3D. Default is SVG only.
