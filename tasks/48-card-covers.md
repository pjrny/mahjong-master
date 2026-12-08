# Task 48: card-covers
Files: js/settings.js, css/style.css
Context: CONVENTIONS.md, js/cards.js, brief/ranks-cards.md, brief/ids.md

Brief section 4 "Yearly and Seasonal Cards": title is an HTML overlay, not baked into image. The supplied cover SVGs contain a baked title; the brief wins, so add the HTML title anyway and place it as a caption directly BELOW the cover so it does not collide with baked text.
js/settings.js American card selector: map code card id -> cover: yearly-2026 -> ./assets/cards/yearly-2026.svg, yearly-2027 -> ./assets/cards/yearly-2027.svg, seasonal-spring -> ./assets/cards/season-spring.svg, seasonal-summer -> ./assets/cards/season-summer.svg, seasonal-halloween -> ./assets/cards/season-halloween.svg, seasonal-winter -> ./assets/cards/season-winter.svg (yearly-2028.svg unused). Each option .card-option: cover <img class="card-cover" alt="" aria-hidden="true"> (aspect 160x220, width about 110px) and an HTML caption .card-caption with the card name below it. Selected option: gold outline.
css/style.css: .card-cover { width:110px; height:auto; display:block } .card-caption { text-align:center; font-weight:bold; margin-top:4px } .card-option.selected .card-cover { outline:3px solid var(--gold,#E2A92B); border-radius:12px }

Acceptance criteria:
- All 6 code cards show their cover with an HTML caption below.

Follow CONVENTIONS.md and the Context files (the brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
