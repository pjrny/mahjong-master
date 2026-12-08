# Task 33b: register the service worker
Files: js/app.js
Context: CONVENTIONS.md

At the very end of js/app.js add: if ('serviceWorker' in navigator) { window.addEventListener('load', () => { try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {} }); }
Do not change anything else in the file.

Acceptance criteria:
- js/app.js registers 'sw.js' (relative path) on window load inside try/catch.

Follow CONVENTIONS.md. Edit only the file listed in `Files:`. Finish in this one response.
