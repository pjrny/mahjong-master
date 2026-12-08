# Task 43: howto-images
Files: js/guide.js, css/style.css
Context: CONVENTIONS.md, brief/ui-art.md, brief/ids.md

Brief section 4 "How to Guide - 5 Diagrams": used in the first-time onboarding. js/guide.js: add to each of the 5 slides an illustration: slide 1 ./assets/ui/howto-1.svg ... slide 5 ./assets/ui/howto-5.svg as <img class="howto-img" src=... alt="" aria-hidden="true"> above the slide title.
The supplied images contain some baked-in text; the brief says all instructional text is HTML, so keep the existing HTML slide titles and text (do not remove them) and do not rely on image text.
css/style.css: .howto-img { display:block; width:100%; max-width:280px; height:auto; margin:8px auto 12px }

Acceptance criteria:
- 5 slides each show the matching diagram.
- Slide text remains HTML.

Follow CONVENTIONS.md and the Context files (the brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
