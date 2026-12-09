# Task 61c: timer countdown classes
Files: js/game-screen.js
Context: CONVENTIONS.md

Small change only, inside the existing updateTimer in js/game-screen.js. js/races.js already passes opts.timeLimit (seconds) to startGame; the timer currently always counts up.
Replace the body of updateTimer with:
- elapsed = Math.floor((Date.now() - currentGame.startedAt) / 1000)
- if opts.timeLimit is a number greater than 0: shown = Math.max(0, opts.timeLimit - elapsed) (countdown); timerEl.classList.toggle('warn', shown < 30); timerEl.classList.toggle('urgent', shown < 10).
- otherwise: shown = elapsed (count up, as now); remove the classes 'warn' and 'urgent' from timerEl.
- write formatTime(shown) into the '.timer-text' span inside timerEl if it exists, else into timerEl.textContent.

Acceptance criteria:
- With opts.timeLimit the timer counts down and gets class warn under 30s and urgent under 10s; without it the timer counts up unchanged.

Follow CONVENTIONS.md and the Context files. Edit only the file listed in `Files:`. Change only the lines named here, add no new features, and finish in this one response.