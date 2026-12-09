# Task 61b: timer amber css
Files: css/style.css
Context: CONVENTIONS.md

APPEND this small block at the very END of css/style.css. Do not rewrite, reorder or delete any existing rule (the file is 374 lines; keep all of them).

/* Timer */
.timer { display: flex; align-items: center; gap: 6px; }
.timer .icon { width: 20px; height: 20px; flex: none; }
.timer.warn, .timer.urgent { color: #B26A00; }

(The pulse for .timer.urgent already exists in css/board.css; do not add another one.)

Acceptance criteria:
- The block above is at the end of css/style.css and all previous rules are unchanged.

Follow CONVENTIONS.md and the Context files. Edit only the file listed in `Files:`. Change only the lines named here, add no new features, and finish in this one response.