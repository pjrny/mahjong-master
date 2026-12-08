<!--
SUPPLIED FILES AND DEVIATIONS (note added by the manager; the brief below is Oscar's original, verbatim)

Rule: THE BRIEF WINS OVER IMAGE CONTENT. Oscar's supplied art is used wherever it fits, but if a supplied
image conflicts with this brief, follow the brief in code. Do not redraw or edit any image. Do not rely on text
baked into an image: add the text as HTML wherever the brief says the text is HTML.

Supplied files (52, all present under assets/, total about 54 KB):
  icons/        icon-192.png, icon-512.png, apple-touch-icon.png, favicon.svg, icons.svg (19 symbols)
  tiles/        tiles.svg (42 symbols), tile-back.svg, tile-frame.svg
  ui/           mascot-idle, mascot-happy, mascot-thinking, home-hero, variation-classic, variation-riichi,
                variation-chinese, variation-american, howto-1..5, empty-no-games, empty-no-daily (.svg)
  ranks/        rank-{novice,student,apprentice,strategist,expert,master,grandmaster,legend,mythic}.svg
  achievements/ ach-{first-match,first-win,100-matches,500-matches,win-under-3min,win-no-hints,clear-all-variations,streak-30}.svg
  cards/        yearly-2026, yearly-2027, yearly-2028, season-spring, season-summer, season-halloween, season-winter (.svg)
  backgrounds/  bg-cream, bg-season-spring, bg-season-summer, bg-season-halloween, bg-season-winter (.svg)
  (There is no separate icon-512-maskable.png; use icon-512.png with purpose "any maskable".)

Known deviations of the supplied images from the brief (brief wins):
  - howto-1..5, home-hero, empty-no-games, empty-no-daily and all card covers contain baked-in text.
    Instructional text, captions and card titles must be HTML (overlay or directly under the image).
  - Many faces/illustrations are simple emoji or text placeholders (e.g. bamboo 2-9 are plain rectangles).
  - Card covers already show a baked title; add the HTML title anyway, placed so it does not collide badly
    (directly below the cover is acceptable when an overlay would overlap the baked text).

Tile id mapping (game face id in js/tiles.js -> sprite symbol id in assets/tiles/tiles.svg):
  dots-1..9      -> dot1..dot9
  bamboo-1..9    -> bam1..bam9
  char-1..9      -> char1..char9
  wind-east/south/west/north   -> wind_e/wind_s/wind_w/wind_n
  dragon-red/green/white       -> dragon_r/dragon_g/dragon_w
  flower-1..4    -> flower1..flower4
  season-1..4    -> season1..season4
  Riichi red fives (red: true): no separate sprite; use the normal 5 and add CSS class red-five.

Rank mapping: code has 10 ranks (adds "Adept" between Apprentice and Strategist); art has 9 badges. Adept uses rank-apprentice.svg.
Achievement mapping (code id -> badge file):
  first-win -> ach-first-win.svg; ten-wins -> ach-100-matches.svg; fifty-wins -> ach-500-matches.svg;
  no-hints-win -> ach-win-no-hints.svg; speed-demon -> ach-win-under-3min.svg; race-60 -> ach-streak-30.svg;
  no-undo-win, marathon, flower-power, dragon-slayer, dora-hunter, rank-master -> ach-first-match.svg (fallback).
  ach-clear-all-variations.svg is unused.
Card mapping: code yearly-2026/yearly-2027 -> yearly-2026.svg/yearly-2027.svg; seasonal-spring/summer/halloween/winter
  -> season-spring/summer/halloween/winter.svg; yearly-2028.svg has no code card (cache it, do not add a card).

3D/GLB: not requested by the user, so none. No GLB files.
-->

Mahjong Master - Asset Brief for Local Coding Agent

Goal

Build a single-player, mobile-first Mahjong Solitaire browser app for GitHub Pages.
One user plays on Chrome on a phone, installed as a home screen bookmark / PWA.
All progress is stored in localStorage. No backend, no database, no server.

This file is the single source of truth for all custom graphics. Do not invent new art styles. Follow this spec exactly.

Hard Constraints for the Coding Agent

- Stack: pure HTML, CSS, vanilla JavaScript. No React, no framework, no build step.
- No external CDN. No Google Fonts. No icon font. Use system fonts only.
- All graphics must work offline. Every asset in this file must be listed in sw.js cache.
- Use relative paths: ./assets/...
- Total graphics budget: under 1.5 MB for all assets combined.
- Animations: CSS transform and opacity only. No canvas particles, no video, no WebGL in core gameplay.
- Touch targets: minimum 56px height for buttons, minimum 48px for tiles on phone.
- Respect prefers-reduced-motion: all animations become instant fades.

Palette and Type

Use these CSS variables everywhere. Do not introduce new colors for core UI.

--cream: #FFF8E7
--paper: #FDF2D5
--jade: #0F7A5A
--jade-dark: #0A5C44
--gold: #E2A92B
--gold-light: #F5D67A
--ink: #1A1A1A
--ink-soft: #4A4A4A
--red: #C93A2E
--blue: #2A6CB6

- Background: cream
- Tile face: #FFFDF5
- Tile back: jade with gold pattern
- Header and primary buttons: jade-dark with white text
- Accent and selected state: gold
- Body font: system-ui, -apple-system, Segoe UI, Roboto, sans-serif
- Tile numbers and letters: bold, high contrast, minimum 18px on phone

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

2. Tile Graphics

Tile Frame Spec

- Create one reusable frame in tiles/tile-frame.svg
- ViewBox: 0 0 52 64
- Shape: rounded rectangle, radius 10
- Face fill: #FFFDF5
- Border: 1px solid #D9CFAF
- Side edge: 2px darker edge at bottom to fake depth, plus soft drop shadow in CSS: 0 2px 4px rgba(0,0,0,0.15)
- Do not bake shadow into SVG. Shadow is CSS only so it can be removed for performance.

Tile Back

- File: tiles/tile-back.svg
- Same frame, fill jade
- Center: small gold diamond pattern, repeating, low contrast
- Used for deck preview and How to Play diagrams

Tile Face Set - 42 Faces in tiles.svg

Use one SVG sprite with <symbol> per tile. IDs must match exactly. Engine maps tile ID to symbol ID, rendering never changes.

Bamboo, IDs bam1 to bam9:

- bam1: large single bamboo shoot or bird, green, distinct from others
- bam2 to bam9: that many bamboo sticks, arranged in clear grid, green
- Add small number in top left corner, 10px, ink, for readability

Dots, IDs dot1 to dot9:

- dot1: one large circle, blue center with red ring
- dot2 to dot9: that many circles, arranged in grid
- Colors: blue, red, green only. Add small number in top left corner.

Characters, IDs char1 to char9:

- Large character glyph in ink, centered
- Small number 1 to 9 in top left corner
- Small red seal mark in bottom right for style, optional

Winds, IDs wind_e, wind_s, wind_w, wind_n:

- Large letter E, S, W, N in ink, centered
- Small compass dot in corner showing direction

Dragons, IDs dragon_r, dragon_g, dragon_w:

- dragon_r: bold red dragon glyph, shape is angular
- dragon_g: bold green dragon glyph, shape is rounded
- dragon_w: bold outline dragon glyph in blue, shape is square frame
- Color alone must not be the only difference. Shape must differ.

Flowers, IDs flower1 to flower4:

- flower1: plum blossom, pink
- flower2: orchid, purple
- flower3: chrysanthemum, gold
- flower4: bamboo flower, green

Seasons, IDs season1 to season4:

- season1: spring, small cherry blossom
- season2: summer, small sun and leaf
- season3: autumn, small maple leaf
- season4: winter, small snowflake

Tile States - CSS Only

- Default: frame as above
- Selected: 2px gold border, translateY -2px, scale 1.04
- Blocked / not playable: opacity 0.4, no pointer cursor, grayscale 20 percent
- Hint: gold glow via box-shadow pulse, 1s loop
- Matched: animate scale 1 to 0.95 and opacity 1 to 0 in 180ms, then remove from DOM
- Disabled in Expert mode: no hint glow

Symbol Swapping System

The engine never changes tile IDs. Only the rendered face changes. Implement renderTile(tileId, symbolSet).

- traditional: use tiles.svg faces above
- letters: large letter centered, e.g. A to Z mapping, plus small colored bar at bottom showing original suit color. Bar colors: bamboo green, dots blue, characters red, winds ink, dragons gold.
- numbers: large number centered, same bottom bar as letters
- animals: system emoji centered, e.g. dog, cat, panda. Do not create custom animal PNGs. Use emoji text at 28px.
- emoji: system emoji centered, e.g. smile, star, heart
- flags: system flag emoji centered
- custom: user provides text mapping in settings, e.g. bam1 = Sarah. Render any short string up to 8 chars, centered, wrapped, 16px bold. No custom graphic per entry. Fallback to traditional if mapping is empty.

Custom mapping example the UI must support:
bam1: Sarah
bam2: Amy
bam3: Dog

3. UI Icons - One Sprite

File: assets/icons/icons.svg
All icons: 24x24 viewBox, stroke 2px, round caps, ink color, currentColor so CSS can recolor. No fill except where noted.

Required symbols:

- icon-home: house outline
- icon-continue: play triangle in circle
- icon-daily: calendar with star
- icon-time: stopwatch
- icon-profile: person outline
- icon-variations: 2x2 grid of small tiles
- icon-hint: lightbulb
- icon-undo: curved arrow left
- icon-shuffle: two crossing arrows
- icon-settings: gear
- icon-sound-on: speaker with waves
- icon-sound-off: speaker with X
- icon-close: X
- icon-back: chevron left
- icon-trophy: trophy
- icon-streak: flame
- icon-export: download arrow
- icon-import: upload arrow
- icon-help: question mark in circle

Usage: <svg><use href="./assets/icons/icons.svg#icon-home" /></svg>
Do not load an icon font.

4. Images for Screens

Home Hero

- File: ui/home-hero.svg
- Flat illustration, max width 320px
- Stacked tiles, 3 high, with mascot peeking out from behind
- Colors: cream, jade, gold only
- Used once at top of Home. Not a full background.

Variation Cards - 4 Illustrations

Each 120x80, flat, same style. Used in Variations picker.

- variation-classic.svg: turtle layout silhouette, small tiles in turtle shape
- variation-riichi.svg: one red Dora tile in front, gold star, plus 2 normal tiles
- variation-chinese.svg: flower tile plus wind tile side by side
- variation-american.svg: fanned yearly cards, one card with 2027 label

How to Guide - 5 Diagrams

Used in first-time onboarding swipe. Each 280x160, flat, large, high contrast.

- howto-1.svg: What is Mahjong Solitaire. Two matching tiles with arrow, text not baked into image.
- howto-2.svg: How matching works. Two identical tiles highlighted gold, one different tile dimmed.
- howto-3.svg: Free tile rule. Three tiles in a row, middle tile marked blocked with X, outer tiles marked free with check.
- howto-4.svg: Variation differences. Four mini cards in a row, each with its icon.
- howto-5.svg: Start Playing. Mascot happy, big play button illustration.
- Do not bake text into SVGs except tile numbers and letters. All instructional text is HTML.

Empty States

- empty-no-games.svg: mascot idle with empty board, 200x140
- empty-no-daily.svg: mascot thinking with calendar, 200x140

Mascot

One friendly dragon or turtle mascot, flat, same face in all poses. Keep face 100 percent consistent.

- mascot-idle.svg: neutral, arms down
- mascot-happy.svg: arms up, open smile, used for win screen
- mascot-thinking.svg: finger on chin, used for hint and empty states
- Colors: jade body, gold belly, cream eyes

Seasonal Backgrounds

Very light SVG patterns, used as thin header banner 100 percent width, 80px height, not full screen.

- bg-season-spring.svg: small blossom pattern, pink at 12 percent opacity on cream
- bg-season-summer.svg: small sun and leaf pattern, gold at 12 percent
- bg-season-halloween.svg: small moon and pumpkin pattern, orange at 12 percent
- bg-season-winter.svg: small snowflake pattern, blue at 12 percent

Yearly and Seasonal Cards - 7 Covers

Each 160x220, flat card design, title is HTML overlay, not baked into image.

- yearly-2026.svg: gold border, small tile fan, 2026 label area left blank for HTML
- yearly-2027.svg: jade border, flower rush motif
- yearly-2028.svg: ink border, dragon motif
- season-spring.svg: blossom festival, pink blossoms
- season-summer.svg: summer sky, sun and cloud
- season-halloween.svg: harvest moon, orange moon
- season-winter.svg: snow lantern, blue lantern
- Each card must have a distinct border color and motif so color is not the only difference.

5. Ranks and Achievements

Rank Badges - 9 Badges

Same shield shape, 64x64, different color and icon. Do not use text inside badge except rank number.

- rank-novice.svg: gray shield, sprout icon
- rank-student.svg: light green shield, book icon
- rank-apprentice.svg: green shield, tile icon
- rank-strategist.svg: teal shield, chess piece icon
- rank-expert.svg: blue shield, star icon
- rank-master.svg: purple shield, crown icon
- rank-grandmaster.svg: gold shield, double crown
- rank-legend.svg: orange shield, flame
- rank-mythic.svg: red and gold shield, dragon

Rank order for ladder: Novice, Student, Apprentice, Strategist, Expert, Master, Grandmaster, Legend, Mythic

Achievement Badges - 8 Badges

Circular, 48x48, gold border, flat icon inside.

- ach-first-match.svg: two tiles
- ach-first-win.svg: trophy
- ach-100-matches.svg: 100 label with tile
- ach-500-matches.svg: 500 label with tile
- ach-win-under-3min.svg: stopwatch
- ach-win-no-hints.svg: lightbulb with slash
- ach-clear-all-variations.svg: four tiles grid
- ach-streak-30.svg: flame with 30

Progress UI

- XP bar: cream track, gold fill, rounded, with rank badge at left
- Rank ladder: vertical stepper, current rank highlighted with gold ring, locked ranks dimmed
- Streak: flame icon plus number, e.g. 14 day streak
- Timer: stopwatch icon, turns amber under 30 seconds left

6. Animations - CSS Only

All durations below are maximums. Use ease-out. No JavaScript animation loops.

- Select tile: scale 1 to 1.04, 120ms, gold border fades in
- Match pair: scale 1 to 0.95 and opacity 1 to 0, 180ms, then remove
- Invalid pair: translateX 0 to -4px to 4px to 0, 200ms, shake only
- Deal new board: opacity 0 to 1 and translateY 8px to 0, 200ms, stagger 10ms per row
- Shuffle: opacity 1 to 0 to 1, 250ms total
- Undo: last pair slides back, opacity 0 to 1, 180ms
- Win board: mascot scale 0.8 to 1, 300ms, trophy badge scale 0.8 to 1
- Rank up: badge scale 1 to 1.1 to 1, gold ring pulse once, 400ms
- Tab change: opacity and translateY 12px, 150ms
- Timer warning: stopwatch scale 1 to 1.1 loop, 500ms, only when under 10 seconds
- Hint pulse: box-shadow gold pulse, 1000ms loop, stop on select

Reduced motion:
@media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }

