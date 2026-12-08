# Task 56: card-tilt
Files: js/settings.js, css/style.css
Context: ASSET-BRIEF.md, ASSETS.md

Brief section 7: Card tilt: CSS transform rotateX and rotateY max 6 degrees on tap for variation cards and yearly cards. No 3D libraries, no GLB.
js/settings.js: on pointerdown of a variation button or American card option add class 'tilt' and set CSS variables --tilt-x / --tilt-y (between -6deg and 6deg, based on where inside the element the tap is: left half negative rotateY, top half positive rotateX); on pointerup/pointerleave/pointercancel remove 'tilt'.
css/style.css: containers of those cards get perspective: 600px. .tilt { transform: rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg)); transition: transform 150ms ease-out }

Acceptance criteria:
- Tap tilts variation/yearly cards at most 6 degrees; released on pointer up.
- CSS only.

Follow CONVENTIONS.md, SPEC.md, ASSET-BRIEF.md and ASSETS.md (brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
