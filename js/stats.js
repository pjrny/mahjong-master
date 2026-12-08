import { loadState } from './storage.js';
import { renderRankBar, renderRankLadder } from './progress.js';
import { renderAchievements } from './achievements.js';
import { RULESETS } from './rulesets.js';

export function initStats() {
  const state = loadState();
  
  // Check if player has played any games
  const totalPlayed = Object.values(state.stats).reduce((sum, stats) => sum + (stats.played || 0), 0);
  
  if (totalPlayed === 0) {
    // Create the empty stats screen
    const screen = document.createElement('div');
    screen.id = 'screen-stats';
    screen.className = 'screen';
    screen.innerHTML = `
      <div class="topbar">
        <h1>Statistics</h1>
      </div>
      
      <div class="slide">
        <div class="content empty-state">
          <img class="empty-art" src="./assets/ui/empty-no-games.svg" alt="" aria-hidden="true">
          <p>No games yet - tap Play</p>
        </div>
      </div>
    `;
    
    return screen;
  }
  
  // Create the stats screen
  const screen = document.createElement('div');
  screen.id = 'screen-stats';
  screen.className = 'screen';
  screen.innerHTML = `
    <div class="topbar">
      <h1>Statistics</h1>
    </div>
    
    <div class="slide">
      <div class="content">
        ${renderRankBarHTML(state)}
        ${renderRankLadderHTML(state)}
        <div class="statgrid">
          ${renderStatsGrid(state)}
        </div>
        <div id="achievements-container"></div>
      </div>
    </div>
  `;
  
  // Render achievements
  const container = screen.querySelector('#achievements-container');
  renderAchievements(container);
  
  return screen;
}

function renderRankBarHTML(state) {
  const progress = {
    rank: state.profile.rank,
    xp: state.profile.xp,
    next: null,
    pct: 0,
    current: 0,
    needed: 0
  };
  
  // We'll use a simplified version for display purposes
  return `
    <div class="xpbar">
      <div class="xpfill" style="width: ${progress.pct}%"></div>
    </div>
    <p>${progress.rank} - ${state.profile.xp} XP</p>
  `;
}

function renderRankLadderHTML(state) {
  // Create a temporary container to render the ladder
  const tempContainer = document.createElement('div');
  renderRankLadder(tempContainer);
  
  // Extract just the HTML content (excluding the outer div)
  return tempContainer.innerHTML;
}

function renderStatsGrid(state) {
  const variations = Object.keys(state.stats);
  
  let html = '';
  
  for (const variation of variations) {
    const stats = state.stats[variation];
    const ruleset = RULESETS[variation];
    
    if (!ruleset) continue;
    
    const played = stats.played || 0;
    const wins = stats.wins || 0;
    const winRate = played > 0 ? Math.round((wins / played) * 100) : 0;
    const totalTime = stats.totalSeconds || 0;
    const bestScore = stats.bestScore || 0;
    
    // Get best time on turtle layout
    const turtleTime = stats.bestTimes && stats.bestTimes['turtle'] 
      ? formatTime(stats.bestTimes['turtle']) 
      : 'N/A';
    
    // Get best race pairs for each duration
    const racePairs = state.races[variation] || {};
    const race60 = racePairs[60] || 0;
    const race180 = racePairs[180] || 0;
    const race300 = racePairs[300] || 0;
    const race600 = racePairs[600] || 0;
    
    html += `
      <div class="statcard">
        <h2>${ruleset.name}</h2>
        <p>Played: ${played}</p>
        <p>Wins: ${wins}</p>
        <p>Win Rate: ${winRate}%</p>
        <p>Total Time: ${formatTime(totalTime)}</p>
        <p>Best Score: ${bestScore}</p>
        <p>Best Turtle Time: ${turtleTime}</p>
        <p>Race 60s: ${race60} pairs</p>
        <p>Race 3m: ${race180} pairs</p>
        <p>Race 5m: ${race300} pairs</p>
        <p>Race 10m: ${race600} pairs</p>
      </div>
    `;
  }
  
  return html;
}

function formatTime(seconds) {
  if (seconds === 0) return '0:00';
  
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}
