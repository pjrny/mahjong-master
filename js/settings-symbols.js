import { SYMBOL_SETS } from './symbols.js';
import { loadState, updateState } from './storage.js';
import { canonicalFaces } from './symbols.js';

export function renderSymbolSettings(container) {
  const state = loadState();
  const currentVariation = state.settings.variation;
  
  // Clear container
  container.innerHTML = '';
  
  // Symbol set selection
  const symbolSection = document.createElement('div');
  symbolSection.className = 'section';
  
  const symbolTitle = document.createElement('h3');
  symbolTitle.textContent = 'Symbol Set';
  symbolSection.appendChild(symbolTitle);
  
  const selectContainer = document.createElement('div');
  selectContainer.className = 'select-container';
  
  const select = document.createElement('select');
  select.className = 'symbol-select';
  
  Object.values(SYMBOL_SETS).forEach(set => {
    const option = document.createElement('option');
    option.value = set.id;
    option.textContent = set.label;
    if (state.settings.symbolSet[currentVariation] === set.id) {
      option.selected = true;
    }
    select.appendChild(option);
  });
  
  select.onchange = () => {
    updateState(s => {
      s.settings.symbolSet[currentVariation] = select.value;
    });
    
    // Re-render to show preview and potentially custom editor
    renderSymbolSettings(container);
  };
  
  selectContainer.appendChild(select);
  symbolSection.appendChild(selectContainer);
  
  // Preview row
  const previewSection = document.createElement('div');
  previewSection.className = 'section';
  
  const previewTitle = document.createElement('h3');
  previewTitle.textContent = 'Preview';
  previewSection.appendChild(previewTitle);
  
  const previewRow = document.createElement('div');
  previewRow.className = 'symbol-preview-row';
  
  // Sample faces for preview
  const sampleFaces = [
    'dots-1', 'bamboo-2', 'char-3',
    'wind-east', 'dragon-red',
    'flower-1', 'season-1',
    'dots-5'
  ];
  
  sampleFaces.forEach(face => {
    const tile = document.createElement('div');
    tile.className = 'symbol-preview-tile';
    
    const symbol = state.settings.symbolSet[currentVariation] === 'custom' 
      ? (state.settings.customMaps[currentVariation][face] || '?')
      : '';
    
    if (symbol) {
      tile.textContent = symbol;
    } else {
      // Use symbolFor for non-custom
      tile.textContent = '?';
    }
    
    previewRow.appendChild(tile);
  });
  
  previewSection.appendChild(previewRow);
  
  // Custom mapping editor (only when 'custom' is selected)
  if (state.settings.symbolSet[currentVariation] === 'custom') {
    const customSection = document.createElement('div');
    customSection.className = 'section';
    
    const customTitle = document.createElement('h3');
    customTitle.textContent = 'Custom Mapping';
    customSection.appendChild(customTitle);
    
    // Warning for duplicate symbols
    const warningDiv = document.createElement('div');
    warningDiv.className = 'warning';
    warningDiv.id = 'custom-symbol-warning';
    warningDiv.style.display = 'none';
    warningDiv.textContent = 'Warning: Duplicate symbols detected!';
    customSection.appendChild(warningDiv);
    
    // Mapping list
    const mappingList = document.createElement('div');
    mappingList.className = 'custom-mapping-list';
    
    const faces = canonicalFaces();
    
    faces.forEach(face => {
      const row = document.createElement('div');
      row.className = 'custom-mapping-row';
      
      const label = document.createElement('span');
      label.textContent = face;
      label.className = 'custom-mapping-label';
      
      const input = document.createElement('input');
      input.type = 'text';
      input.maxLength = 3;
      input.className = 'custom-mapping-input';
      input.value = state.settings.customMaps[currentVariation][face] || '';
      
      input.oninput = () => {
        updateState(s => {
          s.settings.customMaps[currentVariation][face] = input.value;
        });
        
        // Check for duplicates
        checkDuplicateSymbols(state.settings.customMaps[currentVariation], warningDiv);
      };
      
      row.appendChild(label);
      row.appendChild(input);
      mappingList.appendChild(row);
    });
    
    customSection.appendChild(mappingList);
    
    // Reset button
    const resetButton = document.createElement('button');
    resetButton.className = 'btn';
    resetButton.textContent = 'Reset Mapping';
    resetButton.onclick = () => {
      updateState(s => {
        s.settings.customMaps[currentVariation] = {};
      });
      
      // Re-render to clear inputs and warning
      renderSymbolSettings(container);
    };
    
    customSection.appendChild(resetButton);
    
    container.appendChild(customSection);
  }
  
  container.appendChild(symbolSection);
  container.appendChild(previewSection);
  
  // Check for duplicates on initial render
  if (state.settings.symbolSet[currentVariation] === 'custom') {
    const warningDiv = document.getElementById('custom-symbol-warning');
    checkDuplicateSymbols(state.settings.customMaps[currentVariation], warningDiv);
  }
}

function checkDuplicateSymbols(customMap, warningDiv) {
  const symbols = Object.values(customMap).filter(s => s.trim() !== '');
  const uniqueSymbols = new Set(symbols);
  
  if (symbols.length !== uniqueSymbols.size) {
    warningDiv.style.display = 'block';
  } else {
    warningDiv.style.display = 'none';
  }
}
