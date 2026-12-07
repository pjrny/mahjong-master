# Task 26: stats-page
Files: js/stats.js, css/style.css
Context: js/storage.js, js/rulesets.js, js/progress.js, js/achievements.js

Create js/stats.js exporting `initStats()` building #screen-stats (call it each time the screen opens): the rank bar (renderRankBar from ./progress.js), total games and wins, win rate, total time played, then a card per variation (classic, riichi, chinese, american; names from RULESETS) showing played, wins, win %, best score, best time on turtle, best race pairs for each of 60/180/300/600. Below, the achievements list via renderAchievements from ./achievements.js. Add `.statgrid` styles in css/style.css (two columns, small panels).

Acceptance criteria:
- Works with a brand new empty state (no NaN or undefined text).

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
