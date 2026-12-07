export const RANKS = [
  { name: 'Novice', xp: 0 },
  { name: 'Student', xp: 200 },
  { name: 'Apprentice', xp: 600 },
  { name: 'Adept', xp: 1200 },
  { name: 'Strategist', xp: 2200 },
  { name: 'Expert', xp: 3600 },
  { name: 'Master', xp: 5500 },
  { name: 'Grandmaster', xp: 8000 },
  { name: 'Legend', xp: 12000 },
  { name: 'Mythic', xp: 18000 }
];

export function rankForXp(xp) {
  for (let i = RANKS.length - 1; i >= 0; i--) {
    if (xp >= RANKS[i].xp) {
      return RANKS[i].name;
    }
  }
  return RANKS[0].name;
}

export function xpProgress(xp) {
  const currentRankIndex = RANKS.findIndex(rank => xp < rank.xp);
  const currentRank = currentRankIndex === -1 ? RANKS[RANKS.length - 1] : RANKS[currentRankIndex - 1];
  const nextRank = currentRankIndex === -1 ? null : RANKS[currentRankIndex];
  
  let pct = 0;
  if (nextRank) {
    const currentXp = currentRank.xp;
    const needed = nextRank.xp - currentXp;
    const earned = xp - currentXp;
    pct = Math.round((earned / needed) * 100);
  }
  
  return {
    rank: currentRank.name,
    next: nextRank ? nextRank.name : null,
    pct,
    current: currentRank.xp,
    needed: nextRank ? (nextRank.xp - currentRank.xp) : 0
  };
}

export function addXp(amount) {
  return updateState((state) => {
    const previousRank = state.profile.rank;
    state.profile.xp += amount;
    state.profile.rank = rankForXp(state.profile.xp);
    
    return {
      xp: state.profile.xp,
      rank: state.profile.rank,
      rankedUp: previousRank !== state.profile.rank,
      previousRank
    };
  });
}

export function renderRankBar(container) {
  const state = loadState();
  const progress = xpProgress(state.profile.xp);
  
  container.innerHTML = `
    <div class="xpbar">
      <div class="xpfill" style="width: ${progress.pct}%"></div>
    </div>
    <p>${progress.rank} - ${state.profile.xp} / ${progress.next ? progress.next : '∞'}</p>
  `;
}
export const RANKS = [
  { name: 'Novice', xp: 0 },
  { name: 'Student', xp: 200 },
  { name: 'Apprentice', xp: 600 },
  { name: 'Adept', xp: 1200 },
  { name: 'Strategist', xp: 2200 },
  { name: 'Expert', xp: 3600 },
  { name: 'Master', xp: 5500 },
  { name: 'Grandmaster', xp: 8000 },
  { name: 'Legend', xp: 12000 },
  { name: 'Mythic', xp: 18000 }
];

export function rankForXp(xp) {
  for (let i = RANKS.length - 1; i >= 0; i--) {
    if (xp >= RANKS[i].xp) {
      return RANKS[i].name;
    }
  }
  return RANKS[0].name;
}

export function xpProgress(xp) {
  const currentRankIndex = RANKS.findIndex(rank => xp < rank.xp);
  const currentRank = currentRankIndex === -1 ? RANKS[RANKS.length - 1] : RANKS[currentRankIndex - 1];
  const nextRank = currentRankIndex === -1 ? null : RANKS[currentRankIndex];
  
  let pct = 0;
  if (nextRank) {
    const currentXp = currentRank.xp;
    const needed = nextRank.xp - currentXp;
    const earned = xp - currentXp;
    pct = Math.round((earned / needed) * 100);
  }
  
  return {
    rank: currentRank.name,
    next: nextRank ? nextRank.name : null,
    pct,
    current: currentRank.xp,
    needed: nextRank ? (nextRank.xp - currentRank.xp) : 0
  };
}

export function addXp(amount) {
  return updateState((state) => {
    const previousRank = state.profile.rank;
    state.profile.xp += amount;
    state.profile.rank = rankForXp(state.profile.xp);
    
    return {
      xp: state.profile.xp,
      rank: state.profile.rank,
      rankedUp: previousRank !== state.profile.rank,
      previousRank
    };
  });
}

export function renderRankBar(container) {
  const state = loadState();
  const progress = xpProgress(state.profile.xp);
  
  container.innerHTML = `
    <div class="xpbar">
      <div class="xpfill" style="width: ${progress.pct}%"></div>
    </div>
    <p>${progress.rank} - ${state.profile.xp} / ${progress.next ? progress.next : '∞'}</p>
  `;
}

export function xpForResult({won, baseScore, mode}) {
  let xp = 20;
  
  if (won) {
    xp += 30;
  }
  
  xp += Math.floor(baseScore / 100);
  
  if (mode === 'race') {
    xp *= 1.2;
  } else if (mode === 'daily') {
    xp *= 1.5;
  }
  
  return Math.round(xp);
}
