import { showScreen } from './ui.js';
import { loadState, updateState } from './storage.js';
import { RULESETS, getRuleset } from './rulesets.js';
import { cardList } from './cards.js';
import { showGuide } from './guide.js';
import { renderSymbolSettings } from './settings-symbols.js';
import { renderDataSettings } from './settings-data.js';

export function initSettings() {
  const screen = document.getElementById('screen-settings');
  
  function render() {
    const state = loadState();
    
    // Clear existing content
    screen.innerHTML = '';
    
    // Variation section
    const variationSection = document.createElement('div');
    variationSection.className = 'section';
    
    const variationTitle = document.createElement('h3');
    variationTitle.textContent = 'Variation';
    variationSection.appendChild(variationTitle);
    
    const variationButtons = document.createElement('div');
    variationButtons.className = 'radio-buttons';
    
    Object.values(RULESETS).forEach(ruleset => {
      const button = document.createElement('button');
      button.className = `btn ${state.settings.variation === ruleset.id ? 'selected' : ''}`;
      
      // Create container for image and text
      const contentContainer = document.createElement('div');
      contentContainer.style.display = 'flex';
      contentContainer.style.alignItems = 'center';
      contentContainer.style.gap = '8px';
      
      // Add variation art image
      const img = document.createElement('img');
      img.className = 'variation-art';
      img.src = `./assets/ui/variation-${ruleset.id}.svg`;
      img.alt = '';
      img.setAttribute('aria-hidden', 'true');
      img.style.width = '120px';
      img.style.height = '80px';
      img.style.objectFit = 'contain';
      
      // Add text content
      const text = document.createTextNode(ruleset.name);
      
      contentContainer.appendChild(img);
      contentContainer.appendChild(text);
      button.appendChild(contentContainer);
      
      // Add tilt functionality for variation buttons
      button.addEventListener('pointerdown', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const tiltX = Math.max(-6, Math.min(6, (y / rect.height - 0.5) * 12));
        const tiltY = Math.max(-6, Math.min(6, (x / rect.width - 0.5) * -12));
        
        button.style.setProperty('--tilt-x', `${tiltX}deg`);
        button.style.setProperty('--tilt-y', `${tiltY}deg`);
        button.classList.add('tilt');
      });
      
      const handlePointerUp = () => {
        button.classList.remove('tilt');
      };
      
      button.addEventListener('pointerup', handlePointerUp);
      button.addEventListener('pointerleave', handlePointerUp);
      button.addEventListener('pointercancel', handlePointerUp);
      
      button.onclick = () => {
        updateState(s => {
          s.settings.variation = ruleset.id;
        });
        render();
      };
      variationButtons.appendChild(button);
    });
    
    variationSection.appendChild(variationButtons);
    
    // Difficulty section
    const difficultySection = document.createElement('div');
    difficultySection.className = 'section';
    
    const difficultyTitle = document.createElement('h3');
    difficultyTitle.textContent = 'Difficulty';
    difficultySection.appendChild(difficultyTitle);
    
    const difficultyButtons = document.createElement('div');
    difficultyButtons.className = 'radio-buttons';
    
    ['easy', 'normal', 'hard', 'expert'].forEach(diff => {
      const button = document.createElement('button');
      button.className = `btn ${state.settings.difficulty === diff ? 'selected' : ''}`;
      button.textContent = diff.charAt(0).toUpperCase() + diff.slice(1);
      button.onclick = () => {
        updateState(s => {
          s.settings.difficulty = diff;
        });
        render();
      };
      difficultyButtons.appendChild(button);
    });
    
    difficultySection.appendChild(difficultyButtons);
    
    // Animations section
    const animationsSection = document.createElement('div');
    animationsSection.className = 'section';
    
    const animationsTitle = document.createElement('h3');
    animationsTitle.textContent = 'Animations';
    animationsSection.appendChild(animationsTitle);
    
    const animationsToggle = document.createElement('button');
    animationsToggle.className = `btn ${state.settings.animations ? 'selected' : ''}`;
    animationsToggle.textContent = state.settings.animations ? 'On' : 'Off';
    animationsToggle.onclick = () => {
      updateState(s => {
        s.settings.animations = !s.settings.animations;
      });
      applyAnimationSetting();
      render();
    };
    
    animationsSection.appendChild(animationsToggle);
    
    // American card section
    if (state.settings.variation === 'american') {
      const cardSection = document.createElement('div');
      cardSection.className = 'section';
      
      const cardTitle = document.createElement('h3');
      cardTitle.textContent = 'American Card';
      cardSection.appendChild(cardTitle);
      
      const cardButtons = document.createElement('div');
      cardButtons.className = 'radio-buttons';
      
      const cards = cardList('yearly').concat(cardList('seasonal'));
      
      cards.forEach(card => {
        const button = document.createElement('button');
        button.className = `btn card-option ${state.settings.americanCard === card.id ? 'selected' : ''}`;
        
        // Create container for image and text
        const contentContainer = document.createElement('div');
        contentContainer.style.display = 'flex';
        contentContainer.style.flexDirection = 'column';
        contentContainer.style.alignItems = 'center';
        
        // Add card cover image
        const img = document.createElement('img');
        img.className = 'card-cover';
        img.src = `./assets/cards/${card.id}.svg`;
        img.alt = '';
        img.setAttribute('aria-hidden', 'true');
        
        // Add card caption
        const caption = document.createElement('div');
        caption.className = 'card-caption';
        caption.textContent = card.name;
        
        contentContainer.appendChild(img);
        contentContainer.appendChild(caption);
        button.appendChild(contentContainer);
        
        // Add tilt functionality for card buttons
        button.addEventListener('pointerdown', (e) => {
          const rect = button.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          
          const tiltX = Math.max(-6, Math.min(6, (y / rect.height - 0.5) * 12));
          const tiltY = Math.max(-6, Math.min(6, (x / rect.width - 0.5) * -12));
          
          button.style.setProperty('--tilt-x', `${tiltX}deg`);
          button.style.setProperty('--tilt-y', `${tiltY}deg`);
          button.classList.add('tilt');
        });
        
        const handlePointerUp = () => {
          button.classList.remove('tilt');
        };
        
        button.addEventListener('pointerup', handlePointerUp);
        button.addEventListener('pointerleave', handlePointerUp);
        button.addEventListener('pointercancel', handlePointerUp);
        
        button.onclick = () => {
          updateState(s => {
            s.settings.americanCard = card.id;
          });
          render();
        };
        cardButtons.appendChild(button);
      });
      
      cardSection.appendChild(cardButtons);
      screen.appendChild(cardSection);
    }
    
    // Replay guide button
    const guideButton = document.createElement('button');
    guideButton.className = 'btn';
    guideButton.textContent = 'Replay how-to guide';
    guideButton.onclick = () => {
      showGuide({ force: true });
    };
    
    screen.appendChild(guideButton);
    
    // Symbol settings
    const symbolSettingsContainer = document.createElement('div');
    symbolSettingsContainer.id = 'symbol-settings';
    renderSymbolSettings(symbolSettingsContainer);
    screen.appendChild(symbolSettingsContainer);
    
    // Data settings
    const dataSettingsContainer = document.createElement('div');
    dataSettingsContainer.id = 'data-settings';
    renderDataSettings(dataSettingsContainer);
    screen.appendChild(dataSettingsContainer);
    
    // Add sections to screen
    screen.appendChild(variationSection);
    screen.appendChild(difficultySection);
    screen.appendChild(animationsSection);
  }
  
  // Initial render
  render();
  
  // Update when screen is shown
  const originalShowScreen = showScreen;
  showScreen = function(id) {
    if (id === 'settings') {
      render();
    }
    return originalShowScreen.call(this, id);
  };
}

export function applyAnimationSetting() {
  const state = loadState();
  if (state.settings.animations) {
    document.body.classList.remove('no-anim');
  } else {
    document.body.classList.add('no-anim');
  }
}
