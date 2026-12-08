# Task 48: card-covers
Files: js/settings.js, css/style.css
Context: js/cards.js

Card covers for the American card selector in js/settings.js. Map code card id -> cover file: yearly-2026 -> ./assets/cards/yearly-2026.svg, yearly-2027 -> ./assets/cards/yearly-2027.svg, seasonal-spring -> ./assets/cards/season-spring.svg, seasonal-summer -> ./assets/cards/season-summer.svg, seasonal-halloween -> ./assets/cards/season-halloween.svg, seasonal-winter -> ./assets/cards/season-winter.svg (yearly-2028.svg is unused). Each card option shows the cover (aspect 160x220, width about 110px) with the card name as an HTML caption BELOW the image (the images already contain a baked title, so do not overlay text on them). Selected card: gold outline.
css/style.css: .card-cover { width:110px; height:auto; display:block } ; .card-option.selected .card-cover { outline: 3px solid var(--gold, #E2A92B); border-radius: 12px }.

Acceptance criteria:
- All 6 code cards show their cover, title below image.

Follow CONVENTIONS.md, SPEC.md and ASSETS.md. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response. Do not create or modify any image/SVG file.

