<!-- Section of ASSET-BRIEF.md (Oscar's original wording, unchanged). Master copy: ASSET-BRIEF.md -->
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
