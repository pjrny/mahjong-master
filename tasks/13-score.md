# Task 13: score
Files: js/score.js

Implement js/score.js exporting computeScore({pairsRemoved, totalPairs, seconds, hintsUsed, undosUsed, difficulty, won}) -> {baseScore, breakdown}. Same formula for ALL variations so scores are comparable:
- mult = {easy:0.5, normal:1, hard:1.5, expert:2}[difficulty] (default 1).
- pairPoints = pairsRemoved * 100.
- par = totalPairs * 4 seconds. timeBonus = won ? max(0, round((par - seconds) * 10)) : 0.
- penalty = hintsUsed*100 + undosUsed*50.
- baseScore = max(0, round((pairPoints + timeBonus - penalty) * mult)).
breakdown is {pairPoints, timeBonus, penalty, mult}. Also export `formatTime(seconds)` -> 'm:ss'.

Acceptance criteria:
- computeScore for an identical result in two rulesets is identical (no ruleset argument).
- Pure module.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
