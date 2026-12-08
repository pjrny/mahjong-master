> Source of truth: ASSET-BRIEF.md (Oscar's original brief, verbatim). This file is only the compact mapping.
> If this file and ASSET-BRIEF.md disagree, ASSET-BRIEF.md wins. Task files 37+ load both as read-only context.

# ASSETS.md - art wiring guide (read-only for the coder)

Oscar supplied all art. Do NOT draw, generate, or edit any SVG/PNG. Only reference these files.
Rules: vanilla HTML/CSS/JS, relative paths only (`./assets/...`), no CDN, no icon font. Every asset path must be in the sw.js cache.

## Palette (use these CSS variables for core UI; do not invent new core colors)
```css
:root {
  --cream: #FFF8E7;   /* page background */
  --paper: #FDF2D5;
  --jade: #0F7A5A;
  --jade-dark: #0A5C44;  /* header and primary buttons, white text */
  --gold: #E2A92B;    /* accent and selected state */
  --gold-light: #F5D67A;
  --ink: #1A1A1A;     /* body text */
  --ink-soft: #4A4A4A;
  --red: #C93A2E;
  --blue: #2A6CB6;
  --tile-face: #FFFDF5;
}
```
Body font: `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`. Tile numbers/letters bold, min 18px on phone.

## File list (52 files) and where each is used
| Path | Used for |
|---|---|
| assets/icons/icon-192.png | manifest icon 192x192 purpose "any" |
| assets/icons/icon-512.png | manifest icon 512x512 purpose "any maskable" (no separate maskable file) |
| assets/icons/apple-touch-icon.png | `<link rel="apple-touch-icon">` (180x180) |
| assets/icons/favicon.svg | `<link rel="icon" type="image/svg+xml">` |
| assets/icons/icons.svg | UI icon sprite (19 symbols, currentColor, 24x24) |
| assets/tiles/tiles.svg | tile face sprite (42 symbols) |
| assets/tiles/tile-frame.svg | tile frame (face #FFFDF5); use as CSS background of a tile if helpful |
| assets/tiles/tile-back.svg | tile back, deck preview / how-to diagrams |
| assets/ui/home-hero.svg | ONCE at the top of the Home screen (max-width 320px), not a background |
| assets/ui/variation-classic.svg, variation-riichi.svg, variation-chinese.svg, variation-american.svg | illustration in each variation picker card (120x80) |
| assets/ui/howto-1.svg .. howto-5.svg | the 5 onboarding/guide screens, one per screen (280x160); instructional text stays HTML |
| assets/ui/mascot-happy.svg | win / results screen when won |
| assets/ui/mascot-thinking.svg | hint moments and empty states |
| assets/ui/mascot-idle.svg | neutral decoration (e.g. stats with no data) |
| assets/ui/empty-no-games.svg | empty state when no games played (stats) |
| assets/ui/empty-no-daily.svg | empty state when today's daily is not played |
| assets/ranks/rank-{novice,student,apprentice,strategist,expert,master,grandmaster,legend,mythic}.svg | rank ladder badges (64x64) |
| assets/achievements/ach-*.svg | achievement badges (48x48) |
| assets/cards/yearly-2026.svg, yearly-2027.svg, yearly-2028.svg, season-spring.svg, season-summer.svg, season-halloween.svg, season-winter.svg | card covers (160x220); title is an HTML overlay |
| assets/backgrounds/bg-cream.svg | splash / loading state background |
| assets/backgrounds/bg-season-{spring,summer,halloween,winter}.svg | thin header banner only: 100% width, 80px tall, never full screen |

Decorative images: `aria-hidden="true"` (or `alt=""` on `<img>`). Buttons that are icon-only need `aria-label`.

## Sprite usage
```html
<svg aria-hidden="true" class="tile-face"><use href="./assets/tiles/tiles.svg#bam1"/></svg>
<svg aria-hidden="true" class="icon"><use href="./assets/icons/icons.svg#icon-home"/></svg>
```
Icons use `currentColor`: set `color` in CSS to recolor. Icon symbol ids:
icon-home, icon-continue, icon-daily, icon-time, icon-profile, icon-variations, icon-hint, icon-undo, icon-shuffle, icon-settings, icon-sound-on, icon-sound-off, icon-close, icon-back, icon-trophy, icon-streak, icon-export, icon-import, icon-help.

## Tile id mapping (game face id -> sprite symbol id)
The game code (js/tiles.js) uses hyphenated face ids; the sprite uses short ids. Map in code, never rename either side.
| Game face id | Sprite id |
|---|---|
| dots-1 .. dots-9 | dot1 .. dot9 |
| bamboo-1 .. bamboo-9 | bam1 .. bam9 |
| char-1 .. char-9 | char1 .. char9 |
| wind-east / wind-south / wind-west / wind-north | wind_e / wind_s / wind_w / wind_n |
| dragon-red / dragon-green / dragon-white | dragon_r / dragon_g / dragon_w |
| flower-1 .. flower-4 | flower1 .. flower4 |
| season-1 .. season-4 | season1 .. season4 |
Riichi red-five tiles (`red: true`) have no separate sprite: use the normal `dot5`/`bam5`/`char5` and add a CSS class `red-five` (e.g. red outline) so they stay distinguishable.

## renderTile(face, symbolSet, customMap) rules
Return an HTML string/element for the tile face. The engine never changes face ids; only the rendered face changes.
- `traditional`: the sprite face: `<svg aria-hidden="true"><use href="./assets/tiles/tiles.svg#SPRITE_ID"/></svg>` (sprite already includes the tile frame).
- `letters` and `numbers`: big centered letter/number (from symbolFor in js/symbols.js) plus a small colored bar at the bottom in the suit color: bamboo green (#0F7A5A), dots blue (#2A6CB6), characters red (#C93A2E), winds ink (#1A1A1A), dragons gold (#E2A92B). Flowers/seasons: jade.
- `animals`, `emoji`, `flags`: system emoji text centered, font-size 28px. No custom images.
- `glyphs`: may use symbolFor text (existing behavior).
- `custom`: the user's string for that face, up to 8 chars, centered, wrapped, 16px bold. If empty, fall back to traditional.
Keep the tile element itself a `<button class="tile">` so click handling and states keep working.

## Tile CSS states (CSS only)
- Default: face #FFFDF5, 1px border #D9CFAF, shadow `0 2px 4px rgba(0,0,0,0.15)` (CSS only).
- Selected: 2px gold border, `translateY(-2px) scale(1.04)`.
- Blocked / not free: `opacity: .4; filter: grayscale(20%); cursor: default`.
- Hint: gold box-shadow pulse, 1s loop; NO hint glow in Expert difficulty.
- Matched: scale 1 -> .95 and opacity 1 -> 0 in 180ms, then remove.
- Min tile size 48px on phone; buttons min-height 56px.
- Animations: CSS transform/opacity only, under 300ms (hint pulse 1s is the exception). Add:
```css
@media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }
```

## Ranks and achievements
Rank ladder order: Novice, Student, Apprentice, Strategist, Expert, Master, Grandmaster, Legend, Mythic. The code also has an extra rank **Adept** (between Apprentice and Strategist) that has NO badge file: show it with the rank-apprentice badge (or no badge), never a broken image.
Current rank: gold ring. Locked (higher) ranks: dimmed. XP bar: cream track, gold fill, rounded, rank badge at the left.
Achievement badges: the code has 12 achievement ids; the art has 8 badges. Explicit map (every code id gets a badge, never a broken image):
| Code achievement id | Badge file |
|---|---|
| first-win | ach-first-win.svg |
| ten-wins | ach-100-matches.svg |
| fifty-wins | ach-500-matches.svg |
| no-hints-win | ach-win-no-hints.svg |
| speed-demon | ach-win-under-3min.svg |
| race-60 | ach-streak-30.svg |
| no-undo-win, marathon, flower-power, dragon-slayer, dora-hunter, rank-master | ach-first-match.svg (generic fallback) |
Unused badge: ach-clear-all-variations.svg (no matching code achievement). Do not add or rename achievements.

## Cards
Code card ids: yearly-2026, yearly-2027, seasonal-spring, seasonal-summer, seasonal-halloween, seasonal-winter.
Covers: yearly-2026.svg, yearly-2027.svg, season-spring.svg, season-summer.svg, season-halloween.svg, season-winter.svg. `yearly-2028.svg` has no code card: ignore it. Note: the cover SVGs already contain a baked-in title (e.g. "2026", "Spring"). Do not overlay a second title on the image; put the HTML title/caption below the image.

## Acceptance checklist (assets)
- No broken image anywhere; all paths relative and present in sw.js cache.
- All 42 tile faces render via the sprite; symbol swap works for all sets without changing game logic.
- 4 variation illustrations, 5 how-to diagrams, 9 rank badges, achievement badges, 6 card covers show.
- Manifest: 192 any, 512 any maskable; apple-touch-icon and favicon.svg linked in index.html.
- CSS-only animation, reduced-motion respected. Offline works after first load.
