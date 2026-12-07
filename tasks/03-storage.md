# Task 03: storage
Files: js/storage.js

Implement js/storage.js exactly as in SPEC.md contracts. `defaultState()` returns the full shape (settings.variation 'classic', difficulty 'normal', animations true, guideSeen false, symbolSet all 'traditional', customMaps empty objects per variation, americanCard 'yearly-2026'; profile {xp:0, rank:'Novice'}; stats per variation {played:0, wins:0, bestScore:0, bestTimes:{}, totalSeconds:0}; achievements {}; daily {lastDate:null, streak:0, results:{}}; races per variation {}; savedGame null).
loadState reads localStorage key 'mahjongMaster', JSON.parse in try/catch, migrates via a `migrate(state)` function (if schemaVersion missing or lower, merge onto defaultState deeply and set schemaVersion), falls back to defaultState. saveState writes JSON (catch quota errors, return false). updateState(fn) loads, deep-clones (JSON), calls fn(clone), saves, returns clone. exportJson returns pretty JSON string of the state. importJson(text) parses, validates it is an object with numeric schemaVersion, migrates, saves, returns {ok:true} or {ok:false, error:string}. resetState saves defaultState and returns it.
This is the ONLY module that touches localStorage.

Acceptance criteria:
- Corrupt JSON in storage never throws.
- Exports exactly: STORAGE_KEY, SCHEMA_VERSION, defaultState, loadState, saveState, updateState, exportJson, importJson, resetState.

Follow CONVENTIONS.md and the Module contracts in SPEC.md exactly. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response.
