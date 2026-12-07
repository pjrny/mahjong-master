# Task 08: deal
Files: js/deal.js
Context: js/tiles.js, js/rng.js, js/layouts.js

Implement js/deal.js exporting generateDeal(positions, pool, rng) and helper `isFreePos(placed, p)`.
Goal: return an array of tiles {uid, face, red?, x, y, z} for every position, SOLVABLE by construction (reverse play):
1. Make pairs from the pool: group pool tiles by matchGroup (from ./tiles.js), shuffle each group with shuffle(arr,rng) from ./rng.js, take consecutive items as pairs (groups all have even size). If positions.length < pool.length, shuffle the pairs and keep only positions.length/2 pairs. If more positions than pool, throw an Error.
2. Simulate play on the positions: keep a list `remaining` of positions. Repeat positions.length/2 times: compute the free positions among remaining (free = no remaining position at z+1 with |dx|<2 and |dy|<2, AND (no remaining position at same z with dx==-2 and |dy|<2 OR none with dx==+2 and |dy|<2)). Pick two distinct free positions at random using rng, record them as a removal step, delete them from remaining. If fewer than 2 free positions exist, restart the whole simulation (max 200 restarts, then throw).
3. Assign the i-th shuffled pair of faces to the i-th recorded step. Return tiles with uid = index.
Do not use the DOM.

Acceptance criteria:
- generateDeal(turtle.positions, buildPool('classic'), mulberry32(1)) returns 144 tiles; the same seed gives identical output.
- Pure module, no DOM, no Math.random.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
