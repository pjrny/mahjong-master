export const CARDS = {
  'yearly-2026': {
    id: 'yearly-2026',
    kind: 'yearly',
    name: '2026 Card',
    objectives: [
      { id: 'pairs-dots-2', text: 'Pairs of dots-2', points: 100, multiplier: 1, type: 'pairsOfFace', params: { face: 'dots-2', count: 2 } },
      { id: 'pairs-dots-6', text: 'Pairs of dots-6', points: 100, multiplier: 1, type: 'pairsOfFace', params: { face: 'dots-6', count: 2 } },
      { id: 'three-bamboo-pairs', text: 'Three bamboo pairs', points: 150, multiplier: 1, type: 'pairsOfSuit', params: { suit: 'bamboo', count: 3 } },
      { id: 'clear-dots', text: 'Clear the dots suit', points: 200, multiplier: 2, type: 'clearSuit', params: { suit: 'dots' } }
    ]
  },
  'yearly-2027': {
    id: 'yearly-2027',
    kind: 'yearly',
    name: '2027 Card',
    objectives: [
      { id: 'pairs-dots-7', text: 'Pairs of dots-7', points: 100, multiplier: 1, type: 'pairsOfFace', params: { face: 'dots-7', count: 2 } },
      { id: 'pairs-bamboo-2', text: 'Pairs of bamboo-2', points: 100, multiplier: 1, type: 'pairsOfFace', params: { face: 'bamboo-2', count: 2 } },
      { id: 'three-char-pairs', text: 'Three char pairs', points: 150, multiplier: 1, type: 'pairsOfSuit', params: { suit: 'char', count: 3 } },
      { id: 'clear-bamboo', text: 'Clear the bamboo suit', points: 200, multiplier: 2, type: 'clearSuit', params: { suit: 'bamboo' } }
    ]
  },
  'yearly-2028': {
    id: 'yearly-2028',
    kind: 'yearly',
    name: '2028 Card',
    objectives: [
      { id: 'pairs-char-8', text: 'Pairs of char-8', points: 100, multiplier: 1, type: 'pairsOfFace', params: { face: 'char-8', count: 2 } },
      { id: 'pairs-dots-1', text: 'Pairs of dots-1', points: 100, multiplier: 1, type: 'pairsOfFace', params: { face: 'dots-1', count: 2 } },
      { id: 'three-dots-pairs', text: 'Three dots pairs', points: 150, multiplier: 1, type: 'pairsOfSuit', params: { suit: 'dots', count: 3 } },
      { id: 'clear-char', text: 'Clear the char suit', points: 200, multiplier: 2, type: 'clearSuit', params: { suit: 'char' } }
    ]
  },
  'seasonal-spring': {
    id: 'seasonal-spring',
    kind: 'seasonal',
    name: 'Spring Card',
    objectives: [
      { id: 'four-flowers', text: 'Four flowers', points: 150, multiplier: 1, type: 'pairsOfGroup', params: { group: 'flower', count: 4 } },
      { id: 'three-flower-pairs', text: 'Three flower pairs', points: 100, multiplier: 1, type: 'pairsOfGroup', params: { group: 'flower', count: 3 } },
      { id: 'pairs-of-flower-1', text: 'Pairs of flower-1', points: 50, multiplier: 1, type: 'pairsOfFace', params: { face: 'flower-1', count: 2 } },
      { id: 'pairs-of-flower-2', text: 'Pairs of flower-2', points: 50, multiplier: 1, type: 'pairsOfFace', params: { face: 'flower-2', count: 2 } }
    ]
  },
  'seasonal-summer': {
    id: 'seasonal-summer',
    kind: 'seasonal',
    name: 'Summer Card',
    objectives: [
      { id: 'four-dots', text: 'Four dots', points: 150, multiplier: 1, type: 'pairsOfGroup', params: { group: 'dots', count: 4 } },
      { id: 'three-dots-pairs', text: 'Three dots pairs', points: 100, multiplier: 1, type: 'pairsOfGroup', params: { group: 'dots', count: 3 } },
      { id: 'pairs-of-dots-1', text: 'Pairs of dots-1', points: 50, multiplier: 1, type: 'pairsOfFace', params: { face: 'dots-1', count: 2 } },
      { id: 'pairs-of-dots-5', text: 'Pairs of dots-5', points: 50, multiplier: 1, type: 'pairsOfFace', params: { face: 'dots-5', count: 2 } }
    ]
  },
  'seasonal-halloween': {
    id: 'seasonal-halloween',
    kind: 'seasonal',
    name: 'Halloween Card',
    objectives: [
      { id: 'four-dragons', text: 'Four dragons', points: 200, multiplier: 2, type: 'pairsOfGroup', params: { group: 'dragon', count: 4 } },
      { id: 'three-dragon-pairs', text: 'Three dragon pairs', points: 150, multiplier: 1, type: 'pairsOfGroup', params: { group: 'dragon', count: 3 } },
      { id: 'pairs-of-dragon-white', text: 'Pairs of white dragon', points: 100, multiplier: 1, type: 'pairsOfFace', params: { face: 'dragon-white', count: 2 } },
      { id: 'pairs-of-dragon-red', text: 'Pairs of red dragon', points: 50, multiplier: 1, type: 'pairsOfFace', params: { face: 'dragon-red', count: 2 } }
    ]
  },
  'seasonal-winter': {
    id: 'seasonal-winter',
    kind: 'seasonal',
    name: 'Winter Card',
    objectives: [
      { id: 'four-winds', text: 'Four winds', points: 200, multiplier: 2, type: 'pairsOfGroup', params: { group: 'wind', count: 4 } },
      { id: 'three-wind-pairs', text: 'Three wind pairs', points: 150, multiplier: 1, type: 'pairsOfGroup', params: { group: 'wind', count: 3 } },
      { id: 'pairs-of-wind-east', text: 'Pairs of east wind', points: 100, multiplier: 1, type: 'pairsOfFace', params: { face: 'wind-east', count: 2 } },
      { id: 'pairs-of-dragon-white', text: 'Pairs of white dragon', points: 50, multiplier: 1, type: 'pairsOfFace', params: { face: 'dragon-white', count: 2 } }
    ]
  }
};

