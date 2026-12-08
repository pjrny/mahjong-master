# Task 51: sw-asset-cache
Files: sw.js

Update sw.js cache list to include EVERY asset, all relative paths, and bump the cache name to 'mahjong-master-v2'. Required asset entries (prefix each with nothing else, relative):
assets/icons/icon-192.png, assets/icons/icon-512.png, assets/icons/apple-touch-icon.png, assets/icons/favicon.svg, assets/icons/icons.svg,
assets/tiles/tiles.svg, assets/tiles/tile-frame.svg, assets/tiles/tile-back.svg,
assets/ui/home-hero.svg, assets/ui/mascot-idle.svg, assets/ui/mascot-happy.svg, assets/ui/mascot-thinking.svg, assets/ui/variation-classic.svg, assets/ui/variation-riichi.svg, assets/ui/variation-chinese.svg, assets/ui/variation-american.svg, assets/ui/howto-1.svg, assets/ui/howto-2.svg, assets/ui/howto-3.svg, assets/ui/howto-4.svg, assets/ui/howto-5.svg, assets/ui/empty-no-games.svg, assets/ui/empty-no-daily.svg,
assets/ranks/rank-novice.svg, assets/ranks/rank-student.svg, assets/ranks/rank-apprentice.svg, assets/ranks/rank-strategist.svg, assets/ranks/rank-expert.svg, assets/ranks/rank-master.svg, assets/ranks/rank-grandmaster.svg, assets/ranks/rank-legend.svg, assets/ranks/rank-mythic.svg,
assets/achievements/ach-first-match.svg, assets/achievements/ach-first-win.svg, assets/achievements/ach-100-matches.svg, assets/achievements/ach-500-matches.svg, assets/achievements/ach-win-under-3min.svg, assets/achievements/ach-win-no-hints.svg, assets/achievements/ach-clear-all-variations.svg, assets/achievements/ach-streak-30.svg,
assets/cards/yearly-2026.svg, assets/cards/yearly-2027.svg, assets/cards/yearly-2028.svg, assets/cards/season-spring.svg, assets/cards/season-summer.svg, assets/cards/season-halloween.svg, assets/cards/season-winter.svg,
assets/backgrounds/bg-cream.svg, assets/backgrounds/bg-season-spring.svg, assets/backgrounds/bg-season-summer.svg, assets/backgrounds/bg-season-halloween.svg, assets/backgrounds/bg-season-winter.svg.
Remove assets/icons/icon-512-maskable.png from the list if present. Keep the existing app-shell entries and the install/activate/fetch logic unchanged.

Acceptance criteria:
- Cache name bumped; all 52 asset paths listed; no leading slashes.

Follow CONVENTIONS.md, SPEC.md and ASSETS.md. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response. Do not create or modify any image/SVG file.

