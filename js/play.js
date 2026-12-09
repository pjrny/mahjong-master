import { loadState, updateState } from './storage.js';
import { startGame } from './game-screen.js';
import { showScreen, toast, goHome } from './ui.js';
import { addXp, xpForResult } from './progress.js';
import { checkAchievements, ACHIEVEMENTS } from './achievements.js';
import { evaluateCard } from './cards.js';
import { showResults } from './results.js';
import { RULESETS } from './rulesets.js';

function pickLayout(difficulty, seed) {
  if (difficulty === 'easy') return seed % 2 === 0 ? 'easy-rows' : 'pyramid';
  if (difficulty === 'expert') return 'fortress';
  return 'turtle';
}

export function playNew(options = {}) {
  const settings = loadState().settings;
  const seed = options.seed ?? Date.now();
  const rulesetId = settings.variation;
  const layoutId = pickLayout(settings.difficulty, seed);

  startGame({
    rulesetId,
    layoutId,
    seed,
    difficulty: settings.difficulty,
    symbolSetId: settings.symbolSet[rulesetId],
    customMap: settings.customMaps[rulesetId],
    onFinish: (result) => {
      if (result.quit) { goHome(); return; }

      // American card bonus
      if (rulesetId === 'american' && settings.americanCard && result.won) {
        result.game.finishedSeconds = result.seconds;
        const card = evaluateCard(settings.americanCard, result.game);
        result.game.bonusScore = (result.game.bonusScore || 0) + card.points;
        result.bonusScore = result.game.bonusScore;
        result.total = result.baseScore + result.bonusScore;
      }

      const xpGain = xpForResult({ won: result.won, baseScore: result.base, mode: 'play' });
      const xpInfo = addXp(xpGain);
      if (xpInfo && xpInfo.rankedUp) toast(`Rank up: ${xpInfo.rank}!`);

      updateState((state) => {
        const stats = state.stats[rulesetId];
        stats.played++;
        if (result.won) {
          stats.wins++;
          stats.totalSeconds += result.seconds;
          if (stats.bestScore < result.total) stats.bestScore = result.total;
          if (!stats.bestTimes[layoutId] || stats.bestTimes[layoutId] > result.seconds) {
            stats.bestTimes[layoutId] = result.seconds;
          }
        }
      });

      // achievements: record earned ids with a date so they are not awarded twice
      const earned = checkAchievements({ result, state: loadState() });
      if (earned.length > 0) {
        updateState((state) => { earned.forEach(id => { state.achievements[id] = new Date().toISOString(); }); });
        const a = ACHIEVEMENTS.find(x => x.id === earned[0]);
        if (a) toast(`Achievement: ${a.name}`);
      }

      document.dispatchEvent(new CustomEvent('mm:home'));
      showResults({
        container: document.body,
        result,
        rulesetName: (RULESETS[rulesetId] || {}).name || rulesetId,
        onAgain: () => playNew(),
        onHome: goHome
      });
    }
  });
  showScreen('game');
}
