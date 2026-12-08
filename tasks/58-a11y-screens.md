# Task 58: a11y-screens
Files: js/game-screen.js, js/guide.js
Context: CONVENTIONS.md, js/ui.js, brief/a11y.md, brief/spec-contracts.md

Brief section 8.
js/game-screen.js: Undo/Hint/Shuffle/Menu buttons have aria-label; each tile button gets aria-label describing its face (traditional symbol text or face id) and aria-pressed for selected; blocked tiles aria-disabled="true".
js/guide.js: howto images aria-hidden="true"; slide text stays HTML; dots indicator aria-hidden.

Acceptance criteria:
- Tiles and tool buttons have accessible names; decorative images hidden.

Follow CONVENTIONS.md and the Context files (the brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
