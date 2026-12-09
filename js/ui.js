export function showScreen(id) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.hidden = true;
  });
  document.getElementById(`screen-${id}`).hidden = false;
  window.scrollTo(0, 0);
}

export function el(tag, attrs = {}, ...children) {
  const element = document.createElement(tag);
  
  Object.entries(attrs).forEach(([key, value]) => {
    if (key === 'class') {
      element.className = value;
    } else if (key.startsWith('on')) {
      element.addEventListener(key.substring(2), value);
    } else if (key === 'text') {
      element.textContent = value;
    } else {
      element.setAttribute(key, value);
    }
  });
  
  children.forEach(child => {
    if (typeof child === 'string') {
      element.appendChild(document.createTextNode(child));
    } else {
      element.appendChild(child);
    }
  });
  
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
  use.setAttribute('href', `./assets/icons/icons.svg#${name}`);
  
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
}
