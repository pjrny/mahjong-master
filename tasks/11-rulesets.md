# Task 11: rulesets
Files: js/rulesets.js
Context: js/tiles.js, js/engine.js

Implement js/rulesets.js. Export RULESETS = {classic, riichi, chinese, american} each {id, name, description (one friendly sentence), poolSize (144,136,144,144)}, getRuleset(id) (fallback classic), `RULESET_IDS` array.
Also export `setupRuleset(rulesetId, game, rng)` which attaches `game.meta` : for riichi pick a dora indicator face from the tiles in the game (random using rng) and set meta.indicator=face and meta.dora = next face in sequence (rank+1 wrapping 9->1 for suits; winds east->south->west->north->east; dragons red->green->white->red); for chinese meta.roundWind='east'; for others meta = {}.
Leave onPairRemoved for the next task. Use helpers from ./tiles.js (suitOf, rankOf).

Acceptance criteria:
- getRuleset('nope').id==='classic'.
- Riichi meta has indicator and dora faces that exist in the game.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
