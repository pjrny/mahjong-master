export function computeScore({pairsRemoved, totalPairs, seconds, hintsUsed, undosUsed, difficulty, won}) {
  const mult = {easy:0.5, normal:1, hard:1.5, expert:2}[difficulty] || 1;
  const pairPoints = pairsRemoved * 100;
  const par = totalPairs * 4;
  const timeBonus = won ? Math.max(0, Math.round((par - seconds) * 10)) : 0;
  const penalty = hintsUsed*100 + undosUsed*50;
  const baseScore = Math.max(0, Math.round((pairPoints + timeBonus - penalty) * mult));
  
  return {
    baseScore,
    breakdown: {
      pairPoints,
      timeBonus,
      penalty,
      mult
    }
  };
}

export function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}
