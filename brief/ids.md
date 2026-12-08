# Id mappings and deviations (code ids -> art files)
SUPPLIED FILES AND DEVIATIONS (note added by the manager; the brief below is Oscar's original, verbatim)

Rule: THE BRIEF WINS OVER IMAGE CONTENT. Oscar's supplied art is used wherever it fits, but if a supplied
image conflicts with this brief, follow the brief in code. Do not redraw or edit any image. Do not rely on text
baked into an image: add the text as HTML wherever the brief says the text is HTML.

Supplied art: 52 files already under assets/ (see brief/pwa.md file tree). There is no icon-512-maskable.png; use icon-512.png with purpose "any maskable".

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
