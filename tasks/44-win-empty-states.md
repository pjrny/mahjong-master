# Task 44: win-empty-states
Files: js/results.js, js/stats.js
Context: CONVENTIONS.md, brief/ui-art.md, brief/ids.md

Brief section 4 (Empty States, Mascot).
js/results.js showResults: when the game was won show <img class="mascot" src="./assets/ui/mascot-happy.svg" alt="" aria-hidden="true"> above the heading (about 96px); when not won show ./assets/ui/mascot-thinking.svg.
js/stats.js initStats: if the player has played 0 games in total, show <img class="empty-art" src="./assets/ui/empty-no-games.svg" alt="" aria-hidden="true"> plus an HTML line 'No games yet - tap Play' (the image has baked text; the HTML line is the real text).

Acceptance criteria:
- Win screen shows mascot-happy; not-won shows mascot-thinking.
- Stats empty state shows empty-no-games with HTML text.

Follow CONVENTIONS.md and the Context files (the brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
