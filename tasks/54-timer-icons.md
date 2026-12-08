# Task 54: timer-icons
Files: js/game-screen.js, css/style.css
Context: js/ui.js, ASSET-BRIEF.md, ASSETS.md

Brief "Progress UI": Timer: stopwatch icon, turns amber under 30 seconds left. Brief animations: timer warning pulse only when under 10 seconds.
The normal game timer counts UP (elapsed). Timed races count DOWN. Add an optional opts.timeLimit (seconds) to startGame in js/game-screen.js: when set, the timer shows remaining time = max(0, timeLimit - elapsed); otherwise it shows elapsed as now.
Put the stopwatch icon (icon('icon-time') from ./ui.js) before the timer text inside .timer.
Classes on .timer: 'warn' when a countdown has less than 30 seconds left; 'urgent' when less than 10 seconds left.
css/style.css: .timer { display:flex; align-items:center; gap:6px } .timer.warn, .timer.urgent { color: #B26A00 } (amber, status color only)

Acceptance criteria:
- Stopwatch icon shown by timer.
- Countdown turns amber under 30s and pulses under 10s; elapsed mode unchanged.

Follow CONVENTIONS.md, SPEC.md, ASSET-BRIEF.md and ASSETS.md (brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
