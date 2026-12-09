import { showScreen, el, clear, toast, goHome } from './ui.js';
import { showResults } from './results.js';
import { startGame } from './game-screen.js';
import { loadState, updateState } from './storage.js';
import { addXp, xpForResult } from './progress.js';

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

// A timed race: clear as many pairs as possible before the clock runs out.
// Each board is a normal game whose countdown is the time left; when a board is cleared a new deal starts.
function startRace(seconds) {
  const state = loadState();
  const variation = state.settings.variation;
  const endAt = Date.now() + seconds * 1000;
  let totalPairs = 0;

  function finishRace() {
    let best = 0;
    updateState((s) => {
      const prev = s.races[variation][seconds] || 0;
      best = Math.max(prev, totalPairs);
      s.races[variation][seconds] = best;
    });
    const xpInfo = addXp(xpForResult({ won: true, baseScore: totalPairs * 100, mode: 'race' }));
    if (xpInfo && xpInfo.rankedUp) toast(`Rank up: ${xpInfo.rank}!`);
    document.dispatchEvent(new CustomEvent('mm:home'));
    const overlay = el('div', { class: 'overlay', id: 'race-result' },
      el('div', { class: 'card' }, [
        el('h2', {}, 'Race complete!'),
        el('p', {}, `Pairs cleared: ${totalPairs}`),
        el('p', {}, `Best for this race: ${best}`),
        el('div', { class: 'buttons' }, [
          el('button', { class: 'btn primary', type: 'button', onclick: () => { overlay.remove(); startRace(seconds); } }, 'Race again'),
          el('button', { class: 'btn', type: 'button', onclick: () => { overlay.remove(); initRaces(); showScreen('races'); } }, 'Done')
        ])
      ]));
    document.body.appendChild(overlay);
  }

  function nextBoard() {
    const remaining = Math.ceil((endAt - Date.now()) / 1000);
    if (remaining <= 0) { finishRace(); return; }
    const st = loadState();
    startGame({
      rulesetId: variation,
      layoutId: 'easy-rows',
      seed: Date.now(),
      difficulty: 'easy',
      symbolSetId: st.settings.symbolSet[variation],
      customMap: st.settings.customMaps[variation],
      timeLimit: remaining,
      onFinish: (result) => {
        if (result.quit) { initRaces(); showScreen('races'); return; }
        totalPairs += result.game.pairsRemoved || 0;
        if (result.timeUp) finishRace(); else nextBoard();
      }
    });
    showScreen('game');
  }
  nextBoard();
}

function startChallenge(challenge) {
  const state = loadState();
  const rulesetId = state.settings.variation;
  const { layout, time, hints } = challenge.condition;
  startGame({
    rulesetId,
    layoutId: layout,
    seed: Date.now(),
    difficulty: layout === 'turtle' ? 'normal' : 'easy',
    symbolSetId: state.settings.symbolSet[rulesetId],
    customMap: state.settings.customMaps[rulesetId],
    onFinish: (result) => {
      if (result.quit) { goHome(); return; }
      const met = result.won &&
        (time === undefined || result.seconds <= time) &&
        (hints === undefined || result.game.hintsUsed <= hints);
      toast(met ? 'Challenge complete!' : 'Challenge not met - try again');
      if (result.won) {
        const xpInfo = addXp(xpForResult({ won: true, baseScore: result.base, mode: 'play' }) + (met ? 50 : 0));
        if (xpInfo && xpInfo.rankedUp) toast(`Rank up: ${xpInfo.rank}!`);
      }
      document.dispatchEvent(new CustomEvent('mm:home'));
      showResults({
        container: document.body,
        result,
        rulesetName: challenge.text,
        onAgain: () => startChallenge(challenge),
        onHome: goHome
      });
    }
  });
  showScreen('game');
}
