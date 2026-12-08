# Task 40: ui-icons
Files: js/ui.js, css/style.css

Add an icon helper for the UI icon sprite.
js/ui.js: export function icon(name, label) that returns an SVG element (created with document.createElementNS('http://www.w3.org/2000/svg','svg')) with class 'icon', a <use> child whose href is './assets/icons/icons.svg#' + name, aria-hidden="true" when no label, and role="img" plus aria-label=label when label given. Also export function iconButton(name, text, onClick) returning a <button class="btn"> containing the icon and a <span> with text (aria-label = text). Valid names: icon-home, icon-continue, icon-daily, icon-time, icon-profile, icon-variations, icon-hint, icon-undo, icon-shuffle, icon-settings, icon-sound-on, icon-sound-off, icon-close, icon-back, icon-trophy, icon-streak, icon-export, icon-import, icon-help.
css/style.css: .icon { width:24px; height:24px; vertical-align:middle; color: currentColor; flex:none } ; .btn .icon { margin-right:8px }.

Acceptance criteria:
- icon() and iconButton() exported; relative sprite path.
- No icon font, no CDN.

Follow CONVENTIONS.md, SPEC.md and ASSETS.md. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response. Do not create or modify any image/SVG file.

