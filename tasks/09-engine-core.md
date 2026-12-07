# Task 09: engine-core
Files: js/engine.js
Context: js/tiles.js, js/deal.js, js/layouts.js

Implement the core of js/engine.js (imports from ./tiles.js, ./layouts.js, ./deal.js, ./rng.js).
- `createGame({rulesetId, layoutId, seed, difficulty})`: layout=getLayout(layoutId); pool=buildPool(rulesetId); positions=trimLayout(layout.positions, pool.length) (if layout has more positions than the pool; if pool is larger, generateDeal handles it); rng=mulberry32(seed); tiles=generateDeal(positions,pool,rng). Return {tiles, history:[], startedAt:Date.now(), hintsUsed:0, undosUsed:0, shuffles:0, seed, rulesetId, layoutId, difficulty}. Tiles get removed:false.
- `isFree(game, tile)`: false if removed; false if any non-removed tile has z===tile.z+1 and |dx|<2 and |dy|<2; otherwise true if no non-removed tile at same z with |dy|<2 and x===tile.x-2, OR none with x===tile.x+2.
- `freeTiles(game)`: array of free tiles.
- `canMatch(game,a,b)`: a!==b, both free, tilesMatch(a,b).
- `removePair(game,a,b)`: if canMatch, set removed true on both, push {a:a.uid,b:b.uid} to game.history, return true; else false.
- `undo(game)`: pops history, un-removes both tiles, returns the pair or null.
- `remainingCount(game)`: number of non-removed tiles.
Leave hint, shuffle and status for the next task. The module must not touch the DOM.

Acceptance criteria:
- Right after createGame, freeTiles(game).length >= 2.
- removePair then undo restores the exact previous state.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
