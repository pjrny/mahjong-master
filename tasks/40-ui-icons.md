# Task 40: ui-icons
Files: js/ui.js, css/style.css
Context: ASSET-BRIEF.md, ASSETS.md

Add an icon helper for the UI icon sprite (brief section 3).
js/ui.js: export function icon(name, label) returning an <svg> element (document.createElementNS('http://www.w3.org/2000/svg','svg')) class 'icon', containing <use href="./assets/icons/icons.svg#NAME">. If label is given: role="img" and aria-label=label; otherwise aria-hidden="true". Export function iconButton(name, text, onClick) returning <button class="btn"> with the icon plus <span> text; aria-label = text.
Valid names: icon-home, icon-continue, icon-daily, icon-time, icon-profile, icon-variations, icon-hint, icon-undo, icon-shuffle, icon-settings, icon-sound-on, icon-sound-off, icon-close, icon-back, icon-trophy, icon-streak, icon-export, icon-import, icon-help.
css/style.css: .icon { width:24px; height:24px; vertical-align:middle; color:currentColor; flex:none } .btn .icon { margin-right:8px }.

Acceptance criteria:
- icon() and iconButton() exported, relative sprite path, aria handled.
- No icon font, no CDN.

Follow CONVENTIONS.md, SPEC.md, ASSET-BRIEF.md and ASSETS.md (brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
