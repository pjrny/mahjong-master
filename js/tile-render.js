import { symbolFor, canonicalFaces } from './symbols.js';
import { suitOf } from './tiles.js';

/**
 * Map game face id to sprite symbol id
 * @param {string} face - Game face identifier
 * @returns {string} Sprite symbol id
 */
export function spriteIdFor(face) {
  if (face.startsWith('dots-')) return `dot${face.split('-')[1]}`;
  if (face.startsWith('bamboo-')) return `bam${face.split('-')[1]}`;
  if (face.startsWith('char-')) return `char${face.split('-')[1]}`;
  if (face.startsWith('wind-')) {
    const wind = face.split('-')[1];
    return `wind_${wind[0]}`;
  }
  if (face.startsWith('dragon-')) {
    const dragon = face.split('-')[1];
    return `dragon_${dragon[0]}`;
  }
  if (face.startsWith('flower-')) return `flower${face.split('-')[1]}`;
  if (face.startsWith('season-')) return `season${face.split('-')[1]}`;
  
  return '';
}

/**
 * Render a tile as HTML string
 * @param {Object} tile - Tile object with face and red properties
 * @param {string} symbolSet - Symbol set to use
 * @param {Object} customMap - Custom mapping for 'custom' set
 * @returns {string} HTML string for the tile face
 */
export function renderTile(tile, symbolSet, customMap = {}) {
  const { face, red } = tile;
  const spriteId = spriteIdFor(face);
  
  if (symbolSet === 'traditional') {
    let html = `<svg class="tile-face" aria-hidden="true" viewBox="0 0 52 64"><use href="./assets/tiles/tiles.svg#${spriteId}"/></svg>`;
    
    if (red) {
      html = `<span class="red-five">${html}</span>`;
    }
    
    return html;
  }
  
  if (symbolSet === 'letters' || symbolSet === 'numbers') {
    const symbol = symbolFor(face, symbolSet);
    const suit = suitOf(face);
    return `<span class="tile-text">${symbol}</span><span class="suit-bar suit-${suit}"></span>`;
  }
  
  if (symbolSet === 'animals' || symbolSet === 'emoji' || symbolSet === 'flags') {
    const symbol = symbolFor(face, symbolSet);
    return `<span class="tile-emoji">${symbol}</span>`;
  }
  
  if (symbolSet === 'glyphs') {
    return symbolFor(face, symbolSet);
  }
  
  if (symbolSet === 'custom') {
    const customText = customMap[face] || customMap[face.startsWith('flower-') ? 'flower' : face.startsWith('season-') ? 'season' : face];
    if (customText && customText.trim() !== '') {
      return `<span class="tile-custom">${customText.trim().substring(0, 8)}</span>`;
    }
    // Fall back to traditional
    let html = `<svg class="tile-face" aria-hidden="true" viewBox="0 0 52 64"><use href="./assets/tiles/tiles.svg#${spriteId}"/></svg>`;
    
    if (red) {
      html = `<span class="red-five">${html}</span>`;
    }
    
    return html;
  }
  
  return '';
}
