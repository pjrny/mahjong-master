import { loadState, updateState } from './storage.js';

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

export function rankBadgeSrc(rankName) {
  if (rankName === 'Adept') {
    return './assets/ranks/rank-apprentice.svg';
  }
  return `./assets/ranks/rank-${rankName.toLowerCase()}.svg`;
}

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
  
  let pct = 100; // Mythic (no next rank) shows a full bar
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

// updateState ignores the return value of its callback, so capture the result in a local.
export function addXp(amount) {
  let info = null;
  updateState((state) => {
    const previousRank = state.profile.rank;
    state.profile.xp += amount;
    state.profile.rank = rankForXp(state.profile.xp);
    info = {
      xp: state.profile.xp,
      rank: state.profile.rank,
      rankedUp: previousRank !== state.profile.rank,
      previousRank
    };
  });
  return info;
}

export function renderRankBar(container) {
  const state = loadState();
  const progress = xpProgress(state.profile.xp);
  
  container.innerHTML = `
    <div class="rankbar">
      <img class="rank-badge" src="${rankBadgeSrc(progress.rank)}" alt="" aria-hidden="true">
      <div class="xpbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress.pct}" aria-label="XP progress">
        <div class="xpfill" style="width: ${progress.pct}%"></div>
      </div>
    </div>
    <p>${progress.rank} - ${state.profile.xp} XP${progress.next ? ' (next: ' + progress.next + ')' : ' (max rank)'}</p>
  `;
}

export function renderRankLadder(container) {
  const state = loadState();
  const currentRank = state.profile.rank;
  
  let html = '';
  RANKS.forEach((rank, index) => {
    const isCurrent = rank.name === currentRank;
    const isLocked = index > RANKS.findIndex(r => r.name === currentRank);
    
    html += `
      <div class="rank-row${isCurrent ? ' current' : isLocked ? ' locked' : ''}">
        <img class="rank-badge" src="${rankBadgeSrc(rank.name)}" alt="${rank.name}" />
        <span>${rank.name}</span>
      </div>
    `;
  });
  
  container.innerHTML = html;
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
