# Task 18: cards-data
Files: js/cards.js

Implement the data part of js/cards.js: export CARDS (object id -> card) for the American ruleset. Each card {id, kind, name, objectives:[{id, text, points, multiplier, type, params}]}; `check` is replaced by type+params data (evaluated in the next task). Objective types: 'pairsOfFace' {face, count}, 'pairsOfSuit' {suit, count}, 'pairsOfGroup' {group:'flower'|'wind'|'dragon', count}, 'clearSuit' {suit}, 'noHints' {}, 'finishUnder' {seconds}.
Cards (3-5 objectives each, points 50-300, multiplier 1 to 3 applied to points of that objective):
- 'yearly-2026' name '2026 Card' (themes around 2,0,2,6: e.g. pairs of dots-2, dots-6, three bamboo pairs, clear a suit)
- 'yearly-2027' name '2027 Card' (themes 2,0,2,7)
- 'seasonal-spring' 'Spring Card' (flowers heavy), 'seasonal-summer' 'Summer Card' (dots/sun theme), 'seasonal-halloween' 'Halloween Card' (dragons and the number 13), 'seasonal-winter' 'Winter Card' (winds and white dragon).
Also export `cardList(kind)` returning cards filtered by kind ('yearly'|'seasonal'|undefined for all).

Acceptance criteria:
- CARDS has exactly the 6 ids above, with kind 'yearly' or 'seasonal'.
- Pure data module.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
