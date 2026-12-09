# Task 61a: timer icon markup
Files: js/game-screen.js
Context: CONVENTIONS.md, js/ui.js

Add the stopwatch icon to the timer in js/game-screen.js. Small change only:
1. Add `icon` to the existing import from './ui.js' (icon(name) returns an svg element; see js/ui.js).
2. Right after `timerEl.className = 'timer';` add: `timerEl.appendChild(icon('icon-time'));` and `const timerText = document.createElement('span'); timerText.className = 'timer-text'; timerEl.appendChild(timerText);`
3. In updateTimer, replace `timerEl.textContent = formatTime(seconds);` with `timerText.textContent = formatTime(seconds);` so the icon is not erased. Do not change anything else.

Acceptance criteria:
- The stopwatch icon appears before the timer text; the time still updates every second.

Follow CONVENTIONS.md and the Context files. Edit only the file listed in `Files:`. Change only the lines named here, add no new features, and finish in this one response.