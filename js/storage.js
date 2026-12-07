export const STORAGE_KEY = 'mahjongMaster';
export const SCHEMA_VERSION = 1;

function defaultState() {
  return {
    schemaVersion: SCHEMA_VERSION,
    settings: {
      variation: 'classic',
      difficulty: 'normal',
      animations: true,
      guideSeen: false,
      symbolSet: {
        classic: 'traditional',
        riichi: 'traditional',
        chinese: 'traditional',
        american: 'traditional'
      },
      customMaps: {
        classic: {},
        riichi: {},
        chinese: {},
        american: {}
      },
      americanCard: 'yearly-2026'
    },
    profile: {
      xp: 0,
      rank: 'Novice'
    },
    stats: {
      classic: {
        played: 0,
        wins: 0,
        bestScore: 0,
        bestTimes: {},
        totalSeconds: 0
      },
      riichi: {
        played: 0,
        wins: 0,
        bestScore: 0,
        bestTimes: {},
        totalSeconds: 0
      },
      chinese: {
        played: 0,
        wins: 0,
        bestScore: 0,
        bestTimes: {},
        totalSeconds: 0
      },
      american: {
        played: 0,
        wins: 0,
        bestScore: 0,
        bestTimes: {},
        totalSeconds: 0
      }
    },
    achievements: {},
    daily: {
      lastDate: null,
      streak: 0,
      results: {}
    },
    races: {
      classic: {},
      riichi: {},
      chinese: {},
      american: {}
    },
    savedGame: null
  };
}

function migrate(state) {
  // For now, we only have one schema version
  if (!state.schemaVersion || state.schemaVersion < SCHEMA_VERSION) {
    // Merge the current state with defaultState to ensure all fields are present
    const merged = deepMerge(defaultState(), state);
    merged.schemaVersion = SCHEMA_VERSION;
    return merged;
  }
  return state;
}

function deepMerge(target, source) {
  const result = { ...target };
  
  for (const key in source) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      result[key] = deepMerge(result[key] || {}, source[key]);
    } else {
      result[key] = source[key];
    }
  }
  
  return result;
}

export function loadState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return defaultState();
    }
    
    const parsed = JSON.parse(stored);
    return migrate(parsed);
  } catch (e) {
    // Corrupt JSON in storage never throws
    return defaultState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (e) {
    // Handle quota errors
    return false;
  }
}

export function updateState(fn) {
  const currentState = loadState();
  const newState = JSON.parse(JSON.stringify(currentState)); // Deep clone
  fn(newState);
  saveState(newState);
  return newState;
}

export function exportJson() {
  const state = loadState();
  return JSON.stringify(state, null, 2);
}

export function importJson(text) {
  try {
    const parsed = JSON.parse(text);
    
    if (typeof parsed !== 'object' || parsed === null) {
      return { ok: false, error: 'Invalid JSON format' };
    }
    
    if (typeof parsed.schemaVersion !== 'number') {
      return { ok: false, error: 'Missing or invalid schemaVersion' };
    }
    
    const migrated = migrate(parsed);
    saveState(migrated);
    
    return { ok: true };
  } catch (e) {
    return { ok: false, error: 'Invalid JSON' };
  }
}

export function resetState() {
  const newState = defaultState();
  saveState(newState);
  return newState;
}
