# Task 21b: progress bar CSS
Files: css/style.css
EditFormat: whole

Add the rank progress-bar styles to css/style.css. Keep every existing rule. Append (do not remove or rewrite unrelated rules):

- `.xpbar` : a rounded track, height 14px, dark panel or slightly lighter than --bg, full width of its container, overflow hidden, margin above/below.
- `.xpfill` (also as `.xpbar > .xpfill`): height 100% / 14px, background var(--accent), rounded, width is set inline so do not force width:0 in a way that overrides inline styles. No transition required; if you add one it must be short and respect `.no-anim *`.
- Optional small `.xpbar-wrap` or label styles if useful; keep them simple.

Acceptance criteria:
- .xpbar and .xpfill exist, accent colour, rounded, height 14px.
- Existing CSS (buttons, screens, toast, guide, overlay, etc.) still present and unchanged in behavior.
- No leading-slash URLs, no new external fonts or CDNs.
