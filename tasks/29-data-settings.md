# Task 29: data-settings
Files: js/settings-data.js
Context: js/storage.js, js/ui.js

Create js/settings-data.js exporting `renderDataSettings(container)` with three controls: 'Export my data' (builds a Blob from exportJson() of ./storage.js and triggers a download of mahjong-master-backup.json via a temporary <a download>), 'Import data' (a file input accepting .json, reads text with FileReader, calls importJson, toasts result, reloads the page on success), and 'Reset everything' (asks window.confirm twice, calls resetState, reloads). Use el() and toast() from ./ui.js. Do not edit settings.js.

Acceptance criteria:
- Import errors are shown as a toast, never thrown.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
