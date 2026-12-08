import { formatTime } from './score.js';

export function showResults({container, result, rulesetName, onAgain, onHome}) {
  const overlay = document.createElement('div');
  overlay.className = 'overlay';
  
  const isWin = result.game.status === 'won';
  const heading = isWin ? 'You cleared the board!' : 'Game over';
  const mascotSrc = isWin 
    ? './assets/ui/mascot-happy.svg' 
    : './assets/ui/mascot-thinking.svg';
  
  overlay.innerHTML = `
    <div class="card">
      <img class="mascot" src="${mascotSrc}" alt="" aria-hidden="true">
      <h2>${heading}</h2>
      <p>Ruleset: ${rulesetName}</p>
      <p>Time: ${formatTime(result.seconds)}</p>
      <p>Base Score: ${result.baseScore}</p>
      <p>Bonus Score: ${result.game.bonusScore || 0}</p>
      <p>Total: ${result.total}</p>
      
      <div class="breakdown">
        <p>Pair Points: ${result.breakdown.pairPoints}</p>
        <p>Time Bonus: ${result.breakdown.timeBonus}</p>
        <p>Penalty: ${result.breakdown.penalty}</p>
        <p>Multiplier: ${result.breakdown.mult}</p>
      </div>
      
      <div class="buttons">
        <button class="btn primary" id="again">Play again</button>
        <button class="btn" id="home">Home</button>
      </div>
    </div>
  `;
  
  container.appendChild(overlay);
  
  // Add event listeners
  overlay.querySelector('#again').addEventListener('click', () => {
    overlay.remove();
    onAgain();
  });
  
  overlay.querySelector('#home').addEventListener('click', () => {
    overlay.remove();
    onHome();
  });
  
  // Return function to remove the overlay
  return () => {
    overlay.remove();
  };
}
