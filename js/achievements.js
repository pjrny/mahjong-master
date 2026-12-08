export const ACHIEVEMENTS = [
  {
    id: 'first-win',
    name: 'First Win',
    description: 'Win your first game'
  },
  {
    id: 'ten-wins',
    name: 'Ten Wins',
    description: 'Win 10 games'
  },
  {
    id: 'fifty-wins',
    name: 'Fifty Wins',
    description: 'Win 50 games'
  },
  {
    id: 'no-hints-win',
    name: 'No Hints Win',
    description: 'Win a game without using any hints'
  },
  {
    id: 'no-undo-win',
    name: 'No Undo Win',
    description: 'Win a game without using any undos'
  },
  {
    id: 'speed-demon',
    name: 'Speed Demon',
    description: 'Win a turtle layout under 8:00'
  },
  {
    id: 'marathon',
    name: 'Marathon',
    description: 'Play 25 games'
  },
  {
    id: 'flower-power',
    name: 'Flower Power',
    description: 'Complete an American card objective'
  },
  {
    id: 'dragon-slayer',
    name: 'Dragon Slayer',
    description: 'Remove all four of a dragon in Chinese mode'
  },
  {
    id: 'dora-hunter',
    name: 'Dora Hunter',
    description: 'Find and remove a dora pair in Riichi mode'
  },
  {
    id: 'race-60',
    name: 'Race 60',
    description: 'Complete 20 pairs in a 60s race'
  },
  {
    id: 'rank-master',
    name: 'Rank Master',
    description: 'Reach Master rank'
  }
];

function isWin(result) {
  return result.won;
}

function hasUsedHints(result) {
  return result.game.hintsUsed > 0;
}

function hasUsedUndo(result) {
  return result.game.undosUsed > 0;
}

function isUnderTime(result, limitSeconds) {
  return result.seconds < limitSeconds;
}

function isTurtleLayout(result) {
  const layout = getLayout(result.game.layoutId);
  return layout && layout.level === 'turtle';
}

function isAmericanCardCompleted(result) {
  // This would require checking the game state for completed objectives
  // For now, we'll assume this check is done elsewhere or not applicable
  return false;
}

function isDragonSetRemoved(result) {
  // This would require checking if all four dragons were removed
  // For now, we'll assume this check is done elsewhere or not applicable
  return false;
}

function isDoraPairRemoved(result) {
  // This would require checking if a dora pair was removed
  // For now, we'll assume this check is done elsewhere or not applicable
  return false;
}

function isRace60Completed(result) {
  // This would require checking if the race was completed with 20 pairs in 60s
  // For now, we'll assume this check is done elsewhere or not applicable
  return false;
}

function hasReachedMasterRank(state) {
  return state.profile.rank === 'Master';
}

export function checkAchievements({result, state}) {
  const earned = [];
  const now = new Date().toISOString();
  
  // Check if we've already earned this achievement
  const alreadyEarned = (id) => {
    return state.achievements[id] !== undefined;
  };
  
  if (isWin(result) && !alreadyEarned('first-win')) {
    earned.push('first-win');
  }
  
  // Count wins for each variation
  const winCounts = {};
  Object.keys(state.stats).forEach(variation => {
    winCounts[variation] = state.stats[variation].wins;
  });
  
  if (winCounts[result.game.rulesetId] >= 10 && !alreadyEarned('ten-wins')) {
    earned.push('ten-wins');
  }
  
  if (winCounts[result.game.rulesetId] >= 50 && !alreadyEarned('fifty-wins')) {
    earned.push('fifty-wins');
  }
  
  if (isWin(result) && !hasUsedHints(result) && !alreadyEarned('no-hints-win')) {
    earned.push('no-hints-win');
  }
  
  if (isWin(result) && !hasUsedUndo(result) && !alreadyEarned('no-undo-win')) {
    earned.push('no-undo-win');
  }
  
  if (isWin(result) && isTurtleLayout(result) && isUnderTime(result, 480) && !alreadyEarned('speed-demon')) {
    earned.push('speed-demon');
  }
  
  // Count total games played
  const totalGames = Object.values(state.stats).reduce((sum, stat) => sum + stat.played, 0);
  if (totalGames >= 25 && !alreadyEarned('marathon')) {
    earned.push('marathon');
  }
  
  // These would require more complex game state checks
  // For now, we'll skip them as they're not easily verifiable from this function's parameters
  
  if (hasReachedMasterRank(state) && !alreadyEarned('rank-master')) {
    earned.push('rank-master');
  }
  
  return earned;
}

export function renderAchievements(container) {
  const state = loadState();
  container.innerHTML = '';
  
  ACHIEVEMENTS.forEach(achievement => {
    const div = document.createElement('div');
    div.className = 'achievement';
    
    // Determine badge image path
    let badgePath;
    switch (achievement.id) {
      case 'first-win':
        badgePath = './assets/achievements/ach-first-win.svg';
        break;
      case 'ten-wins':
        badgePath = './assets/achievements/ach-100-matches.svg';
        break;
      case 'fifty-wins':
        badgePath = './assets/achievements/ach-500-matches.svg';
        break;
      case 'no-hints-win':
        badgePath = './assets/achievements/ach-win-no-hints.svg';
        break;
      case 'speed-demon':
        badgePath = './assets/achievements/ach-win-under-3min.svg';
        break;
      case 'race-60':
        badgePath = './assets/achievements/ach-streak-30.svg';
        break;
      default:
        badgePath = './assets/achievements/ach-first-match.svg';
    }
    
    // Create image element
    const img = document.createElement('img');
    img.className = 'ach-badge';
    img.src = badgePath;
    img.alt = '';
    img.setAttribute('aria-hidden', 'true');
    
    if (state.achievements[achievement.id]) {
      div.classList.add('earned');
      div.appendChild(img);
      div.innerHTML += `<span class="earned-star">★</span> ${achievement.name}: ${achievement.description}`;
    } else {
      img.style.opacity = '0.4';
      img.style.filter = 'grayscale(1)';
      div.appendChild(img);
      div.innerHTML += `<span class="locked-star">☆</span> ${achievement.name}: ${achievement.description}`;
    }
    
    container.appendChild(div);
  });
}
