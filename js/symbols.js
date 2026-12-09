/**
 * Symbol sets available for tile display
 */
export const SYMBOL_SETS = {
  traditional: { id: 'traditional', label: 'Traditional' },
  glyphs: { id: 'glyphs', label: 'Mahjong glyphs' },
  letters: { id: 'letters', label: 'Letters' },
  numbers: { id: 'numbers', label: 'Numbers' },
  animals: { id: 'animals', label: 'Animals' },
  emoji: { id: 'emoji', label: 'Emoji' },
  flags: { id: 'flags', label: 'Flags' },
  custom: { id: 'custom', label: 'Custom' }
};

/**
 * Canonical face list for consistent symbol mapping
 * @returns {Array} Ordered list of 36 match-group ids
 */
export function canonicalFaces() {
  const faces = [];
  
  // Add suit tiles (1-9) in order
  ['dots', 'bamboo', 'char'].forEach(suit => {
    for (let i = 1; i <= 9; i++) {
      faces.push(`${suit}-${i}`);
    }
  });
  
  // Add wind tiles
  ['east', 'south', 'west', 'north'].forEach(wind => {
    faces.push(`wind-${wind}`);
  });
  
  // Add dragon tiles
  ['red', 'green', 'white'].forEach(dragon => {
    faces.push(`dragon-${dragon}`);
  });
  
  // Add flower and season (group symbols)
  faces.push('flower');
  faces.push('season');
  
  return faces;
}

/**
 * Get symbol for a tile face based on symbol set
 * @param {string} face - Tile face identifier
 * @param {string} setId - Symbol set ID
 * @param {Object} customMap - Custom mapping for 'custom' set
 * @returns {string} Symbol string (max 3 chars)
 */
export function symbolFor(face, setId, customMap = {}) {
  if (setId === 'custom') {
    const own = customMap[face] || customMap[face.startsWith('flower-') ? 'flower' : face.startsWith('season-') ? 'season' : face];
    if (own && own.trim() !== '') {
      return own.trim();
    }
    // Fall back to traditional for custom set
    setId = 'traditional';
  }
  
  // flower-1..4 and season-1..4 share one symbol per group (they match each other)
  const group = face.startsWith('flower-') ? 'flower' : face.startsWith('season-') ? 'season' : face;
  const canonical = canonicalFaces();
  const index = canonical.indexOf(group);
  
  if (index === -1) {
    // Should not happen with valid inputs, but just in case
    return '';
  }
  
  switch (setId) {
    case 'traditional':
      if (face.startsWith('dots-')) return `${face.split('-')[1]}筒`;
      if (face.startsWith('bamboo-')) return `${face.split('-')[1]}索`;
      if (face.startsWith('char-')) return `${face.split('-')[1]}萬`;
      if (face.startsWith('wind-')) {
        const winds = { east: '東', south: '南', west: '西', north: '北' };
        return winds[face.split('-')[1]];
      }
      if (face.startsWith('dragon-')) {
        const dragons = { red: '中', green: '發', white: '白' };
        return dragons[face.split('-')[1]];
      }
      if (face.startsWith('flower-')) return `花${face.split('-')[1]}`;
      if (face.startsWith('season-')) return `季${face.split('-')[1]}`;
      return '';
      
    case 'glyphs':
      if (face.startsWith('wind-')) {
        const windCodes = { east: 0x1F000, south: 0x1F001, west: 0x1F002, north: 0x1F003 };
        return String.fromCodePoint(windCodes[face.split('-')[1]]);
      }
      if (face.startsWith('dragon-')) {
        const dragonCodes = { red: 0x1F004, green: 0x1F005, white: 0x1F006 };
        return String.fromCodePoint(dragonCodes[face.split('-')[1]]);
      }
      if (face.startsWith('char-')) {
        return String.fromCodePoint(0x1F007 + parseInt(face.split('-')[1]) - 1);
      }
      if (face.startsWith('bamboo-')) {
        return String.fromCodePoint(0x1F010 + parseInt(face.split('-')[1]) - 1);
      }
      if (face.startsWith('dots-')) {
        return String.fromCodePoint(0x1F019 + parseInt(face.split('-')[1]) - 1);
      }
      if (face.startsWith('season-')) {
        return String.fromCodePoint(0x1F022 + parseInt(face.split('-')[1]) - 1);
      }
      if (face.startsWith('flower-')) {
        return String.fromCodePoint(0x1F026 + parseInt(face.split('-')[1]) - 1);
      }
      return '';
      
    case 'letters':
      const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
      return letters[index] || '';
      
    case 'numbers':
      return `${index + 1}`;
      
    case 'animals':
      const animals = [
        '🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', 
        '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔',
        '🐧', '🐦', '🐤', '🦄', '🐝', '🦋', '🐢', '🐍',
        '🦖', '🦕', '🐙', '🦑', '🦀', '🦞', '🦐', '🦉',
        '🐬', '🐳', '🐋', '🦈'
      ];
      return animals[index] || '';
      
    case 'emoji':
      const emojis = [
        '🍎', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🫐',
        '🍈', '🍒', '🍑', '🥭', '🍍', '🥥', '🥝', '🍅',
        '🍆', '🥑', '🥦', '🥬', '🥒', '🌶', '🫑', '🌽',
        '🥕', '🧄', '🧅', '🥔', '🍠', '🥐', '🥯', '🍞',
        '🧀', '🥨', '🍩', '🍪'
      ];
      return emojis[index] || '';
      
    case 'flags':
      const flags = [
        '🇺🇸', '🇯🇵', '🇬🇧', '🇫🇷', '🇩🇪', '🇮🇹', '🇨🇳', '🇰🇷',
        '🇦🇺', '🇧🇷', '🇲🇽', '🇪🇸', '🇳🇱', '🇸🇪', '🇨🇦', '🇷🇺',
        '🇮🇳', '🇦🇪', '🇸🇬', '🇭🇰', '🇹🇼', '🇳🇵', '🇮🇩', '🇵🇭',
        '🇻🇳', '🇹🇭', '🇲🇾', '🇸🇮', '🇨🇿', '🇭🇺', '🇵🇱', '🇷🇴',
        '🇬🇷', '🇮🇪', '🇫🇮', '🇩🇰'
      ];
      return flags[index] || '';
      
    default:
      return '';
  }
}
