# Task 49: seasonal-banner
Files: js/app.js, css/style.css
Context: js/storage.js

Seasonal header banner and splash background.
js/app.js: add function applySeasonBanner() that reads settings.americanCard (and settings.variation) via loadState; if variation is 'american' and the selected card is seasonal-spring/summer/halloween/winter, set on document.body a CSS custom property --banner-img to url('./assets/backgrounds/bg-season-SEASON.svg'); otherwise set it to url('./assets/backgrounds/bg-cream.svg'). Apply it to a header banner element: add <div class="season-banner" aria-hidden="true"></div> at the top of #screen-home if missing. Call applySeasonBanner at startup and on 'mm:home'.
css/style.css: .season-banner { width:100%; height:80px; background-image: var(--banner-img); background-size: cover; background-position:center; background-repeat: repeat-x } . Use bg-cream for splash/loading only if a loading element exists; do not add one.

Acceptance criteria:
- Banner is 80px tall, full width, never full screen.
- Seasonal art only when an American seasonal card is selected.

Follow CONVENTIONS.md, SPEC.md and ASSETS.md. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response. Do not create or modify any image/SVG file.

