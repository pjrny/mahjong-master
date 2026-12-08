# Task 33a: sw.js (service worker file)
Files: sw.js
Context: CONVENTIONS.md, brief/pwa.md

Write sw.js as a classic script (not a module), under 70 lines.
`const CACHE = 'mahjong-master-v2';` with a comment: bump the version whenever any cached file changes.
`const SHELL = ['./', 'index.html', 'manifest.json', 'css/style.css', 'css/board.css', 'js/app.js', 'js/ui.js', 'js/storage.js', 'js/rng.js', 'js/tiles.js', 'js/symbols.js', 'js/layouts.js', 'js/deal.js', 'js/engine.js', 'js/rulesets.js', 'js/score.js', 'js/render.js', 'js/tile-render.js', 'js/game-screen.js', 'js/results.js', 'js/play.js', 'js/cards.js', 'js/guide.js', 'js/progress.js', 'js/races.js', 'js/achievements.js', 'js/daily.js', 'js/stats.js', 'js/settings.js', 'js/settings-symbols.js', 'js/settings-data.js'];`
`const ASSETS = [` these 52 relative paths: assets/icons/icon-192.png, assets/icons/icon-512.png, assets/icons/apple-touch-icon.png, assets/icons/favicon.svg, assets/icons/icons.svg, assets/tiles/tiles.svg, assets/tiles/tile-frame.svg, assets/tiles/tile-back.svg, assets/ui/home-hero.svg, assets/ui/mascot-idle.svg, assets/ui/mascot-happy.svg, assets/ui/mascot-thinking.svg, assets/ui/variation-classic.svg, assets/ui/variation-riichi.svg, assets/ui/variation-chinese.svg, assets/ui/variation-american.svg, assets/ui/howto-1.svg, assets/ui/howto-2.svg, assets/ui/howto-3.svg, assets/ui/howto-4.svg, assets/ui/howto-5.svg, assets/ui/empty-no-games.svg, assets/ui/empty-no-daily.svg, assets/ranks/rank-novice.svg, assets/ranks/rank-student.svg, assets/ranks/rank-apprentice.svg, assets/ranks/rank-strategist.svg, assets/ranks/rank-expert.svg, assets/ranks/rank-master.svg, assets/ranks/rank-grandmaster.svg, assets/ranks/rank-legend.svg, assets/ranks/rank-mythic.svg, assets/achievements/ach-first-match.svg, assets/achievements/ach-first-win.svg, assets/achievements/ach-100-matches.svg, assets/achievements/ach-500-matches.svg, assets/achievements/ach-win-under-3min.svg, assets/achievements/ach-win-no-hints.svg, assets/achievements/ach-clear-all-variations.svg, assets/achievements/ach-streak-30.svg, assets/cards/yearly-2026.svg, assets/cards/yearly-2027.svg, assets/cards/yearly-2028.svg, assets/cards/season-spring.svg, assets/cards/season-summer.svg, assets/cards/season-halloween.svg, assets/cards/season-winter.svg, assets/backgrounds/bg-cream.svg, assets/backgrounds/bg-season-spring.svg, assets/backgrounds/bg-season-summer.svg, assets/backgrounds/bg-season-halloween.svg, assets/backgrounds/bg-season-winter.svg`];` (do NOT list assets/icons/icon-512-maskable.png).
install: event.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.concat(ASSETS))).then(() => self.skipWaiting())).
activate: delete every cache whose name starts with 'mahjong-master-' and is not CACHE, then self.clients.claim().
fetch: GET only; respond cache-first, fall back to the network and store a copy of the response; if the network fails for a navigation request return the cached 'index.html'.
All paths relative, no leading slash.

Acceptance criteria:
- sw.js caches the shell plus all 52 asset paths with cache name mahjong-master-v2.

Follow CONVENTIONS.md and the Context files (the brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
