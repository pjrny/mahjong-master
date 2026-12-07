# Task 28: symbol-settings
Files: js/settings-symbols.js
Context: js/symbols.js, js/storage.js

Create js/settings-symbols.js exporting `renderSymbolSettings(container)`: for the current variation (settings.variation) show a select of SYMBOL_SETS (./symbols.js) saved into settings.symbolSet[variation] via updateState, and a live preview row of 8 sample tiles (use a few faces) drawn with symbolFor. When 'Custom' is selected show a mapping editor: a scrollable list with one row per canonical match group (canonicalFaces()) with the face label and a text input (maxlength 3) saving to settings.customMaps[variation][face] on change; buttons 'Reset mapping' (clears map) and a warning if two faces use the same non-empty symbol. All inputs min-height 48px. Do not edit settings.js; it will be wired up later.

Acceptance criteria:
- Duplicate custom symbols produce a visible warning, not an error.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
