# Task 06: layouts-turtle
Files: js/layouts.js

Create js/layouts.js with exports LAYOUTS, getLayout(id), trimLayout(positions, n). Build positions programmatically with a helper `rows(z, spans)` where a span is [row, colStart, colEnd] and each tile is at x=2*col, y=2*row, z.
Layout 'turtle' (level 'normal', 144 tiles):
- z0 spans (row,colStart,colEnd): [0,0,11],[1,2,9],[2,1,10],[3,0,11],[4,0,11],[5,1,10],[6,2,9],[7,0,11] = 84 tiles, plus 3 extra z0 tiles at [x=-2,y=7],[x=24,y=7],[x=26,y=7].
- z1: rows 1..6, columns 3..8 (36 tiles).
- z2: rows 2..5, columns 4..7 (16 tiles).
- z3: rows 3..4, columns 5..6 (4 tiles).
- z4: one tile at x=11, y=7.
Total must be 144. Coordinates are half-tile units (a tile covers 2x2 units, so neighbours in a row are 2 apart).
`getLayout(id)` returns the layout object or the first layout. `trimLayout(positions, n)`: if positions.length <= n return a copy; else return a copy sorted by z ascending then y then x, sliced to the first n (removes top-most tiles first, so support stays valid).
Add only the turtle layout in this task; the LAYOUTS array has the shape {id, name, level, positions}.

Acceptance criteria:
- LAYOUTS[0].positions.length === 144.
- No two positions share the same (x,y,z).
- trimLayout(turtle.positions,136).length===136.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
