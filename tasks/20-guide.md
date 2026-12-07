# Task 20: guide
Files: js/guide.js, css/style.css
Context: js/ui.js, js/storage.js

Create js/guide.js exporting `showGuide({force})`: if !force and loadState().settings.guideSeen is true do nothing. Otherwise render 5 slides into #screen-guide and showScreen('screen-guide'): (1) 'Welcome' goal: clear all tiles by matching pairs; (2) 'Free tiles' a tile is free if nothing is on top and its left or right side is open; (3) 'Matching' same tiles match, any flower matches any flower, any season any season; (4) 'Tools' undo, hint, shuffle, never unsolvable; (5) 'Ranks and bonuses' how XP, ranks, races and the four variations work. Each slide: big title, 2-3 short lines, dots indicator, Next/Back buttons (min 56px). Last slide has checkbox 'Do not show this again' (default checked) and a 'Start playing' button that saves guideSeen=true via updateState if checked, then goHome(). Use el() from ./ui.js. Add small `.slide`, `.dots`, `.dot.active` styles to css/style.css.

Acceptance criteria:
- showGuide({force:true}) always shows it (used from the home 'How to Play' button).
- Uses storage only through ./storage.js.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
