# Task 19: cards-eval
Files: js/cards.js
Context: js/rulesets.js

Add `evaluateCard(cardId, game)` to js/cards.js returning {points, completed:[objectiveId]}. Use game.meta.removedFaces (array of removed faces, filled by rulesets.js for american) and game.hintsUsed, game.startedAt, game.finishedSeconds (number or undefined), and tile data for clearSuit (all tiles of that suit have removed:true). Evaluate each objective by its type: pairsOfFace counts removedFaces entries equal to face divided by 2; pairsOfSuit uses suitOf from ./tiles.js; pairsOfGroup uses suitOf too (flower/wind/dragon); clearSuit; noHints (hintsUsed===0 and game won i.e. all removed); finishUnder (finishedSeconds <= seconds). If objective met add points*multiplier. Unknown card id returns {points:0, completed:[]}.

Acceptance criteria:
- evaluateCard('nope', {}) returns zeroes without throwing.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
