export function showScreen(id) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.hidden = true;
  });
  const target = document.getElementById(`screen-${id}`);
  target.hidden = false;
  // let screens (settings) rebuild first; the Back button is added afterwards
  document.dispatchEvent(new CustomEvent('mm:screen', { detail: { id } }));
  // One shared Back button lives after the screens (screens rebuild their content with innerHTML,
  // so a button inside a screen would be wiped). It is shown on every sub-screen except home/game.
  let back = document.getElementById('back-button');
  if (!back) {
    back = el('button', { class: 'btn back-button', id: 'back-button', type: 'button', 'aria-label': 'Back', onclick: goHome }, [icon('back'), 'Back']);
    document.getElementById('app').appendChild(back);
  }
  back.hidden = (id === 'home' || id === 'game');
  const main = document.getElementById('app');
  if (main) main.scrollTop = 0;
  window.scrollTo(0, 0);
}

export function el(tag, attrs = {}, ...children) {
  const element = document.createElement(tag);
  
  Object.entries(attrs).forEach(([key, value]) => {
    if (key === 'class' || key === 'className') {
      element.className = value;
    } else if (key.startsWith('on')) {
      element.addEventListener(key.substring(2), value);
    } else if (key === 'text') {
      element.textContent = value;
    } else {
      element.setAttribute(key, value);
    }
  });
  
  // children may be nodes, strings/numbers, null/false (skipped) or arrays of those
  const add = (child) => {
    if (child === null || child === undefined || child === false) return;
    if (Array.isArray(child)) { child.forEach(add); return; }
    if (typeof child === 'object') { element.appendChild(child); return; }
    element.appendChild(document.createTextNode(String(child)));
  };
  children.forEach(add);
  
  return element;
}

export function toast(message, ms = 2000) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  toast.setAttribute('role', 'status');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, ms);
}

export function clear(node) {
  while (node.firstChild) {
    node.removeChild(node.firstChild);
  }
}

export function icon(name, label) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.classList.add('icon');
  
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', `./assets/icons/icons.svg#${name.startsWith('icon-') ? name : 'icon-' + name}`);
  
  svg.appendChild(use);
  
  if (label) {
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', label);
  } else {
    svg.setAttribute('aria-hidden', 'true');
  }
  
  return svg;
}

export function iconButton(name, text, onClick) {
  const button = document.createElement('button');
  button.classList.add('btn');
  button.addEventListener('click', onClick);
  
  button.appendChild(icon(name, text));
  button.appendChild(document.createTextNode(text));
  
  return button;
}

export function goHome() {
  showScreen('home');
  document.dispatchEvent(new CustomEvent('mm:home'));
}
