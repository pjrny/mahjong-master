# Task 37: palette
Files: css/style.css
Context: CONVENTIONS.md, brief/palette.md

Apply the palette across css/style.css (only this file) (see brief/palette.md).
1. In :root ADD: --cream #FFF8E7; --paper #FDF2D5; --jade #0F7A5A; --jade-dark #0A5C44; --gold #E2A92B; --gold-light #F5D67A; --ink #1A1A1A; --ink-soft #4A4A4A; --red #C93A2E; --blue #2A6CB6; --tile-face #FFFDF5.
2. Repoint the existing variables: --bg: var(--cream); --panel: var(--paper); --accent: var(--gold); --text: var(--ink); --tile: var(--tile-face); --tile-edge: #D9CFAF.
3. Replace ad-hoc colors in this file with palette variables: rgba(255,255,255,0.1) borders -> a light ink border (e.g. rgba(26,26,26,.12)); overlay rgba(0,0,0,0.8) -> rgba(26,26,26,.55); dark card shadows -> soft shadow 0 8px 32px rgba(26,26,26,.18); rgba(255,255,255,0.3) -> var(--paper). No new core colors.
4. Body: background cream, text ink, font-family system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
5. .topbar/header and .btn.primary: background var(--jade-dark), white text. .btn: background var(--paper), ink text, 1px border #D9CFAF, min-height 56px. .selected: gold border. Cards and overlays: paper background, ink text.
Keep every existing selector (other modules rely on them).

Acceptance criteria:
- Palette variables exist; --bg/--panel/--accent/--text point at them.
- No leftover dark-theme colors (#121212, #1e1e1e) in style.css.
- Header and primary buttons jade-dark with white text.

Follow CONVENTIONS.md and the Context files (the brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
