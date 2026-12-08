# Task 45: daily-empty-streak
Files: js/daily.js, css/style.css
Context: CONVENTIONS.md, js/ui.js, brief/ui-art.md, brief/ids.md

js/daily.js initDaily:
1. If today's daily challenge is not completed, show <img class="empty-art" src="./assets/ui/empty-no-daily.svg" alt="" aria-hidden="true"> (max-width 200px) above the Play button; if completed show nothing extra.
2. Streak (brief "Progress UI"): replace the plain 'Current streak: N' text with the flame icon from ./ui.js (icon('icon-streak')) followed by the HTML text 'N day streak'. Keep streak logic unchanged.
css/style.css: .empty-art { display:block; width:100%; max-width:200px; margin:8px auto } .mascot { width:96px; height:96px; display:block; margin:0 auto 8px } .streak { display:flex; align-items:center; gap:6px; font-weight:bold }

Acceptance criteria:
- Daily empty art only when not completed.
- Streak shows flame icon plus 'N day streak'.

Follow CONVENTIONS.md and the Context files (the brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
