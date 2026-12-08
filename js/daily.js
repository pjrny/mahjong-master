import { hashString } from './rng.js';
import { loadState, updateState } from './storage.js';
import { startGame } from './game-screen.js';
import { showResults } from './results.js';
import { xpForResult } from './progress.js';
import { addXp } from './progress.js';
import { icon } from './ui.js';

export function todaySeed() {
  const today = new Date();
  const dateString = today.toISOString().split('T')[0]; // YYYY-MM-DD
  return hashString(dateString);
}

export function todayKey() {
  const today = new Date();
  return today.toISOString().split('T')[0]; // YYYY-MM-DD
}

export function initDaily() {
  const dailyScreen = document.getElementById('screen-daily');
  dailyScreen.innerHTML = '';
  
  const heading = document.createElement('h2');
  heading.textContent = 'Daily Challenge';
  dailyScreen.appendChild(heading);
  
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0]; // YYYY-MM-DD
  
  const dateEl = document.createElement('p');
  dateEl.textContent = `Date: ${todayStr}`;
  dailyScreen.appendChild(dateEl);
  
  const state = loadState();
  const results = state.daily.results || {};
  const isCompleted = results[todayStr] !== undefined;
  
  const completedEl = document.createElement('p');
  completedEl.textContent = isCompleted ? 'Completed' : 'Not completed';
  dailyScreen.appendChild(completedEl);
  
  if (!isCompleted) {
    const emptyArt = document.createElement('img');
    emptyArt.className = 'empty-art';
    emptyArt.src = './assets/ui/empty-no-daily.svg';
    emptyArt.alt = '';
    emptyArt.setAttribute('aria-hidden', 'true');
    dailyScreen.appendChild(emptyArt);
  }
  
  const streakEl = document.createElement('p');
  streakEl.className = 'streak';
  streakEl.appendChild(icon('icon-streak'));
  streakEl.appendChild(document.createTextNode(`${state.daily.streak || 0} day streak`));
  dailyScreen.appendChild(streakEl);
  
  const playBtn = document.createElement('button');
  playBtn.className = 'btn primary';
  playBtn.textContent = 'Play today\'s deal';
  playBtn.addEventListener('click', () => {
    playDaily();
  });
  dailyScreen.appendChild(playBtn);
}

export function playDaily() {
  const state = loadState();
  const rulesetId = state.settings.variation;
  
  startGame({
    rulesetId,
    layoutId: 'turtle',
    seed: todaySeed(),
    difficulty: 'normal',
    onFinish: (result) => {
      if (result.won) {
        updateState((s) => {
          const today = new Date();
          const todayStr = today.toISOString().split('T')[0]; // YYYY-MM-DD
          
          // Update results
          if (!s.daily.results) s.daily.results = {};
          if (s.daily.results[todayStr] === undefined || result.base > s.daily.results[todayStr]) {
            s.daily.results[todayStr] = result.base;
          }
          
          // Update streak
          if (!s.daily.lastDate) {
            s.daily.streak = 1;
          } else {
            const lastDate = new Date(s.daily.lastDate);
            const todayDate = new Date(todayStr);
            
            // Check if yesterday
            lastDate.setDate(lastDate.getDate() + 1);
            if (lastDate.toDateString() === todayDate.toDateString()) {
              s.daily.streak++;
            } else if (lastDate.toDateString() !== todayDate.toDateString()) {
              // Gap - reset streak
              s.daily.streak = 1;
            }
            // Same day - no change to streak
          }
          
          s.daily.lastDate = todayStr;
        });
        
        const xp = xpForResult({won:true, baseScore: result.base, mode:'daily'});
        addXp(xp);
        
        showResults({
          container: document.getElementById('screen-game'),
          result,
          rulesetName: rulesetId,
          onAgain: () => {
            playDaily();
          },
          onHome: () => {
            // Return to home screen
            const homeScreen = document.getElementById('screen-home');
            homeScreen.style.display = 'block';
            document.getElementById('screen-daily').style.display = 'none';
          }
        });
      } else {
        // Not won - just return to home
        const homeScreen = document.getElementById('screen-home');
        homeScreen.style.display = 'block';
        document.getElementById('screen-daily').style.display = 'none';
      }
    }
  });
}
