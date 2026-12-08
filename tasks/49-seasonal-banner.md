# Task 49: seasonal-banner
Files: js/app.js, css/style.css
Context: CONVENTIONS.md, js/storage.js, brief/ui-art.md, brief/ids.md

Brief section 4 "Seasonal Backgrounds": thin header banner, 100% width, 80px height, not full screen. Splash background: bg-cream.
js/app.js: add function applySeasonBanner() that reads settings via loadState(); if settings.variation === 'american' and settings.americanCard is seasonal-spring/summer/halloween/winter set CSS variable --banner-img on document.body to url('./assets/backgrounds/bg-season-SEASON.svg'); otherwise url('./assets/backgrounds/bg-cream.svg'). Ensure <div class="season-banner" aria-hidden="true"></div> exists at the top of #screen-home. Call at startup and on 'mm:home'.
css/style.css: .season-banner { width:100%; height:80px; background-image: var(--banner-img); background-size: cover; background-position:center }

Acceptance criteria:
- Banner 80px tall, full width.
- Seasonal art only when an American seasonal card is selected; bg-cream otherwise.

Follow CONVENTIONS.md and the Context files (the brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
