import { shuffle } from './rng.js';
import { buildPool, matchGroup } from './tiles.js';

/**
 * Check if a position is free (no tile above it and no adjacent tile on same level)
 * @param {Array} placed - Array of placed tiles with x, y, z properties
 * @param {Object} p - Position to check {x, y, z}
 * @returns {boolean} True if position is free
 */
export function isFreePos(placed, p) {
  // Check if there's a tile above (z+1)
  for (const tile of placed) {
    if (tile.z === p.z + 1) {
      const dx = Math.abs(tile.x - p.x);
      const dy = Math.abs(tile.y - p.y);
      if (dx < 2 && dy < 2) {
        return false;
      }
    }
  }

  // Check if there's a tile to the left or right on the same level
  let hasLeft = false;
  let hasRight = false;
  
  for (const tile of placed) {
    if (tile.z === p.z && tile.y === p.y) {
      if (tile.x === p.x - 2) {
        hasLeft = true;
      } else if (tile.x === p.x + 2) {
        hasRight = true;
      }
    }
  }

  // Position is free if no tile above it AND (no tile to the left OR no tile to the right)
  return !(hasLeft && hasRight);
}

/**
 * Generate a solvable deal for a layout
 * @param {Array} positions - Array of position objects {x, y, z}
 * @param {Array} pool - Array of tile objects {face, red?}
 * @param {Function} rng - Random number generator function
 * @returns {Array} Array of tiles with uid, face, red?, x, y, z properties
 */
export function generateDeal(positions, pool, rng) {
  // Group pool tiles by match group
  const groups = {};
  for (const tile of pool) {
    const group = matchGroup(tile.face);
    if (!groups[group]) {
      groups[group] = [];
    }
    groups[group].push(tile);
  }

  // Shuffle each group and form pairs
  const pairs = [];
  for (const group in groups) {
    shuffle(groups[group], rng);
    for (let i = 0; i < groups[group].length; i += 2) {
      if (i + 1 < groups[group].length) {
        pairs.push([groups[group][i], groups[group][i + 1]]);
      }
    }
  }

  // If we have more positions than pairs, throw an error
  if (positions.length < pairs.length * 2) {
    throw new Error('Not enough positions for the pool size');
  }

  // If we have more pairs than positions, shuffle and keep only required pairs
  if (pairs.length * 2 < positions.length) {
    shuffle(pairs, rng);
    pairs.length = positions.length / 2;
  }

  // Simulate play on the positions
  const remaining = [...positions];
  const removalSteps = [];
  let restarts = 0;

  while (remaining.length > 0 && restarts < 200) {
    // Find free positions
    const freePositions = [];
    for (const pos of remaining) {
      if (isFreePos(remaining, pos)) {
        freePositions.push(pos);
      }
    }

    // If fewer than 2 free positions, restart the simulation
    if (freePositions.length < 2) {
      restarts++;
      remaining.length = 0;
      remaining.push(...positions);
      removalSteps.length = 0;
      continue;
    }

    // Pick two distinct free positions at random
    const i1 = Math.floor(rng() * freePositions.length);
    let i2 = Math.floor(rng() * (freePositions.length - 1));
    if (i2 >= i1) i2++;

    const p1 = freePositions[i1];
    const p2 = freePositions[i2];

    // Record the removal step
    removalSteps.push([p1, p2]);

    // Remove the positions from remaining
    const idx1 = remaining.findIndex(p => p.x === p1.x && p.y === p1.y && p.z === p1.z);
    const idx2 = remaining.findIndex(p => p.x === p2.x && p.y === p2.y && p.z === p2.z);
    
    if (idx1 !== -1) remaining.splice(idx1, 1);
    if (idx2 !== -1) remaining.splice(idx2, 1);
  }

  // If we still have too many restarts, throw an error
  if (restarts >= 200) {
    throw new Error('Could not generate a solvable deal after 200 restarts');
  }

  // Assign pairs to removal steps
  const tiles = [];
  for (let i = 0; i < removalSteps.length; i++) {
    const [p1, p2] = removalSteps[i];
    const [tile1, tile2] = pairs[i];
    
    tiles.push({
      uid: i * 2,
      face: tile1.face,
      red: tile1.red,
      x: p1.x,
      y: p1.y,
      z: p1.z
    });
    
    tiles.push({
      uid: i * 2 + 1,
      face: tile2.face,
      red: tile2.red,
      x: p2.x,
      y: p2.y,
      z: p2.z
    });
  }

  return tiles;
}
