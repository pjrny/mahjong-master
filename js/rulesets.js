import { suitOf, rankOf } from './tiles.js';

export const RULESETS = {
  classic: {
    id: 'classic',
    name: 'Classic',
    description: 'Traditional Mahjong solitaire with flowers and seasons.',
    poolSize: 144
  },
  riichi: {
    id: 'riichi',
    name: 'Riichi',
    description: 'Japanese-style Mahjong with red fives and dora indicators.',
    poolSize: 136
  },
  chinese: {
    id: 'chinese',
    name: 'Chinese Classical',
    description: 'Chinese-style Mahjong with bonus points for specific combinations.',
    poolSize: 144
  },
  american: {
    id: 'american',
    name: 'American',
    description: 'American Mahjong with seasonal cards and objectives.',
    poolSize: 144
  }
};

export const RULESET_IDS = Object.keys(RULESETS);

export function getRuleset(id) {
  return RULESETS[id] || RULESETS.classic;
}

export function setupRuleset(rulesetId, game, rng) {
  game.meta = {};
  
  if (rulesetId === 'riichi') {
    // Find a random tile face from the game to be the dora indicator
    const availableFaces = game.tiles
      .filter(tile => !tile.removed)
      .map(tile => tile.face);
    
    if (availableFaces.length > 0) {
      const indicatorIndex = Math.floor(rng() * availableFaces.length);
      const indicatorFace = availableFaces[indicatorIndex];
      
      game.meta.indicator = indicatorFace;
      
      // Calculate dora face (next in sequence)
      const suit = suitOf(indicatorFace);
      const rank = rankOf(indicatorFace);
      
      let doraFace;
      
      if (suit === 'wind') {
        const winds = ['east', 'south', 'west', 'north'];
        const currentIndex = winds.indexOf(indicatorFace.split('-')[1]);
        const nextIndex = (currentIndex + 1) % winds.length;
        doraFace = `wind-${winds[nextIndex]}`;
      } else if (suit === 'dragon') {
        const dragons = ['red', 'green', 'white'];
        const currentIndex = dragons.indexOf(indicatorFace.split('-')[1]);
        const nextIndex = (currentIndex + 1) % dragons.length;
        doraFace = `dragon-${dragons[nextIndex]}`;
      } else {
        // Suit tile
        const nextRank = rank === 9 ? 1 : rank + 1;
        doraFace = `${suit}-${nextRank}`;
      }
      
      game.meta.dora = doraFace;
    }
  } else if (rulesetId === 'chinese') {
    // Set round wind to east for Chinese ruleset
    game.meta.roundWind = 'east';
  }
}
