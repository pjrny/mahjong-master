import { showScreen, el, toast, clear, goHome } from './ui.js';
import { playNew } from './play.js';

document.addEventListener('DOMContentLoaded', () => {
  const homeMenu = document.getElementById('home-menu');
  
  const menuItems = [
    { id: 'game', label: 'Play' },
    { id: 'races', label: 'Timed Races' },
    { id: 'daily', label: 'Daily Challenge' },
    { id: 'stats', label: 'My Stats' },
    { id: 'guide', label: 'How to Play' },
    { id: 'settings', label: 'Settings' }
  ];
  
  menuItems.forEach(item => {
    const button = el('button', { 
      class: 'btn',
      onclick: () => {
        if (item.id === 'game') {
          playNew();
        } else {
          showScreen(item.id);
        }
      }
    }, item.label);
    
    homeMenu.appendChild(button);
  });
  
  // Add back buttons to all non-home screens
  document.querySelectorAll('.screen:not(#screen-home)').forEach(screen => {
    const backButton = el('button', { 
      class: 'btn',
      onclick: goHome
    }, 'Back');
    
    screen.appendChild(backButton);
  });
});
