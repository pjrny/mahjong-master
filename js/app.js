import { showScreen, el, toast, clear, goHome } from './ui.js';
import { playNew } from './play.js';
import { renderRankBar } from './progress.js';
import { initRaces } from './races.js';
import { initDaily } from './daily.js';
import { initStats } from './stats.js';
import { initSettings, applyAnimationSetting } from './settings.js';
import { showGuide } from './guide.js';

export function refreshHome() {
  const homeScreen = document.getElementById('screen-home');
  const homeMenu = document.getElementById('home-menu');
  
  // Clear existing content
  clear(homeMenu);
  
  // Add rank bar
  const rankContainer = el('div', { class: 'rank-container' });
  renderRankBar(rankContainer);
  homeMenu.appendChild(rankContainer);
  
  // Add menu items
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
          showScreen(item.id);
        } else {
          // Initialize the screen before showing it
          switch(item.id) {
            case 'races':
              initRaces();
              break;
            case 'daily':
              initDaily();
              break;
            case 'stats':
              initStats();
              break;
            case 'settings':
              initSettings();
              break;
            case 'guide':
              showGuide({force: true});
              return;
          }
          showScreen(item.id);
        }
      }
    }, item.label);
    
    homeMenu.appendChild(button);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  // Apply animation setting at startup
  applyAnimationSetting();
  
  // Show guide for first-time users
  showGuide({ force: false });
  
  // Initial refresh
  refreshHome();
  
  // Listen for home refresh events
  document.addEventListener('mm:home', () => {
    refreshHome();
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
