import { createGame, removePair, undo, findHint, shuffleRemaining, getStatus, hintsAllowed, undoAllowed, isFree, canMatch } from './engine.js';
import { setupRuleset, onPairRemoved } from './rulesets.js';
import { renderBoard, getZoom, setZoom } from './render.js';
import { computeScore, formatTime } from './score.js';
import { mulberry32 } from './rng.js';
import { toast, icon } from './ui.js';

let gameInterval = null;
let teardown = null;

function button(label, iconName, onClick) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'btn';
  b.appendChild(icon(iconName));
  b.appendChild(document.createTextNode(label));
  b.setAttribute('aria-label', label);
  b.addEventListener('click', onClick);
  return b;
}

// opts: { rulesetId, layoutId, seed, difficulty, symbolSetId, customMap, timeLimit?, onFinish(result) }
export function startGame(opts) {
  if (gameInterval) clearInterval(gameInterval);
  if (teardown) teardown();

  const screen = document.getElementById('screen-game');
  screen.innerHTML = '';

  const game = createGame(opts);
  setupRuleset(opts.rulesetId, game, mulberry32(opts.seed + 7));
  game.bonusScore = game.bonusScore || 0;
  game.pairsRemoved = 0;
  game.status = 'playing';
  const totalPairs = game.tiles.length / 2;

  let selectedUid = null;
  let hintUids = null;
  let finished = false;

  // --- UI ---
  const topBar = document.createElement('div');
  topBar.className = 'topbar';
  const timerEl = document.createElement('div');
  timerEl.className = 'timer';
  timerEl.setAttribute('role', 'timer');
  timerEl.appendChild(icon('icon-time'));
  const timerText = document.createElement('span');
  timerText.className = 'timer-text';
  timerText.textContent = '0:00';
  timerEl.appendChild(timerText);
  const remainingEl = document.createElement('div');
  remainingEl.className = 'remaining';
  const bonusEl = document.createElement('div');
  bonusEl.className = 'bonus';
  topBar.append(timerEl, remainingEl, bonusEl);

  const boardContainer = document.createElement('div');
  boardContainer.className = 'board-container';

  const bottomBar = document.createElement('div');
  bottomBar.className = 'bottombar';

  let zoom = getZoom();
  let zoomButton = null;

  function finish(extra) {
    if (finished) return;
    finished = true;
    clearInterval(gameInterval);
    const seconds = Math.floor((Date.now() - game.startedAt) / 1000);
    const { baseScore, breakdown } = computeScore({
      pairsRemoved: game.pairsRemoved, totalPairs, seconds,
      hintsUsed: game.hintsUsed, undosUsed: game.undosUsed,
      difficulty: opts.difficulty, won: !!extra.won
    });
    const bonusScore = game.bonusScore || 0;
    opts.onFinish({
      won: false, quit: false, timeUp: false, ...extra,
      seconds, game, base: baseScore, baseScore, bonusScore, total: baseScore + bonusScore, breakdown
    });
  }

  bottomBar.append(
    button('Undo', 'undo', () => {
      if (finished) return;
      if (!undoAllowed(game)) { toast('Undo is not allowed on this difficulty'); return; }
      const restored = undo(game);
      if (!restored) { toast('Nothing to undo'); return; }
      game.undosUsed++;
      game.pairsRemoved = Math.max(0, game.pairsRemoved - 1);
      selectedUid = null; hintUids = null;
      render({ anim: { undoUids: restored.map(t => t.uid) } });
    }),
    button('Hint', 'hint', () => {
      if (finished) return;
      if (game.hintsUsed >= hintsAllowed(game)) { toast(hintsAllowed(game) === 0 ? 'No hints in this mode' : 'No hints left'); return; }
      const hint = findHint(game);
      if (!hint) { toast('No moves left - try Shuffle'); return; }
      game.hintsUsed++;
      selectedUid = null;
      hintUids = [hint[0].uid, hint[1].uid];
      render();
      // the hinted pair may be off-screen on a zoomed board: pan to it
      const hinted = boardContainer.querySelector('.tile.hint');
      if (hinted && hinted.scrollIntoView) hinted.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }),
    button('Shuffle', 'shuffle', () => {
      if (finished) return;
      shuffleRemaining(game, mulberry32(game.seed + game.shuffles + 1));
      selectedUid = null; hintUids = null;
      render();
      const b = boardContainer.querySelector('.board');
      if (b) { b.classList.add('shuffling'); setTimeout(() => b.classList.remove('shuffling'), 250); }
    }),
    zoomButton = button('Zoom', 'zoom', () => {
      zoom = zoom === 'large' ? 'fit' : 'large';
      setZoom(zoom);
      zoomButton.setAttribute('aria-pressed', String(zoom === 'large'));
      render({ recenter: true });
    }),
    button('Menu', 'home', () => {
      if (finished) return;
      finished = true;
      clearInterval(gameInterval);
      opts.onFinish({
        won: false, quit: true, seconds: Math.floor((Date.now() - game.startedAt) / 1000),
        game, base: 0, baseScore: 0, bonusScore: game.bonusScore || 0, total: 0, breakdown: null
      });
    })
  );
  zoomButton.setAttribute('aria-pressed', String(zoom === 'large'));
  zoomButton.setAttribute('aria-label', 'Zoom: toggle large tiles');
  screen.append(topBar, boardContainer, bottomBar);

  // --- timer (61a icon, 61b css classes, 61c countdown) ---
  const updateTimer = () => {
    const elapsed = Math.floor((Date.now() - game.startedAt) / 1000);
    if (typeof opts.timeLimit === 'number' && opts.timeLimit > 0) {
      const shown = Math.max(0, opts.timeLimit - elapsed);
      timerEl.classList.toggle('warn', shown < 30);
      timerEl.classList.toggle('urgent', shown < 10);
      timerText.textContent = formatTime(shown);
      if (shown === 0 && !finished) {
        game.status = 'timeup';
        finish({ timeUp: true });
      }
    } else {
      timerEl.classList.remove('warn', 'urgent');
      timerText.textContent = formatTime(elapsed);
    }
  };
  updateTimer();
  gameInterval = setInterval(updateTimer, 1000);

  // --- board ---
  function render(extra = {}) {
    renderBoard(boardContainer, game, {
      symbolSetId: opts.symbolSetId,
      customMap: opts.customMap || {},
      noHints: opts.difficulty === 'expert',
      selectedUid,
      hintUids,
      zoom,
      recenter: !!extra.recenter,
      anim: extra.anim || null,
      onTileClick
    });
    remainingEl.textContent = `${game.tiles.filter(t => !t.removed).length} tiles`;
    bonusEl.textContent = `Bonus: ${game.bonusScore || 0}`;
  }

  function onTileClick(tile) {
    if (finished || tile.removed) return;
    if (!isFree(game, tile)) { toast('That tile is blocked'); return; }
    hintUids = null;
    const first = selectedUid === null ? null : game.tiles.find(t => t.uid === selectedUid);
    if (!first) { selectedUid = tile.uid; render(); return; }
    if (first.uid === tile.uid) { selectedUid = null; render(); return; }
    if (canMatch(game, first, tile) && removePair(game, first, tile)) {
      game.pairsRemoved++;
      selectedUid = null;
      const res = onPairRemoved(opts.rulesetId, game, first, tile) || {};
      if (res.events && res.events.length) toast(res.events.join(', '));
      render({ anim: { removingUids: [first.uid, tile.uid] } });
      setTimeout(() => {
        if (finished) return;
        render();
        const status = getStatus(game);
        if (status === 'won') { game.status = 'won'; finish({ won: true }); }
        else if (status === 'stuck') toast('No moves left - use Shuffle or Undo');
      }, 180);
    } else {
      // not a match: shake both, keep the newly tapped tile selected
      selectedUid = tile.uid;
      render({ anim: { invalidUids: [first.uid, tile.uid] } });
    }
  }

  // re-fit when the screen becomes visible (it is hidden while the game is created) or the viewport changes
  const onScreen = (e) => { if (e.detail && e.detail.id === 'game' && !finished) render(); };
  let resizeTimer = null;
  const onResize = () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { if (!finished) render(); }, 120); };
  document.addEventListener('mm:screen', onScreen);
  window.addEventListener('resize', onResize);
  teardown = () => {
    finished = true;
    document.removeEventListener('mm:screen', onScreen);
    window.removeEventListener('resize', onResize);
  };

  render({ anim: { deal: true } });
}

export function stopGame() {
  if (gameInterval) clearInterval(gameInterval);
  if (teardown) teardown();
  teardown = null;
}
