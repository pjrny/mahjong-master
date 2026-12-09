import { showScreen, el, toast, clear, goHome } from './ui.js';
import { playNew } from './play.js';
import { renderRankBar } from './progress.js';
import { initRaces } from './races.js';
import { initDaily } from './daily.js';
import { initStats } from './stats.js';
import { initSettings, applyAnimationSetting } from './settings.js';
import { showGuide } from './guide.js';
import { RULESETS } from './rulesets.js';
import { loadState } from './storage.js';

export function refreshHome() {
  const homeScreen = document.getElementById('screen-home');
  const homeMenu = document.getElementById('home-menu');
  
  // Add home hero image once at the top
  if (!homeScreen.querySelector('.home-hero')) {
    const heroImg = el('img', { 
      class: 'home-hero',
      src: './assets/ui/home-hero.svg', 
      alt: '',
      'aria-hidden': 'true'
    });
    // Apply inline styles for the hero image
    heroImg.style.maxWidth = '320px';
    heroImg.style.width = '100%';
    heroImg.style.display = 'block';
    heroImg.style.margin = 'auto';
    
    homeScreen.insertBefore(heroImg, homeMenu);
  }
  
  // Ensure season banner exists at the top of home screen
  if (!homeScreen.querySelector('.season-banner')) {
    const banner = el('div', { class: 'season-banner', 'aria-hidden': 'true' });
    homeScreen.insertBefore(banner, homeMenu);
  }
  
  // Apply seasonal banner
  applySeasonBanner();
  
  // Clear existing content
  clear(homeMenu);
  
  // Add rank bar
  const rankContainer = el('div', { class: 'rank-container' });
  renderRankBar(rankContainer);
  homeMenu.appendChild(rankContainer);
  
  // Add variation name
  const state = loadState();
  const currentRuleset = RULESETS[state.settings.variation];
  if (currentRuleset) {
    const variationTitle = el('h2', {}, currentRuleset.name);
    homeMenu.appendChild(variationTitle);
  }
  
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
    }, [icon(item.id, item.label), item.label]);
    
    // Add aria-label to button for accessibility
    button.setAttribute('aria-label', item.label);
    homeMenu.appendChild(button);
  });
}

export function applySeasonBanner() {
  const state = loadState();
  
  // Only apply seasonal banner for American variation with seasonal cards
  if (state.settings.variation === 'american' && 
      state.settings.americanCard &&
      ['seasonal-spring', 'seasonal-summer', 'seasonal-halloween', 'seasonal-winter'].includes(state.settings.americanCard)) {
    
    const season = state.settings.americanCard.split('-')[1]; // Extract spring/summer/halloween/winter
    document.body.style.setProperty('--banner-img', `url('./assets/backgrounds/bg-season-${season}.svg')`);
  } else {
    document.body.style.setProperty('--banner-img', `url('./assets/backgrounds/bg-cream.svg')`);
  }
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
  
  // Add back buttons to all non-home screens (only if not already present)
  document.querySelectorAll('.screen:not(#screen-home)').forEach(screen => {
    // Check if back button already exists to prevent duplicates
    if (!screen.querySelector('.back-button')) {
      const backButton = el('button', { 
        class: 'btn back-button',
        onclick: goHome
      }, [icon('back', 'Back'), 'Back']);
    
      // Add aria-label to back button for accessibility
      backButton.setAttribute('aria-label', 'Back');
      
      screen.appendChild(backButton);
    }
  });
});

// Register service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    try {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    } catch (e) {}
  });
}
