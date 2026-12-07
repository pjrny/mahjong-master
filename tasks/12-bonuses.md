# Task 12: bonuses
Files: js/rulesets.js
Context: js/engine.js

Add to js/rulesets.js `onPairRemoved(rulesetId, game, a, b)` returning {bonus:number, events:[string]} based on the removed tiles a,b (both with .face and optional .red). Keep game.bonusScore running total: add bonus to game.bonusScore (init 0 if undefined).
- classic: always {bonus:0, events:[]}.
- riichi: +50 if a.face equals game.meta.dora (event 'Dora pair'); +100 for each tile with .red (event 'Red five').
- chinese: +20 if pair is flower or season (event 'Flower pair' / 'Season pair'); +40 if pair faces equal wind-east (event 'Round wind'); track game.meta.dragonCounts[face] incremented by 2 for dragon faces and when it reaches 4 add +120 (event 'Dragon set').
- american: +20 if flower pair; also store removed faces in game.meta.removedFaces array (push a.face and b.face) for card evaluation in cards.js. Return bonus 0 otherwise.
Do not touch the DOM.

Acceptance criteria:
- Dragon set bonus fires exactly once per dragon color.
- Functions are pure aside from updating game.meta and game.bonusScore.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
