# Task 16: results-overlay
Files: js/results.js, css/style.css
Context: js/score.js

Create js/results.js exporting `showResults({container, result, rulesetName, onAgain, onHome})`. It renders into container (a div appended inside #screen-game) a full-screen overlay card (`.overlay`) with: heading 'You cleared the board!' or 'Game over', time (formatTime), baseScore, bonusScore (result.game.bonusScore || 0), total, and breakdown lines; two big buttons 'Play again' (onAgain) and 'Home' (onHome). Returns a function that removes the overlay.
In css/style.css add `.overlay` (fixed inset 0, dark translucent background, centered card, fade-in 200ms) and `.card` styles.

Acceptance criteria:
- Overlay closes by calling the returned function.
- No localStorage.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
