# Task 46: rank-ladder
Files: js/progress.js, css/style.css
Context: js/storage.js

Rank badges.
js/progress.js: export function rankBadgeSrc(rankName) returning './assets/ranks/rank-<lowercase name>.svg' for Novice, Student, Apprentice, Strategist, Expert, Master, Grandmaster, Legend, Mythic. The code also has rank 'Adept' which has no badge file: return the apprentice badge for Adept.
Update renderRankBar(container): put <img class="rank-badge" src=rankBadgeSrc(rank) alt="" aria-hidden="true"> at the LEFT of the XP bar; XP bar = .xpbar (cream track, rounded) containing .xpfill (gold fill). Rank name text next to it.
Export function renderRankLadder(container): vertical list of all RANKS in order; each row: badge img + rank name; the current rank gets class 'current' (gold ring around badge), ranks above the current get class 'locked' (dimmed, opacity .45).
css/style.css: .rank-badge { width:48px; height:48px } ; .rank-row.current .rank-badge { outline: 3px solid var(--gold, #E2A92B); border-radius: 50% } ; .rank-row.locked { opacity:.45 } ; .xpbar background var(--cream, #FFF8E7) with border; .xpfill background var(--gold, #E2A92B).

Acceptance criteria:
- Badge at left of XP bar.
- Ladder lists ranks in order, current highlighted, locked dimmed.
- Adept does not produce a broken image.

Follow CONVENTIONS.md, SPEC.md and ASSETS.md. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response. Do not create or modify any image/SVG file.

