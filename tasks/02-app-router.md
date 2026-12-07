# Task 02: app-router
Files: js/app.js, js/ui.js
Context: index.html

Create js/ui.js exporting: `showScreen(id)` (hides all `.screen` sections, shows the one with that id, scrolls to top), `el(tag, attrs, ...children)` (small DOM builder; attrs may include `class`, `text`, and `on*` handlers), `toast(message, ms=2000)` (fills #toast and shows it with a class `show`, hides after ms), `clear(node)`.
Create js/app.js: imports from ./ui.js; on DOMContentLoaded builds the home menu inside #home-menu with buttons: Play, Timed Races, Daily Challenge, My Stats, How to Play, Settings. Each button calls showScreen with the matching screen id (screen-game, screen-races, screen-daily, screen-stats, screen-guide, screen-settings). Add a `goHome()` export in ui.js that shows screen-home. Every non-home screen gets a back button (`.btn` labelled Back) appended once at startup that calls goHome.

Acceptance criteria:
- No other globals. app.js only wires the home menu and back buttons.
- ui.js exports showScreen, el, toast, clear, goHome.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
