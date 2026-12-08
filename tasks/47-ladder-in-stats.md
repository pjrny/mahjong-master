# Task 47: ladder-achievements
Files: js/stats.js, js/achievements.js
Context: CONVENTIONS.md, js/progress.js, brief/ranks-cards.md, brief/ids.md

js/stats.js: in initStats add the rank ladder by calling renderRankLadder(container) from ./progress.js below the rank bar.
js/achievements.js renderAchievements: show a badge image for each achievement (brief: Achievement Badges) using this map: first-win -> ach-first-win.svg, ten-wins -> ach-100-matches.svg, fifty-wins -> ach-500-matches.svg, no-hints-win -> ach-win-no-hints.svg, speed-demon -> ach-win-under-3min.svg, race-60 -> ach-streak-30.svg, every other id -> ach-first-match.svg. Path './assets/achievements/<file>'. Put <img class="ach-badge" alt="" aria-hidden="true"> (48x48) before the achievement name; locked achievements: image opacity .4 and grayscale. Do not change achievement ids or logic.

Acceptance criteria:
- Rank ladder visible on stats page.
- Every achievement row shows a badge.

Follow CONVENTIONS.md and the Context files (the brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
