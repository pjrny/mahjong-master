# Task 35: integration-review
Files: js/app.js, index.html
Context: js/play.js, js/settings.js

Integration pass. Review js/app.js and index.html only for wiring problems and fix them: every screen id used in the JS exists in index.html; the stylesheet links for css/style.css and css/board.css exist; the script tag uses type=module; goHome and the back buttons work; the 'mm:home' event refreshes the rank bar; the home menu shows the current variation name under the title (read from loadState().settings.variation using RULESETS). Do not add features. Fix import paths and typos you can see in these two files.

Acceptance criteria:
- Imports in app.js all point at files that exist.
- No duplicated event listeners on home buttons.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
