# Task 42: home-hero-variations
Files: js/app.js, js/settings.js
Context: js/ui.js

Add Oscar's illustrations.
js/app.js refreshHome: insert once at the very top of #screen-home (before the rank bar) an <img class="home-hero" src="./assets/ui/home-hero.svg" alt="" aria-hidden="true"> with max-width 320px, width 100%, centered. Do not duplicate it on repeated refreshHome calls (check if it already exists).
js/settings.js variation section: each of the 4 variation buttons/cards shows <img class="variation-art" src="./assets/ui/variation-VARIATIONID.svg" alt="" aria-hidden="true"> (ids classic, riichi, chinese, american) above/beside the name and description, 120x80 aspect kept.
Add small CSS in the same files? No: only edit the listed files; if CSS is needed use inline style attributes minimally (max-width, display:block, margin:auto).

Acceptance criteria:
- home-hero appears once on Home.
- 4 variation cards show their own illustration.

Follow CONVENTIONS.md, SPEC.md and ASSETS.md. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response. Do not create or modify any image/SVG file.

