# Task 04: rng-tiles
Files: js/rng.js, js/tiles.js

js/rng.js: implement mulberry32(seed) (the standard 32-bit PRNG returning floats in [0,1)), hashString(str) (simple 32-bit string hash, e.g. FNV-1a, unsigned), shuffle(arr, rng) (Fisher-Yates on a copy, returns new array).
js/tiles.js: face ids per SPEC.md. Export constants SUITS=['dots','bamboo','char'], WINDS=['east','south','west','north'], DRAGONS=['red','green','white'].
`matchGroup(face)`: faces starting with 'flower-' return 'flower'; 'season-' return 'season'; otherwise return face.
`tilesMatch(a,b)`: true if a.uid !== b.uid and matchGroup(a.face) === matchGroup(b.face).
`buildPool(rulesetId)`: returns array of {face, red?}:
- 'classic' and 'chinese': 4 copies of each suit tile 1-9 (108), 4 of each wind (16), 4 of each dragon (12) = 136, plus flower-1..4 and season-1..4 once each = 144.
- 'riichi': the 136 tiles only, but for each suit exactly one of the four 5s has red:true (3 red fives).
- 'american': the 136 tiles plus 8 tiles of faces flower-1..4 each twice = 144.
Also export `suitOf(face)` returning 'dots'|'bamboo'|'char'|'wind'|'dragon'|'flower'|'season' and `rankOf(face)` returning the number for suit tiles else 0.

Acceptance criteria:
- buildPool('classic').length===144, riichi 136, american 144.
- Flowers all match each other, seasons all match each other, a flower never matches a season.
- rng.js and tiles.js contain no DOM code.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
