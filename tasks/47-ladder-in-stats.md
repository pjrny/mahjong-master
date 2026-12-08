# Task 47: ladder-in-stats
Files: js/stats.js, js/achievements.js
Context: js/progress.js

js/stats.js: in initStats add the rank ladder by calling renderRankLadder(container) from ./progress.js below the rank bar.
js/achievements.js renderAchievements: show a badge image for each achievement using this map (see ASSETS.md): first-win -> ach-first-win.svg, ten-wins -> ach-100-matches.svg, fifty-wins -> ach-500-matches.svg, no-hints-win -> ach-win-no-hints.svg, speed-demon -> ach-win-under-3min.svg, race-60 -> ach-streak-30.svg, all other ids -> ach-first-match.svg. Path './assets/achievements/<file>'. Put the <img class="ach-badge" alt="" aria-hidden="true"> (48x48) before the achievement name; locked achievements: img style opacity .4 and grayscale. Do not change achievement ids or logic.

Acceptance criteria:
- Every achievement row shows a badge.
- Rank ladder visible on stats page.

Follow CONVENTIONS.md, SPEC.md and ASSETS.md. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response. Do not create or modify any image/SVG file.

