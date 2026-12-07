# Task 10: engine-extras
Files: js/engine.js
Context: js/deal.js

Add to js/engine.js (keep all existing exports unchanged):
- `findHint(game)`: look through freeTiles pairs and return the first [a,b] where canMatch is true, else null. Prefer pairs whose removal does not leave the board with fewer than 2 free matching pairs if easy to compute, otherwise just the first pair. Increment nothing here.
- `getStatus(game)`: 'won' if remainingCount===0; 'stuck' if findHint returns null; else 'playing'.
- `shuffleRemaining(game, rng)`: re-deal the remaining tiles so the board is solvable again. Collect non-removed tiles' positions and faces; build a pool array from their {face, red}; call generateDeal(positions, pool, rng) from ./deal.js; replace the remaining tiles' face/red fields in place using the returned tiles (match by position order); clear game.history; increment game.shuffles.
- `hintsAllowed(game)`: number of hints left based on game.difficulty: easy Infinity, normal 5, hard 2, expert 0 (minus hintsUsed). `undoAllowed(game)`: false for expert, true otherwise.

Acceptance criteria:
- After shuffleRemaining on a fresh game the status is not 'stuck'.
- No DOM code.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
