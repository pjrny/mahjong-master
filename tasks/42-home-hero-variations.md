# Task 42: home-hero-variations
Files: js/app.js, js/settings.js
Context: CONVENTIONS.md, brief/ui-art.md, brief/ids.md

Add Oscar's illustrations (brief section 4).
js/app.js refreshHome: insert once at the very top of #screen-home an <img class="home-hero" src="./assets/ui/home-hero.svg" alt="" aria-hidden="true"> (max-width 320px, width 100%, display block, margin auto). Never duplicate it on repeated refreshHome calls.
js/settings.js variation section: each of the 4 variation buttons shows <img class="variation-art" src="./assets/ui/variation-ID.svg" alt="" aria-hidden="true"> (ID = classic, riichi, chinese, american), 120x80 aspect kept, next to the name and description.
Style with inline styles minimally; do not edit CSS files here.

Acceptance criteria:
- home-hero appears once at top of Home.
- 4 variation cards show their own illustration; decorative images aria-hidden.

Follow CONVENTIONS.md and the Context files (the brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
