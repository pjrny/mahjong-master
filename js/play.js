import { loadState, updateState } from './storage.js';
import { startGame } from './game-screen.js';
import { showScreen, toast } from './ui.js';
import { getLayout } from './layouts.js';
import { addXp, xpForResult } from './progress.js';

export function playNew(options = {}) {
  const state = loadState();
  const settings = state.settings;
  
  // Determine layout based on difficulty
  let layoutId;
  if (settings.difficulty === 'easy') {
    // Alternate between easy-rows and pyramid layouts based on seed
    const seed = options.seed ?? Date.now();
    layoutId = (seed % 2 === 0) ? 'easy-rows' : 'pyramid';
  } else {
    // Normal, hard, and expert all use turtle layout
    layoutId = 'turtle';
    
    if (settings.difficulty === 'expert') {
      layoutId = 'fortress';
    }
  }
  
  const seed = options.seed ?? Date.now();
  const rulesetId = settings.variation;
  
  // Start the game
  startGame({
    rulesetId,
    layoutId,
    seed,
    difficulty: settings.difficulty,
    symbolSetId: settings.symbolSet[rulesetId],
    customMap: settings.customMaps[rulesetId],
    onFinish: (result) => {
      if (result.seconds > 0) { // Only update stats if the game was actually played
        const xpGain = xpForResult({won: result.won, baseScore: result.base, mode: 'play'});
        const xpResult = addXp(xpGain);
        
        if (xpResult.rankedUp) {
          toast(`Rank up: ${xpResult.rank}!`);
        }
        
        updateState((state) => {
          const variation = rulesetId;
          const stats = state.stats[variation];
          
          stats.played++;
          if (result.won) {
            stats.wins++;
            stats.totalSeconds += result.seconds;
            
            // Update best score
            if (stats.bestScore < result.base) {
              stats.bestScore = result.base;
            }
            
            // Update best time for this layout
            const layout = getLayout(layoutId);
            if (!stats.bestTimes[layoutId] || stats.bestTimes[layoutId] > result.seconds) {
              stats.bestTimes[layoutId] = result.seconds;
            }
          }
        });
      }
      
      // Show results screen
      showScreen('screen-results');
      
      // Dispatch event to refresh home screen
      document.dispatchEvent(new CustomEvent('mm:home'));
    }
  });
}
