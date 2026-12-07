export const SUITS = ['dots', 'bamboo', 'char'];
export const WINDS = ['east', 'south', 'west', 'north'];
export const DRAGONS = ['red', 'green', 'white'];

/**
 * Determine match group for a face
 * @param {string} face - Tile face identifier
 * @returns {string} Match group ('flower', 'season', or the face itself)
 */
export function matchGroup(face) {
  if (face.startsWith('flower-')) return 'flower';
  if (face.startsWith('season-')) return 'season';
  return face;
}

/**
 * Check if two tiles match
 * @param {Object} a - First tile
 * @param {Object} b - Second tile
 * @returns {boolean} True if tiles match
 */
export function tilesMatch(a, b) {
  return a.uid !== b.uid && matchGroup(a.face) === matchGroup(b.face);
}

/**
 * Build tile pool for a ruleset
 * @param {string} rulesetId - Ruleset identifier
 * @returns {Array} Array of tile objects with face and red properties
 */
export function buildPool(rulesetId) {
  const pool = [];
  
  // Add suit tiles (1-9)
  for (const suit of SUITS) {
    for (let i = 1; i <= 9; i++) {
      for (let j = 0; j < 4; j++) {
        pool.push({ face: `${suit}-${i}` });
      }
    }
  }
  
  // Add wind tiles
  for (const wind of WINDS) {
    for (let j = 0; j < 4; j++) {
      pool.push({ face: `wind-${wind}` });
    }
  }
  
  // Add dragon tiles
  for (const dragon of DRAGONS) {
    for (let j = 0; j < 4; j++) {
      pool.push({ face: `dragon-${dragon}` });
    }
  }
  
  // Add flowers and seasons for classic and chinese
  if (rulesetId === 'classic' || rulesetId === 'chinese') {
    for (let i = 1; i <= 4; i++) {
      pool.push({ face: `flower-${i}` });
      pool.push({ face: `season-${i}` });
    }
  }
  
  // Add extra flowers for american
  if (rulesetId === 'american') {
    for (let i = 1; i <= 4; i++) {
      pool.push({ face: `flower-${i}` });
      pool.push({ face: `flower-${i}` });
    }
  }
  
  // Handle red fives for riichi
  if (rulesetId === 'riichi') {
    // Remove regular 5s and add red ones
    const newPool = [];
    for (const tile of pool) {
      if (tile.face.includes('-5')) {
        // Replace regular 5 with red 5 (only one per suit)
        const suit = tile.face.split('-')[0];
        const hasRedFive = newPool.some(t => t.face.startsWith(`${suit}-5`) && t.red);
        if (!hasRedFive) {
          newPool.push({ ...tile, red: true });
        } else {
          // Skip regular 5s
        }
      } else {
        newPool.push(tile);
      }
    }
    
    // Ensure exactly one red five per suit
    for (const suit of SUITS) {
      const hasRedFive = newPool.some(t => t.face.startsWith(`${suit}-5`) && t.red);
      if (!hasRedFive) {
        // Find a regular 5 and make it red
        const index = newPool.findIndex(t => t.face === `${suit}-5`);
        if (index !== -1) {
          newPool[index].red = true;
        }
      }
    }
    
    pool.length = 0;
    pool.push(...newPool);
  }
  
  return pool;
}

/**
 * Determine the suit of a tile face
 * @param {string} face - Tile face identifier
 * @returns {string} Suit type ('dots', 'bamboo', 'char', 'wind', 'dragon', 'flower', 'season')
 */
export function suitOf(face) {
  if (face.startsWith('wind-')) return 'wind';
  if (face.startsWith('dragon-')) return 'dragon';
  if (face.startsWith('flower-')) return 'flower';
  if (face.startsWith('season-')) return 'season';
  
  const [suit] = face.split('-');
  return suit;
}

/**
 * Get rank number for a tile face
 * @param {string} face - Tile face identifier
 * @returns {number} Rank value (0 for non-suit tiles)
 */
export function rankOf(face) {
  if (face.startsWith('wind-') || face.startsWith('dragon-') || 
      face.startsWith('flower-') || face.startsWith('season-')) {
    return 0;
  }
  
  const parts = face.split('-');
  return parseInt(parts[1], 10);
}
