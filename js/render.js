import { isFree } from './engine.js';
import { renderTile } from './tile-render.js';

export function renderBoard(container, game, opts) {
  // Clear container
  container.innerHTML = '';
  
  // Create board div
  const board = document.createElement('div');
  board.className = 'board';
  container.appendChild(board);
  
  // Fit board to container
  fitBoard(container, game);
  
  // Get all non-removed tiles
  const tiles = game.tiles.filter(tile => !tile.removed);
  
  // Render each tile
  for (const tile of tiles) {
    const tileEl = document.createElement('button');
    tileEl.className = 'tile';
    tileEl.dataset.uid = tile.uid;
    
    // Set tile content
    tileEl.innerHTML = renderTile(tile, opts.symbolSetId || 'traditional', opts.customMap || {});
    
    // Set tile position and size
    tileEl.style.left = `${tile.x * 0.5}px`;
    tileEl.style.top = `${tile.y * 0.5}px`;
    tileEl.style.width = `${2 * 0.5}px`;
    tileEl.style.height = `${2.6 * 0.5}px`;
    
    // Set z-index
    tileEl.style.zIndex = `${tile.z * 100 + tile.x}`;
    
    // Add classes
    if (isFree(game, tile)) {
      tileEl.classList.add('free');
    } else {
      tileEl.classList.add('blocked');
    }
    
    if (opts.selectedUid === tile.uid) {
      tileEl.classList.add('selected');
    }
    
    if (opts.hintUids && opts.hintUids.includes(tile.uid)) {
      tileEl.classList.add('hint');
    }
    
    // Add animation classes
    if (opts.anim?.deal) {
      const rowIndex = Math.round(tile.y / 2);
      tileEl.style.setProperty('--row-delay', `${rowIndex * 10}ms`);
      tileEl.classList.add('deal');
    }
    
    if (opts.anim?.removingUids?.includes(tile.uid)) {
      tileEl.classList.add('removing');
    }
    
    if (opts.anim?.undoUids?.includes(tile.uid)) {
      tileEl.classList.add('undo');
    }
    
    // Add click handler
    tileEl.addEventListener('click', () => {
      opts.onTileClick(tile);
    });
    
    board.appendChild(tileEl);
  }
}

export function fitBoard(container, game) {
  // Get all tiles (including removed ones)
  const tiles = game.tiles;
  
  if (tiles.length === 0) return;
  
  // Compute bounds
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  
  for (const tile of tiles) {
    minX = Math.min(minX, tile.x);
    maxX = Math.max(maxX, tile.x);
    minY = Math.min(minY, tile.y);
    maxY = Math.max(maxY, tile.y);
  }
  
  // Calculate unit size
  const containerWidth = container.clientWidth || window.innerWidth;
  const containerHeight = container.clientHeight || window.innerHeight;
  
  const width = maxX - minX + 4; // Add padding
  const height = maxY - minY + 4; // Add padding
  
  const unit = Math.min(
    containerWidth / width,
    containerHeight / height
  );
  
  // Apply to board
  const board = container.querySelector('.board');
  if (board) {
    board.style.width = `${width * unit}px`;
    board.style.height = `${height * unit}px`;
    board.style.left = `${minX * unit}px`;
    board.style.top = `${minY * unit}px`;
  }
}
