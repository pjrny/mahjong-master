/**
 * Mulberry32 PRNG
 * @param {number} seed - Initial seed value
 * @returns {function} Function that returns next random float in [0,1)
 */
export function mulberry32(seed) {
  return function() {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

/**
 * Simple 32-bit string hash (FNV-1a like)
 * @param {string} str - Input string
 * @returns {number} Hash value
 */
export function hashString(str) {
  let hash = 2166136261; // FNV offset basis
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619); // FNV prime
  }
  return hash >>> 0; // Ensure unsigned 32-bit
}

/**
 * Fisher-Yates shuffle
 * @param {Array} arr - Array to shuffle
 * @param {function} rng - Random number generator function
 * @returns {Array} New shuffled array
 */
export function shuffle(arr, rng) {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
