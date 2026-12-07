# Task 24: achievements
Files: js/achievements.js
Context: js/storage.js

Create js/achievements.js exporting ACHIEVEMENTS (array of {id, name, description}) and `checkAchievements({result, state})` returning array of newly earned achievements (and saving them with updateState into state.achievements[id]=ISO date). Define 12 achievements: first-win, ten-wins, fifty-wins, no-hints-win, no-undo-win, speed-demon (win turtle under 8:00), marathon (play 25 games), flower-power (american card objective completed), dragon-slayer (chinese dragon set), dora-hunter (riichi dora pair), race-60 (20 pairs in a 60s race), rank-master (reach Master). result = {won, seconds, game, rulesetId, base}. state = loadState() snapshot. Guard against awarding twice. Also export `renderAchievements(container)` listing earned ones highlighted and others dim.

Acceptance criteria:
- checkAchievements never awards the same id twice.
- ACHIEVEMENTS.length===12.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
