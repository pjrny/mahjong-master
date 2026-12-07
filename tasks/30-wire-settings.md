# Task 30: wire-settings
Files: js/settings.js, js/app.js
Context: js/ui.js

Wire things together. In js/settings.js import renderSymbolSettings from ./settings-symbols.js and renderDataSettings from ./settings-data.js and append them as extra sections at the end of the settings screen (after the guide button). In js/app.js: import initRaces, initDaily, initStats, initSettings, applyAnimationSetting, showGuide from their modules; call applyAnimationSetting() at startup; make the home menu buttons call the matching init function BEFORE showScreen (races -> initRaces, daily -> initDaily, stats -> initStats, settings -> initSettings, guide -> showGuide({force:true})); at startup call showGuide({force:false}) so first-time users see the guide first. Keep the Play button and the 'mm:home' rank bar refresh.

Acceptance criteria:
- Every home menu button opens a populated screen.
- No console errors on startup.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