7. 3D - Optional Only

Do not use Three.js or WebGL for the board. Fake depth with CSS.

- Tile depth: 2px bottom edge plus CSS shadow
- Card tilt: CSS transform rotateX and rotateY max 6 degrees on tap for variation cards and yearly cards
- Optional one hero 3D: if wanted, one low-poly GLB under 250KB of stacked tiles or mascot, used only on Home, loaded lazily, fallback to home-hero.svg if it fails. Do not use 3D in gameplay, Time Attack, or Daily Challenge.

Do not create GLB files unless the user explicitly asks for the hero 3D. Default is SVG only.

8. Accessibility for Graphics

- Tile faces must be readable by shape plus number, not color alone
- All icons must have aria-label in HTML
- Contrast: ink on cream must be at least 4.5 to 1
- Tile numbers must be visible at 2x zoom
- Do not use red and green as the only difference for dragons or winds
- All decorative SVGs must have aria-hidden true

9. Service Worker Cache List

Add every file in this brief to sw.js CACHE. If a file is not in cache, the PWA will fail offline. Use relative paths.

10. Acceptance Checklist for Coding Agent

- PWA installs, icon shows correctly on home screen, no broken image
- All 42 tile faces render crisply at 52x64 on phone
- Symbol swap works for traditional, letters, numbers, animals, emoji, flags, custom without changing game logic
- All 4 variation cards show distinct art
- All 5 How to diagrams show correctly in onboarding
- Rank ladder shows 9 badges, current rank highlighted
- All 8 achievements show with correct badge
- All 7 yearly and seasonal cards show distinct cover art
- Animations are CSS only, under 300ms, and respect reduced motion
- No external images, no CDN, total assets under 1.5 MB
- App works fully offline after first load