import { suitOf } from './tiles.js';

export function cardList(kind) {
  if (kind === undefined) {
    return Object.values(CARDS);
  }
  return Object.values(CARDS).filter(card => card.kind === kind);
}

export function evaluateCard(cardId, game) {
  const card = CARDS[cardId];
  if (!card) {
    return { points: 0, completed: [] };
  }

  const results = [];
  let points = 0;

  for (const objective of card.objectives) {
    let met = false;
    
    switch (objective.type) {
      case 'pairsOfFace': {
        const face = objective.params.face;
        const count = objective.params.count;
        const removedCount = (game.meta?.removedFaces || []).filter(f => f === face).length;
        if (removedCount >= count) {
          met = true;
        }
        break;
      }
      
      case 'pairsOfSuit': {
        const suit = objective.params.suit;
        const count = objective.params.count;
        const removedCount = (game.meta?.removedFaces || []).filter(f => suitOf(f) === suit).length;
        if (removedCount >= count) {
          met = true;
        }
        break;
      }
      
      case 'pairsOfGroup': {
        const group = objective.params.group;
        const count = objective.params.count;
        const removedCount = (game.meta?.removedFaces || []).filter(f => suitOf(f) === group).length;
        if (removedCount >= count) {
          met = true;
        }
        break;
      }
      
      case 'clearSuit': {
        const suit = objective.params.suit;
        const allTiles = game.tiles || [];
        const suitTiles = allTiles.filter(tile => !tile.removed && suitOf(tile.face) === suit);
        if (suitTiles.length === 0) {
          met = true;
        }
        break;
      }
      
      case 'noHints': {
        if (game.hintsUsed === 0 && game.finishedSeconds !== undefined) {
          met = true;
        }
        break;
      }
      
      case 'finishUnder': {
        const seconds = objective.params.seconds;
        if (game.finishedSeconds !== undefined && game.finishedSeconds <= seconds) {
          met = true;
        }
        break;
      }
    }
    
    if (met) {
      points += objective.points * objective.multiplier;
      results.push(objective.id);
    }
  }

  return { points, completed: results };
}
