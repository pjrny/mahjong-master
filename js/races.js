import { showScreen, el, clear, toast } from './ui.js';
import { startGame } from './game-screen.js';
import { loadState, updateState } from './storage.js';
import { addXp, xpForResult } from './progress.js';

let raceInterval = null;

export function initRaces() {
  const racesScreen = document.getElementById('screen-races');
  
  // Clear existing content
  clear(racesScreen);
  
  // Add heading
  const heading = el('h1', {}, 'Timed Races');
  racesScreen.appendChild(heading);
  
  const state = loadState();
  const variation = state.settings.variation;
  
  // Add race buttons
  const raceTimes = [60, 180, 300, 600];
  raceTimes.forEach(seconds => {
    const best = state.races[variation][seconds] || '-';
    const button = el('button', { 
      class: 'btn',
      onclick: () => startRace(seconds)
    }, `${seconds/60} minute${seconds > 60 ? 's' : ''} (Best: ${best})`);
    
    racesScreen.appendChild(button);
  });
  
  // Add score challenges
  const challenges = [
    { text: 'Clear the Pyramid in under 3:00', condition: { layout: 'pyramid', time: 180 } },
    { text: 'Clear Turtle in under 12:00', condition: { layout: 'turtle', time: 720 } },
    { text: 'Clear Easy Rows without hints', condition: { layout: 'easy-rows', hints: 0 } }
  ];
  
  const challengesHeading = el('h2', {}, 'Score Challenges');
  racesScreen.appendChild(challengesHeading);
  
  challenges.forEach(challenge => {
    const button = el('button', { 
      class: 'btn',
      onclick: () => startChallenge(challenge)
    }, challenge.text);
    
    racesScreen.appendChild(button);
  });
}

function startRace(seconds) {
  const state = loadState();
  const variation = state.settings.variation;
  
  let totalPairs = 0;
  let gameStarted = false;
  
  function raceHook(result) {
    if (result.won && !gameStarted) {
      // First board cleared, start the race
      gameStarted = true;
      
      // Clear any existing interval
      if (raceInterval) {
        clearInterval(raceInterval);
      }
      
      // Start race timer
      let timeLeft = seconds;
      raceInterval = setInterval(() => {
        timeLeft--;
        if (timeLeft <= 0) {
          clearInterval(raceInterval);
          
          // Store best score
          updateState((state) => {
            const currentBest = state.races[variation][seconds] || 0;
            state.races[variation][seconds] = Math.max(currentBest, totalPairs);
          });
          
          // Award XP
          const xpGain = xpForResult({won: true, baseScore: totalPairs * 100, mode: 'race'});
          addXp(xpGain);
          
          toast(`Race complete! Pairs cleared: ${totalPairs}`);
        }
      }, 1000);
    } else if (result.won && gameStarted) {
      // Board cleared during race, continue
      totalPairs += result.game.history.length;
      
      // Start next board
      startGame({
        rulesetId: variation,
        layoutId: 'easy-rows',
        seed: Date.now(),
        difficulty: 'normal',
        symbolSetId: state.settings.symbolSet[variation],
        customMap: state.settings.customMaps[variation],
        timeLimit: seconds,
        onFinish: raceHook
      });
    } else if (result.quit) {
      // Race was quit, clear interval
      if (raceInterval) {
        clearInterval(raceInterval);
      }
    }
  }
  
  startGame({
    rulesetId: variation,
    layoutId: 'easy-rows',
    seed: Date.now(),
    difficulty: 'normal',
    symbolSetId: state.settings.symbolSet[variation],
    customMap: state.settings.customMaps[variation],
    timeLimit: seconds,
    onFinish: raceHook
  });
}

function startChallenge(challenge) {
  // For now, just show a toast - actual implementation would be more complex
  toast('Challenge started!');
}
