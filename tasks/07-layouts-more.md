# Task 07: layouts-more
Files: js/layouts.js

Add three more layouts to LAYOUTS in js/layouts.js using the same rows(z, spans) helper (do not change turtle or existing exports). Each must have an EVEN number of tiles and every tile above z=0 must sit fully over tiles below (supported).
- 'easy-rows' (level 'easy'): z0 only, 5 rows x 8 columns (cols 0..7) = 40 tiles.
- 'pyramid' (level 'easy'): z0 rows 0..3 columns 0..7 (32), z1 rows 1..2 columns 2..5 (8), z2 row 1.5 i.e. y=3, columns 3..4 i.e. x=6 and x=8 (2) = 42 tiles.
- 'fortress' (level 'hard'): z0 rows 0..6, columns 0..9, skipping the inner hole rows 2..4 columns 3..6 (70-12 = 58 tiles); z1 rows 1..5, columns 1..8, skipping the same hole (40-12 = 28 tiles). Total 86. Build it with loops and a skip test.
Also export `isLayoutValid(positions)` returning true when count is even, no duplicate (x,y,z), and every z>0 tile has at least one tile at z-1 within |dx|<2 and |dy|<2.

Acceptance criteria:
- All LAYOUTS pass isLayoutValid.
- Level values are only 'easy','normal','hard' (turtle normal).

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
