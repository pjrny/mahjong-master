import { isFree } from './engine.js';
import { renderTile } from './tile-render.js';

// Layout coordinates: a tile covers 2 x 2 grid cells. One cell is ux wide and uy tall,
// with uy = ux * 64/52 so a tile keeps the 52:64 face aspect ratio.
const ASPECT = 64 / 52;

// Compute cell size and offsets so the whole layout fits the container (no scrolling).
export function fitBoard(container, game) {
  const tiles = game.tiles;
  if (tiles.length === 0) return null;
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, maxZ = 0;
  for (const t of tiles) {
    minX = Math.min(minX, t.x); maxX = Math.max(maxX, t.x);
    minY = Math.min(minY, t.y); maxY = Math.max(maxY, t.y);
    maxZ = Math.max(maxZ, t.z);
  }
  const cw = container.clientWidth || Math.max(280, window.innerWidth - 24);
  const ch = container.clientHeight || Math.max(240, window.innerHeight - 220);
  const cols = maxX - minX + 2;
  const rows = maxY - minY + 2;
  // each z level shifts the tile up/left by a fraction of a cell to fake depth
  const depth = 0.12;
  const wUnits = cols + maxZ * depth;
  const hUnits = rows * ASPECT + maxZ * depth;
  const ux = Math.floor(Math.min(cw / wUnits, ch / hUnits) * 10) / 10;
  const uy = ux * ASPECT;
  const dz = ux * depth;
  const width = wUnits * ux;
  const height = hUnits * ux;
  return { ux, uy, dz, minX, minY, maxZ, width, height, tileW: 2 * ux, tileH: 2 * uy };
}

export function renderBoard(container, game, opts) {
  container.innerHTML = '';
  const board = document.createElement('div');
  board.className = 'board' + (opts.noHints ? ' no-hints' : '');
  container.appendChild(board);

  const fit = fitBoard(container, game);
  if (!fit) return;
  const cw = container.clientWidth || window.innerWidth;
  const ch = container.clientHeight || window.innerHeight;
  board.style.width = `${fit.width}px`;
  board.style.height = `${fit.height}px`;
  board.style.left = `${Math.max(0, (cw - fit.width) / 2)}px`;
  board.style.top = `${Math.max(0, (ch - fit.height) / 2)}px`;
  board.style.setProperty('--tw', `${fit.tileW}px`);

  const removing = new Set((opts.anim && opts.anim.removingUids) || []);
  const invalid = new Set((opts.anim && opts.anim.invalidUids) || []);
  const undoing = new Set((opts.anim && opts.anim.undoUids) || []);
  const hints = new Set(opts.hintUids || []);
  const sorted = game.tiles
    .filter(t => !t.removed || removing.has(t.uid))
    .sort((a, b) => a.z - b.z || a.y - b.y || a.x - b.x);

  for (const tile of sorted) {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'tile';
    el.dataset.uid = tile.uid;
    el.innerHTML = renderTile(tile, opts.symbolSetId || 'traditional', opts.customMap || {});
    el.style.left = `${(tile.x - fit.minX) * fit.ux + (fit.maxZ - tile.z) * fit.dz}px`;
    el.style.top = `${(tile.y - fit.minY) * fit.uy + (fit.maxZ - tile.z) * fit.dz}px`;
    el.style.width = `${fit.tileW}px`;
    el.style.height = `${fit.tileH}px`;
    el.style.zIndex = String(tile.z * 100 + Math.round(tile.y) + 1);

    const free = !tile.removed && isFree(game, tile);
    el.classList.add(free ? 'free' : 'blocked');
    el.setAttribute('aria-label', `${String(tile.face).replace('-', ' ')}${tile.red ? ' red' : ''}${free ? '' : ', blocked'}`);
    el.setAttribute('aria-pressed', opts.selectedUid === tile.uid ? 'true' : 'false');
    if (!free) el.setAttribute('aria-disabled', 'true');
    if (opts.selectedUid === tile.uid) el.classList.add('selected');
    if (hints.has(tile.uid)) el.classList.add('hint');
    if (opts.anim && opts.anim.deal) {
      el.style.setProperty('--row-delay', `${Math.round(tile.y / 2) * 10}ms`);
      el.classList.add('deal');
    }
    if (removing.has(tile.uid)) el.classList.add('removing');
    if (invalid.has(tile.uid)) el.classList.add('invalid');
    if (undoing.has(tile.uid)) el.classList.add('undo');
    el.addEventListener('click', () => opts.onTileClick(tile));
    board.appendChild(el);
  }
}
