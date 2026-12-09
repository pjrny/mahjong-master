import { showScreen, goHome } from './ui.js';
import { loadState, updateState } from './storage.js';

const slides = [
  {
    title: 'Welcome',
    content: [
      'Clear all tiles by matching pairs.',
      'Select two matching free tiles to remove them.',
      'Win by clearing the entire board.'
    ]
  },
  {
    title: 'Free Tiles',
    content: [
      'A tile is free if nothing is on top of it.',
      'And its left side OR right side is open.',
      'Only free tiles can be matched.'
    ]
  },
  {
    title: 'Matching',
    content: [
      'Same tiles match.',
      'Any flower matches any flower.',
      'Any season matches any season.'
    ]
  },
  {
    title: 'Tools',
    content: [
      'Undo: Revert your last move.',
      'Hint: Show a matching pair.',
      'Shuffle: Redistribute remaining tiles.',
      'All deals are solvable.'
    ]
  },
  {
    title: 'Ranks and Bonuses',
    content: [
      'Earn XP by playing games.',
      'Unlock ranks as you progress.',
      'Each variation has unique bonuses.',
      'Complete races for extra points.'
    ]
  }
];

export function showGuide({ force = false } = {}) {
  if (!force && loadState().settings.guideSeen) return false;

  const screen = document.getElementById('screen-guide');
  let body = screen.querySelector('.guide-body');
  if (!body) {
    body = document.createElement('div');
    body.className = 'guide-body';
    screen.insertBefore(body, screen.firstChild);
  }
  let index = 0;

  function finishGuide() {
    const box = body.querySelector('#guide-checkbox');
    if (box && box.checked) {
      updateState((state) => { state.settings.guideSeen = true; });
    }
    goHome();
  }

  function draw() {
    const slide = slides[index];
    const last = index === slides.length - 1;
    body.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'slide';

    const img = document.createElement('img');
    img.className = 'howto-img';
    img.src = `./assets/ui/howto-${index + 1}.svg`;
    img.alt = '';
    img.setAttribute('aria-hidden', 'true');

    const h = document.createElement('h2');
    h.textContent = slide.title;

    const content = document.createElement('div');
    content.className = 'content';
    slide.content.forEach((line) => {
      const p = document.createElement('p');
      p.textContent = line;
      content.appendChild(p);
    });

    const dots = document.createElement('div');
    dots.className = 'dots';
    dots.setAttribute('aria-hidden', 'true');
    slides.forEach((_, i) => {
      const d = document.createElement('span');
      d.className = 'dot' + (i === index ? ' active' : '');
      dots.appendChild(d);
    });

    wrap.append(img, h, content, dots);

    if (last) {
      const label = document.createElement('div');
      label.className = 'checkbox-container';
      label.innerHTML = '<label><input type="checkbox" id="guide-checkbox" checked> Do not show this again</label>';
      wrap.appendChild(label);
    }

    const buttons = document.createElement('div');
    buttons.className = 'buttons';
    if (index > 0) {
      const back = document.createElement('button');
      back.type = 'button';
      back.className = 'btn';
      back.textContent = 'Previous';
      back.addEventListener('click', () => { index--; draw(); });
      buttons.appendChild(back);
    }
    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'btn primary';
    next.textContent = last ? 'Start playing' : 'Next';
    next.addEventListener('click', () => { if (last) finishGuide(); else { index++; draw(); } });
    buttons.appendChild(next);
    wrap.appendChild(buttons);
    body.appendChild(wrap);
  }

  draw();
  showScreen('guide');
  return true;
}
