# Task 52: animations-css
Files: css/style.css, css/board.css
Context: ASSET-BRIEF.md, ASSETS.md

Brief section 6 "Animations - CSS Only". Add keyframes and classes (transform/opacity only, ease-out, no JS animation loops):
- Match pair: .tile.removing -> scale 1 to .95 and opacity 1 to 0 in 180ms (replace the old scale-to-0 animation).
- Invalid pair: @keyframes shake translateX 0, -4px, 4px, 0 over 200ms; class .tile.invalid.
- Deal new board: @keyframes dealIn opacity 0->1 and translateY 8px->0, 200ms; class .tile.deal; per-row stagger via CSS variable --row-delay (10ms per row) using animation-delay: var(--row-delay, 0ms).
- Shuffle: @keyframes shuffleFade opacity 1->0->1, 250ms total; class .board.shuffling.
- Undo: @keyframes undoBack opacity 0->1, 180ms; class .tile.undo.
- Win: @keyframes popIn scale .8->1, 300ms; classes .mascot.win-pop and .trophy-badge.
- Rank up: @keyframes rankPulse scale 1 -> 1.1 -> 1 with gold ring pulse, 400ms; class .rank-badge.rank-up.
- Tab/screen change: @keyframes screenIn opacity 0->1 and translateY 12px->0, 150ms; class .screen.enter.
- Timer warning: @keyframes timerPulse scale 1 -> 1.1 -> 1, 500ms loop; class .timer.urgent.
- Reduced motion at end of css/style.css: @media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }

Acceptance criteria:
- All listed keyframes/classes exist with the brief's durations.
- Reduced-motion rule present.

Follow CONVENTIONS.md, SPEC.md, ASSET-BRIEF.md and ASSETS.md (brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
