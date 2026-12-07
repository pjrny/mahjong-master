# Task 01: index-shell
Files: index.html, css/style.css

Create the HTML shell and base CSS.
index.html: <!doctype html>, lang en, viewport meta (width=device-width, initial-scale=1, viewport-fit=cover), theme-color #121212, `<link rel="manifest" href="manifest.json">`, `<link rel="apple-touch-icon" href="assets/icons/apple-touch-icon.png">`, `<link rel="icon" href="assets/icons/icon-192.png">`, apple-mobile-web-app-capable meta, stylesheet `css/style.css`, and `<script type="module" src="js/app.js"></script>` at end of body.
Body contains one <main id="app"> with these <section class="screen" id="..." hidden> elements: screen-home, screen-game, screen-guide, screen-races, screen-daily, screen-stats, screen-settings. Only screen-home has a simple placeholder heading "Mahjong Master" and a big button list (empty container id="home-menu"). Also a <div id="toast" role="status"></div> at the end of body.
style.css: CSS variables (--bg:#121212, --panel:#1e1e1e, --accent:#d4af37, --text:#f5f5f5, --tile:#f7f1dc, --tile-edge:#2e7d52), base reset, body dark, `.screen[hidden]{display:none}`, `.btn` (min-height 56px, rounded 16px, full width, dark panel, accent border on focus), `.btn.primary`, header bar class `.topbar`, `.no-anim *{transition:none!important;animation:none!important}`, `#toast` small fade-in message at bottom. Respect safe-area insets with env(safe-area-inset-*).

Acceptance criteria:
- index.html is valid and uses only relative URLs.
- All 7 screens exist, only home visible.
- style.css defines .btn, .btn.primary, .topbar, .screen[hidden], .no-anim, #toast.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
