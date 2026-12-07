# Task 31: wire-achievements
Files: js/play.js
Context: js/achievements.js, js/cards.js

In js/play.js after stats are updated in onFinish, call checkAchievements({result, state: loadState()}) from ./achievements.js and toast the first newly earned achievement as 'Achievement: <name>'. For American games also set game.finishedSeconds = seconds before calling evaluateCard(settings.americanCard, game) from ./cards.js, and add its points to game.bonusScore before showing results. Keep other behaviour.

Acceptance criteria:
- play.js still under about 150 lines.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
