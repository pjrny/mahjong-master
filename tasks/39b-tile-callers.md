# Task 39b: pass symbol set to renderBoard
Files: js/game-screen.js
Context: CONVENTIONS.md, js/render.js, brief/spec-contracts.md

In js/game-screen.js, wherever renderBoard(...) is called, also pass symbolSetId: opts.symbolSetId and customMap: opts.customMap in its options (use the same variable the function already uses for symbolFor). When the difficulty is 'expert' add class 'no-hints' to the board container element.

Acceptance criteria:
- Symbol set and custom map reach renderBoard.
- Expert mode adds no-hints.

Follow CONVENTIONS.md and the Context files (the brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
