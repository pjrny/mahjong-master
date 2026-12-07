# Task 05: symbols
Files: js/symbols.js
Context: js/tiles.js

Implement js/symbols.js per SPEC.md. Export SYMBOL_SETS with ids and labels: traditional ('Traditional'), glyphs ('Mahjong glyphs'), letters ('Letters'), numbers ('Numbers'), animals ('Animals'), emoji ('Emoji'), flags ('Flags'), custom ('Custom').
`symbolFor(face, setId, customMap)` returns a short string (max 3 chars) for any face id:
- traditional: suit tiles as rank + suit char: dots '筒', bamboo '索', char '萬' (example '5筒'); winds 東 南 西 北; dragons 中 發 白; flowers '花1'..'花4'; seasons '季1'..'季4'.
- glyphs: Unicode mahjong tiles via String.fromCodePoint: East 0x1F000, South 0x1F001, West 0x1F002, North 0x1F003, Red 0x1F004, Green 0x1F005, White 0x1F006, characters 0x1F007+(rank-1), bamboo 0x1F010+(rank-1), dots 0x1F019+(rank-1), seasons 0x1F022+(n-1), flowers 0x1F026+(n-1).
- letters: assign each distinct matchGroup a letter or letter pair from a fixed list built in order of a canonical face list (use A-Z then a-z; 34 suit/honor faces + flower + season = 36 groups).
- numbers: the same canonical order mapped to 1..36.
- animals, emoji, flags: define fixed arrays of 36 distinct emoji each (animals: animal emoji; emoji: assorted fruit/objects emoji; flags: 36 country flag emoji) indexed by the canonical order.
- custom: customMap[face] if a non-empty string, else fall back to traditional.
Export `canonicalFaces()` returning the ordered list of 36 match-group ids: dots-1..9, bamboo-1..9, char-1..9, wind-east/south/west/north, dragon-red/green/white, flower, season. Flower faces use the 'flower' group symbol, seasons the 'season' group symbol.

Acceptance criteria:
- symbolFor never returns an empty string.
- Every face from buildPool('classic') gets a symbol in every set.
- Exports SYMBOL_SETS, symbolFor, canonicalFaces.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
