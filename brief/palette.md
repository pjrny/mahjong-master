<!-- Section of ASSET-BRIEF.md (Oscar's original wording, unchanged). Master copy: ASSET-BRIEF.md -->
Hard Constraints for the Coding Agent

- Stack: pure HTML, CSS, vanilla JavaScript. No React, no framework, no build step.
- No external CDN. No Google Fonts. No icon font. Use system fonts only.
- All graphics must work offline. Every asset in this file must be listed in sw.js cache.
- Use relative paths: ./assets/...
- Total graphics budget: under 1.5 MB for all assets combined.
- Animations: CSS transform and opacity only. No canvas particles, no video, no WebGL in core gameplay.
- Touch targets: minimum 56px height for buttons, minimum 48px for tiles on phone.
- Respect prefers-reduced-motion: all animations become instant fades.

Palette and Type

Use these CSS variables everywhere. Do not introduce new colors for core UI.

--cream: #FFF8E7
--paper: #FDF2D5
--jade: #0F7A5A
--jade-dark: #0A5C44
--gold: #E2A92B
--gold-light: #F5D67A
--ink: #1A1A1A
--ink-soft: #4A4A4A
--red: #C93A2E
--blue: #2A6CB6

- Background: cream
- Tile face: #FFFDF5
- Tile back: jade with gold pattern
- Header and primary buttons: jade-dark with white text
- Accent and selected state: gold
- Body font: system-ui, -apple-system, Segoe UI, Roboto, sans-serif
- Tile numbers and letters: bold, high contrast, minimum 18px on phone
