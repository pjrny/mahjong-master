# Task 46: rank-ladder
Files: js/progress.js, css/style.css
Context: CONVENTIONS.md, js/storage.js, brief/ranks-cards.md, brief/ids.md

Brief section 5 (Rank Badges, Progress UI).
js/progress.js: export function rankBadgeSrc(rankName) returning './assets/ranks/rank-<lowercase name>.svg' for Novice, Student, Apprentice, Strategist, Expert, Master, Grandmaster, Legend, Mythic. The code also has rank 'Adept' with no badge file: return the apprentice badge for Adept.
renderRankBar(container): badge <img class="rank-badge" src=rankBadgeSrc(rank) alt="" aria-hidden="true"> at the LEFT of the XP bar; XP bar = .xpbar (cream track, rounded) containing .xpfill (gold fill, width pct); rank name text beside it.
Export renderRankLadder(container): vertical stepper listing all RANKS in order; each row .rank-row: badge img + rank name (HTML text); current rank row class 'current' (gold ring around badge); higher ranks class 'locked' (opacity .45).
css/style.css: .rank-badge { width:48px; height:48px } .rank-row { display:flex; align-items:center; gap:10px; padding:6px 0 } .rank-row.current .rank-badge { outline:3px solid var(--gold,#E2A92B); border-radius:50% } .rank-row.locked { opacity:.45 } .xpbar { background: var(--cream,#FFF8E7); border:1px solid #D9CFAF } .xpfill { background: var(--gold,#E2A92B) }

Acceptance criteria:
- Badge at left of XP bar; ladder in order; current highlighted, locked dimmed.
- Adept never produces a broken image.

Follow CONVENTIONS.md and the Context files (the brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
