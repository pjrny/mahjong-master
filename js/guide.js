import { showScreen } from './ui.js';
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

export function showGuide({ force = false }) {
  const state = loadState();
  
  if (!force && state.settings.guideSeen) {
    return;
  }

  const screen = document.getElementById('screen-guide');
  screen.innerHTML = '';
  
  let currentSlide = 0;
  
  const slideElement = document.createElement('div');
  slideElement.className = 'slide';
  
  const titleElement = document.createElement('h2');
  titleElement.textContent = slides[0].title;
  
  // Add howto image
  const imgElement = document.createElement('img');
  imgElement.className = 'howto-img';
  imgElement.src = `./assets/ui/howto-${currentSlide + 1}.svg`;
  imgElement.alt = '';
  imgElement.setAttribute('aria-hidden', 'true');
  
  const contentElement = document.createElement('div');
  contentElement.className = 'content';
  
  slides[0].content.forEach(line => {
    const p = document.createElement('p');
    p.textContent = line;
    contentElement.appendChild(p);
  });
  
  slideElement.appendChild(imgElement);
  slideElement.appendChild(titleElement);
  slideElement.appendChild(contentElement);
  
  const dotsContainer = document.createElement('div');
  dotsContainer.className = 'dots';
  dotsContainer.setAttribute('aria-hidden', 'true');
  
  slides.forEach((_, index) => {
    const dot = document.createElement('span');
    dot.className = 'dot';
    if (index === 0) dot.classList.add('active');
    dotsContainer.appendChild(dot);
  });
  
  slideElement.appendChild(dotsContainer);
  
  const buttonsContainer = document.createElement('div');
  buttonsContainer.className = 'buttons';
  
  const backButton = document.createElement('button');
  backButton.className = 'btn';
  backButton.textContent = 'Back';
  backButton.onclick = () => {
    if (currentSlide > 0) {
      currentSlide--;
      updateSlide();
    }
  };
  
  const nextButton = document.createElement('button');
  nextButton.className = 'btn primary';
  nextButton.textContent = 'Next';
  nextButton.onclick = () => {
    if (currentSlide < slides.length - 1) {
      currentSlide++;
      updateSlide();
    } else {
      // Last slide
      const checkbox = document.getElementById('guide-checkbox');
      if (checkbox.checked) {
        updateState(state => {
          state.settings.guideSeen = true;
        });
      }
      showScreen('home');
    }
  };
  
  buttonsContainer.appendChild(backButton);
  buttonsContainer.appendChild(nextButton);
  
  slideElement.appendChild(buttonsContainer);
  
  // Add checkbox and start button for last slide
  const lastSlideCheckbox = document.createElement('div');
  lastSlideCheckbox.className = 'checkbox-container';
  lastSlideCheckbox.innerHTML = `
    <label>
      <input type="checkbox" id="guide-checkbox" checked> 
      Do not show this again
    </label>
  `;
  
  if (currentSlide === slides.length - 1) {
    slideElement.appendChild(lastSlideCheckbox);
    
    const startButton = document.createElement('button');
    startButton.className = 'btn primary';
    startButton.textContent = 'Start playing';
    startButton.onclick = () => {
      const checkbox = document.getElementById('guide-checkbox');
      if (checkbox.checked) {
        updateState(state => {
          state.settings.guideSeen = true;
        });
      }
      showScreen('home');
    };
    
    slideElement.appendChild(startButton);
  }
  
  screen.appendChild(slideElement);
  
  function updateSlide() {
    // Update title and content
    titleElement.textContent = slides[currentSlide].title;
    
    // Update image src
    imgElement.src = `./assets/ui/howto-${currentSlide + 1}.svg`;
    
    // Clear content
    contentElement.innerHTML = '';
    
    // Add new content
    slides[currentSlide].content.forEach(line => {
      const p = document.createElement('p');
      p.textContent = line;
      contentElement.appendChild(p);
    });
    
    // Update dots
    const dots = dotsContainer.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
      if (index === currentSlide) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
    
    // Update button text and visibility
    backButton.style.display = currentSlide === 0 ? 'none' : 'block';
    nextButton.textContent = currentSlide === slides.length - 1 ? 'Start playing' : 'Next';
    
    // Handle last slide checkbox
    if (currentSlide === slides.length - 1) {
      if (!lastSlideCheckbox.parentNode) {
        slideElement.appendChild(lastSlideCheckbox);
        
        const startButton = document.createElement('button');
        startButton.className = 'btn primary';
        startButton.textContent = 'Start playing';
        startButton.onclick = () => {
          const checkbox = document.getElementById('guide-checkbox');
          if (checkbox.checked) {
            updateState(state => {
              state.settings.guideSeen = true;
            });
          }
          showScreen('home');
        };
        
        slideElement.appendChild(startButton);
      }
    } else {
      // Remove checkbox and start button if they exist
      const existingCheckbox = slideElement.querySelector('.checkbox-container');
      if (existingCheckbox) {
        existingCheckbox.remove();
      }
      
      const existingStartButton = slideElement.querySelector('.btn.primary:not(.btn)');
      if (existingStartButton && existingStartButton.textContent === 'Start playing') {
        existingStartButton.remove();
      }
    }
  }
  
  showScreen('guide');
}
