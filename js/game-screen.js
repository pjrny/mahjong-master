import { createGame, removePair, undo, findHint, shuffleRemaining, getStatus, hintsAllowed, undoAllowed } from './engine.js';
import { setupRuleset, onPairRemoved } from './rulesets.js';
import { renderBoard } from './render.js';
import { symbolFor } from './symbols.js';
import { computeScore } from './score.js';
import { mulberry32 } from './rng.js';
import { showScreen, toast, icon } from './ui.js';
import { formatTime } from './score.js';

let gameInterval = null;
let currentGame = null;
let selectedTile = null;

export function startGame(opts) {
  // Clear any existing interval
  if (gameInterval) {
    clearInterval(gameInterval);
  }

  // Clear the game screen
  const gameScreen = document.getElementById('screen-game');
  gameScreen.innerHTML = '';

  // Create game
  currentGame = createGame(opts);
  setupRuleset(opts.rulesetId, currentGame);

  // Create UI elements
  const topBar = document.createElement('div');
  topBar.className = 'topbar';
  
  const timerEl = document.createElement('div');
  timerEl.className = 'timer';
  timerEl.appendChild(icon('time'));
  const timerText = document.createElement('span');
  timerText.className = 'timer-text';
  timerEl.appendChild(timerText);
  timerText.textContent = '0:00';
  
  const remainingEl = document.createElement('div');
  remainingEl.className = 'remaining';
  remainingEl.textContent = `${currentGame.tiles.filter(t => !t.removed).length} tiles`;
  
  const bonusEl = document.createElement('div');
  bonusEl.className = 'bonus';
  bonusEl.textContent = 'Bonus: 0';
  
  topBar.appendChild(timerEl);
  topBar.appendChild(remainingEl);
  topBar.appendChild(bonusEl);
  
  const boardContainer = document.createElement('div');
  boardContainer.className = 'board-container';
  
  const bottomBar = document.createElement('div');
  bottomBar.className = 'bottombar';
  
  const undoBtn = document.createElement('button');
  undoBtn.className = 'btn';
  undoBtn.addEventListener('click', () => {
    if (undoAllowed(currentGame)) {
      const restored = undo(currentGame);
      if (restored) {
        currentGame.undosUsed++;
        render({ anim: { undoUids: [restored[0].uid, restored[1].uid] } });
      } else {
        toast('No moves to undo');
      }
    } else {
      toast('Undo not allowed on this difficulty');
    }
  });
  
  const hintBtn = document.createElement('button');
  hintBtn.className = 'btn';
  hintBtn.addEventListener('click', () => {
    if (currentGame.hintsUsed < hintsAllowed(currentGame)) {
      const hint = findHint(currentGame);
      if (hint) {
        currentGame.hintsUsed++;
        render({ hintUids: [hint[0].uid, hint[1].uid] });
        setTimeout(() => {
          render();
        }, 1000);
      } else {
        toast('No hint available');
      }
    } else {
      toast('No hints left');
    }
  });
  
  const shuffleBtn = document.createElement('button');
  shuffleBtn.className = 'btn';
  shuffleBtn.addEventListener('click', () => {
    shuffleRemaining(currentGame, mulberry32(currentGame.seed + currentGame.shuffles + 1));
    
    // Add shuffling class to board for 250ms
    boardContainer.querySelector('.board').classList.add('shuffling');
    setTimeout(() => {
      boardContainer.querySelector('.board').classList.remove('shuffling');
    }, 250);
    
    render();
  });
  
  const menuBtn = document.createElement('button');
  menuBtn.className = 'btn';
  menuBtn.addEventListener('click', () => {
    if (gameInterval) {
      clearInterval(gameInterval);
    }
    opts.onFinish({ won: false, quit: true, seconds: Math.floor((Date.now() - currentGame.startedAt) / 1000), game: currentGame });
  });
  
  undoBtn.appendChild(icon('undo', 'Undo'));
  undoBtn.appendChild(document.createTextNode('Undo'));
  undoBtn.setAttribute('aria-label', 'Undo');
  
  hintBtn.appendChild(icon('hint', 'Hint'));
  hintBtn.appendChild(document.createTextNode('Hint'));
  hintBtn.setAttribute('aria-label', 'Hint');
  
  shuffleBtn.appendChild(icon('shuffle', 'Shuffle'));
  shuffleBtn.appendChild(document.createTextNode('Shuffle'));
  shuffleBtn.setAttribute('aria-label', 'Shuffle');
  
  menuBtn.appendChild(icon('home', 'Menu'));
  menuBtn.appendChild(document.createTextNode('Menu'));
  menuBtn.setAttribute('aria-label', 'Menu');
  
  bottomBar.appendChild(undoBtn);
  bottomBar.appendChild(hintBtn);
  bottomBar.appendChild(shuffleBtn);
  bottomBar.appendChild(menuBtn);
  
  gameScreen.appendChild(topBar);
  gameScreen.appendChild(boardContainer);
  gameScreen.appendChild(bottomBar);
  
  // Start timer
  let seconds = 0;
  const updateTimer = () => {
    const elapsed = Math.floor((Date.now() - currentGame.startedAt) / 1000);
    
    if (typeof opts.timeLimit === 'number' && opts.timeLimit > 0) {
      const shown = Math.max(0, opts.timeLimit - elapsed);
      timerEl.classList.toggle('warn', shown < 30);
      timerEl.classList.toggle('urgent', shown < 10);
      if (timerText) {
        timerText.textContent = formatTime(shown);
      } else {
        timerEl.textContent = formatTime(shown);
      }
    } else {
      seconds = elapsed;
      timerEl.classList.remove('warn', 'urgent');
      if (timerText) {
        timerText.textContent = formatTime(seconds);
      } else {
        timerEl.textContent = formatTime(seconds);
      }
    }
  };
  
  updateTimer();
  gameInterval = setInterval(updateTimer, 1000);
  
  // Render initial board
  render({ anim: { deal: true } });
  
  function render(extraOpts = {}) {
    const symbolSetId = opts.symbolSetId;
    const customMap = opts.customMap || {};
    
    // Add no-hints class for expert difficulty
    if (opts.difficulty === 'expert') {
      boardContainer.classList.add('no-hints');
    }
    
    renderBoard(boardContainer, currentGame, {
      symbolSetId: symbolSetId,
      customMap: customMap,
      selectedUid: selectedTile ? selectedTile.uid : null,
      hintUids: extraOpts.hintUids || null,
      anim: extraOpts.anim || null,
      onTileClick: (tile) => {
        if (selectedTile === null) {
          // Select first tile
          selectedTile = tile;
        } else if (selectedTile.uid === tile.uid) {
          // Deselect if clicking the same tile
          selectedTile = null;
        } else {
          // Try to match tiles
          if (removePair(currentGame, selectedTile, tile)) {
            // Match found - remove tiles
            const events = onPairRemoved(opts.rulesetId, currentGame, selectedTile, tile);
            
            // Add removing class and re-render after delay
            render({ 
              selectedUid: null,
              anim: { removingUids: [selectedTile.uid, tile.uid] }
            });
            
            setTimeout(() => {
              render();
              
              // Show any events
              if (events && events.length > 0) {
                toast(events.join(', '));
              }
              
              // Update bonus score display
              updateBonusDisplay();
              
              // Check game status
              const status = getStatus(currentGame);
              if (status === 'won') {
                if (gameInterval) {
                  clearInterval(gameInterval);
                }
                const baseScore = computeScore({
                  pairsRemoved: currentGame.history.length,
                  totalPairs: currentGame.tiles.length / 2,
                  seconds,
                  hintsUsed: currentGame.hintsUsed,
                  undosUsed: currentGame.undosUsed,
                  difficulty: opts.difficulty,
                  won: true
                });
                opts.onFinish({ 
                  won: true, 
                  seconds, 
                  game: currentGame, 
                  base: baseScore 
                });
              } else if (status === 'stuck') {
                toast('No moves left - shuffle or undo');
              }
            }, 180);
          } else {
            // Not a match - select new tile
            selectedTile = tile;
            
            // Add invalid class to both tiles for 200ms
            render({ 
              selectedUid: null,
              anim: { 
                removingUids: [selectedTile.uid, tile.uid],
                invalid: true
              } 
            });
            
            setTimeout(() => {
              render();
            }, 200);
          }
        }
      }
    });
    
    // Update remaining tiles display
    const remaining = currentGame.tiles.filter(t => !t.removed).length;
    remainingEl.textContent = `${remaining} tiles`;
    
    // Add aria-labels to tile buttons
    const board = boardContainer.querySelector('.board');
    if (board) {
      const tileButtons = board.querySelectorAll('.tile-button');
      tileButtons.forEach(button => {
        const tileUid = button.dataset.uid;
        const tile = currentGame.tiles.find(t => t.uid === tileUid);
        if (tile) {
          // Get the face description for aria-label
          let label = '';
          if (tile.face.startsWith('flower') || tile.face.startsWith('season')) {
            label = `${tile.face}`;
          } else {
            const symbol = symbolFor(tile.face, symbolSetId, customMap);
            label = `${symbol} ${tile.face}`;
          }
          
          button.setAttribute('aria-label', label);
          
          // Add aria-pressed for selected tiles
          if (selectedTile && selectedTile.uid === tileUid) {
            button.setAttribute('aria-pressed', 'true');
          } else {
            button.setAttribute('aria-pressed', 'false');
          }
          
          // Add aria-disabled for blocked tiles
          if (tile.removed || !tile.free) {
            button.setAttribute('aria-disabled', 'true');
          } else {
            button.removeAttribute('aria-disabled');
          }
        }
      });
    }
  }
  
  function updateBonusDisplay() {
    // This would be updated based on bonus events from onPairRemoved
    // For now, we'll just show the current bonus score
    const bonus = currentGame.history.length * 10; // Placeholder calculation
    bonusEl.textContent = `Bonus: ${bonus}`;
  }
}
