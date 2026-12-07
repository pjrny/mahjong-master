import { buildPool } from './tiles.js';
import { getLayout } from './layouts.js';
import { generateDeal } from './deal.js';
import { mulberry32 } from './rng.js';

export function createGame({ rulesetId, layoutId, seed, difficulty }) {
  const layout = getLayout(layoutId);
  const pool = buildPool(rulesetId);
  let positions = layout.positions;
  
  // Trim positions if layout has more than pool size
  if (positions.length > pool.length) {
    positions = layout.positions.slice(0, pool.length);
  }
  
  const rng = mulberry32(seed);
  const tiles = generateDeal(positions, pool, rng);
  
  return {
    tiles,
    history: [],
    startedAt: Date.now(),
    hintsUsed: 0,
    undosUsed: 0,
    shuffles: 0,
    seed,
    rulesetId,
    layoutId,
    difficulty
  };
}

export function isFree(game, tile) {
  // Tile is not free if it's removed
  if (tile.removed) return false;
  
  // Check if any non-removed tile is directly above this tile
  for (const otherTile of game.tiles) {
    if (!otherTile.removed && otherTile.z === tile.z + 1) {
      const dx = Math.abs(otherTile.x - tile.x);
      const dy = Math.abs(otherTile.y - tile.y);
      if (dx < 2 && dy < 2) {
        return false;
      }
    }
  }
  
  // Check if there's a tile to the left or right on the same level
  let hasLeft = false;
  let hasRight = false;
  
  for (const otherTile of game.tiles) {
    if (!otherTile.removed && otherTile.z === tile.z && otherTile.y === tile.y) {
      if (otherTile.x === tile.x - 2) {
        hasLeft = true;
      } else if (otherTile.x === tile.x + 2) {
        hasRight = true;
      }
    }
  }
  
  // Tile is free if no tile above it AND (no tile to the left OR no tile to the right)
  return !(hasLeft && hasRight);
}

export function freeTiles(game) {
  return game.tiles.filter(tile => isFree(game, tile));
}

export function canMatch(game, a, b) {
  return a !== b && isFree(game, a) && isFree(game, b) && tilesMatch(a, b);
}

export function removePair(game, a, b) {
  if (!canMatch(game, a, b)) {
    return false;
  }
  
  a.removed = true;
  b.removed = true;
  game.history.push({ a: a.uid, b: b.uid });
  return true;
}

export function undo(game) {
  if (game.history.length === 0) {
    return null;
  }
  
  const lastMove = game.history.pop();
  const tileA = game.tiles.find(t => t.uid === lastMove.a);
  const tileB = game.tiles.find(t => t.uid === lastMove.b);
  
  if (tileA && tileB) {
    tileA.removed = false;
    tileB.removed = false;
    return [tileA, tileB];
  }
  
  return null;
}

export function findHint(game) {
  const free = freeTiles(game);
  const pairs = [];
  
  // Find all pairs of free tiles that can match
  for (let i = 0; i < free.length; i++) {
    for (let j = i + 1; j < free.length; j++) {
      if (canMatch(game, free[i], free[j])) {
        pairs.push([free[i], free[j]]);
      }
    }
  }
  
  if (pairs.length === 0) {
    return null;
  }
  
  // For easy difficulty, prefer pairs that don't leave the board with fewer than 2 matching pairs
  if (game.difficulty === 'easy') {
    for (const [a, b] of pairs) {
      // Temporarily remove the pair
      a.removed = true;
      b.removed = true;
      
      const remainingFree = freeTiles(game);
      let matchingPairs = 0;
      
      // Count how many matching pairs are left
      for (let i = 0; i < remainingFree.length; i++) {
        for (let j = i + 1; j < remainingFree.length; j++) {
          if (canMatch(game, remainingFree[i], remainingFree[j])) {
            matchingPairs++;
          }
        }
      }
      
      // Restore the tiles
      a.removed = false;
      b.removed = false;
      
      // If this pair leaves at least 2 matching pairs, prefer it
      if (matchingPairs >= 2) {
        return [a, b];
      }
    }
  }
  
  // Return the first valid pair
  return pairs[0];
}

export function getStatus(game) {
  if (remainingCount(game) === 0) {
    return 'won';
  }
  
  if (findHint(game) === null) {
    return 'stuck';
  }
  
  return 'playing';
}

export function shuffleRemaining(game, rng) {
  // Collect non-removed tiles' positions and faces
  const remainingTiles = game.tiles.filter(tile => !tile.removed);
  const positions = remainingTiles.map(tile => ({ x: tile.x, y: tile.y, z: tile.z }));
  const pool = remainingTiles.map(tile => ({ face: tile.face, red: tile.red }));
  
  // Generate a new deal
  const newTiles = generateDeal(positions, pool, rng);
  
  // Replace the remaining tiles' face/red fields in place
  for (let i = 0; i < remainingTiles.length; i++) {
    remainingTiles[i].face = newTiles[i].face;
    remainingTiles[i].red = newTiles[i].red;
  }
  
  // Clear history and increment shuffles
  game.history = [];
  game.shuffles++;
}

export function hintsAllowed(game) {
  switch (game.difficulty) {
    case 'easy':
      return Infinity;
    case 'normal':
      return 5;
    case 'hard':
      return 2;
    case 'expert':
      return 0;
    default:
      return 0;
  }
}

export function undoAllowed(game) {
  return game.difficulty !== 'expert';
}

export function remainingCount(game) {
  return game.tiles.filter(tile => !tile.removed).length;
}
