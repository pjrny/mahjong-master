import { exportJson, importJson, resetState } from './storage.js';
import { el, toast } from './ui.js';

export function renderDataSettings(container) {
  // Export button
  const exportBtn = el('button', { 
    className: 'btn',
    onclick: () => {
      const dataStr = exportJson();
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      
      const a = el('a', {
        href: url,
        download: 'mahjong-master-backup.json'
      });
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  }, 'Export my data');
  
  // Import button
  const importBtn = el('button', { 
    className: 'btn',
    onclick: () => {
      const input = el('input', { 
        type: 'file',
        accept: '.json',
        onchange: (e) => {
          const file = e.target.files[0];
          if (!file) return;
          
          const reader = new FileReader();
          reader.onload = (ev) => {
            const result = importJson(ev.target.result);
            if (result.ok) {
              toast('Data imported successfully');
              setTimeout(() => location.reload(), 1000);
            } else {
              toast(`Import error: ${result.error}`);
            }
          };
          reader.readAsText(file);
        }
      });
      input.click();
    }
  }, 'Import data');
  
  // Reset button
  const resetBtn = el('button', { 
    className: 'btn',
    onclick: () => {
      if (confirm('Are you sure you want to reset all your data? This cannot be undone.') &&
          confirm('Are you absolutely sure? All progress will be lost.')) {
        resetState();
        location.reload();
      }
    }
  }, 'Reset everything');
  
  container.appendChild(el('div', { className: 'section' }, 
    el('h3', {}, 'Data Management'),
    exportBtn,
    importBtn,
    resetBtn
  ));
}
