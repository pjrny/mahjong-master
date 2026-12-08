<!-- Section of ASSET-BRIEF.md (Oscar's original wording, unchanged). Master copy: ASSET-BRIEF.md -->
File Tree to Create

assets/
icons/
icon-192.png
icon-512.png
apple-touch-icon.png
favicon.svg
icons.svg
tiles/
tiles.svg
tile-back.svg
tile-frame.svg
ui/
mascot-idle.svg
mascot-happy.svg
mascot-thinking.svg
home-hero.svg
variation-classic.svg
variation-riichi.svg
variation-chinese.svg
variation-american.svg
howto-1.svg
howto-2.svg
howto-3.svg
howto-4.svg
howto-5.svg
empty-no-games.svg
empty-no-daily.svg
ranks/
rank-novice.svg
rank-student.svg
rank-apprentice.svg
rank-strategist.svg
rank-expert.svg
rank-master.svg
rank-grandmaster.svg
rank-legend.svg
rank-mythic.svg
achievements/
ach-first-match.svg
ach-first-win.svg
ach-100-matches.svg
ach-500-matches.svg
ach-win-under-3min.svg
ach-win-no-hints.svg
ach-clear-all-variations.svg
ach-streak-30.svg
cards/
yearly-2026.svg
yearly-2027.svg
yearly-2028.svg
season-spring.svg
season-summer.svg
season-halloween.svg
season-winter.svg
backgrounds/
bg-cream.svg
bg-season-spring.svg
bg-season-summer.svg
bg-season-halloween.svg
bg-season-winter.svg

1. App Install Graphics

icon-192.png

- Size: 192x192 PNG
- Background: jade-dark, full bleed
- Foreground: one centered gold tile with Mahjong glyph, centered with 20px padding on all sides
- No text, no small details that disappear at small size

icon-512.png

- Size: 512x512 PNG
- Same art as 192, with extra padding for maskable use: keep glyph inside central 80 percent safe zone
- Use for manifest icons: 512x512 purpose any maskable, and 192x192 purpose any

apple-touch-icon.png

- Size: 180x180 PNG
- Same art, no transparency, rounded corners handled by iOS

favicon.svg

- Simple tile glyph: cream rounded rectangle, jade border, gold Mahjong glyph in center
- ViewBox 0 0 64 64

Splash Background

- File: backgrounds/bg-cream.svg
- Flat cream background with very faint tile pattern at 6 percent opacity
- Used for PWA splash and initial loading state

9. Service Worker Cache List

Add every file in this brief to sw.js CACHE. If a file is not in cache, the PWA will fail offline. Use relative paths.
