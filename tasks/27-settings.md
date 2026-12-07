# Task 27: settings
Files: js/settings.js
Context: js/storage.js, js/rulesets.js, js/cards.js, js/guide.js

Create js/settings.js exporting `initSettings()` that builds #screen-settings (rebuild when opened): sections (1) Variation: 4 big radio-style buttons from RULESETS (./rulesets.js) with descriptions; (2) Difficulty: Easy/Normal/Hard/Expert buttons; (3) Animations toggle (sets settings.animations and toggles class `no-anim` on document.body; also export `applyAnimationSetting()` that applies it at startup); (4) For the American variation a card selector (yearly 2026/2027 and seasonal Spring/Summer/Halloween/Winter from cardList in ./cards.js) saving settings.americanCard; (5) 'Replay how-to guide' button calling showGuide({force:true}). Save every change immediately with updateState. Selected option has class `selected`.

Acceptance criteria:
- Changing variation does not lose per-variation symbol settings.
- Only storage.js touches localStorage.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
