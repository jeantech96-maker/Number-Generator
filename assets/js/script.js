const button = document.getElementById('generate');
const resultNumber = document.querySelector('.result-number');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistory');

let history = [];

function generateNumber() {
  const min = parseInt(document.getElementById('min').value);
  const max = parseInt(document.getElementById('max').value);

  if (isNaN(min) || isNaN(max)) {
    resultNumber.textContent = 'Preencha os campos';
    resultNumber.classList.add('error');
    resultNumber.classList.remove('pop');
    void resultNumber.offsetWidth; // force reflow
    resultNumber.classList.add('pop');
    return;
  }

  if (min > max) {
    resultNumber.textContent = 'Min > Max';
    resultNumber.classList.add('error');
    resultNumber.classList.remove('pop');
    void resultNumber.offsetWidth;
    resultNumber.classList.add('pop');
    return;
  }

  const result = Math.floor(Math.random() * (max - min + 1)) + min;

  resultNumber.classList.remove('error');
  resultNumber.classList.remove('pop');
  void resultNumber.offsetWidth;
  resultNumber.textContent = result;
  resultNumber.classList.add('pop');

  addToHistory(result, min, max);
}

function addToHistory(number, min, max) {
  history.unshift({ number, min, max });
  if (history.length > 20) history.pop();
  renderHistory();
}

function renderHistory() {
  if (history.length === 0) {
    historyList.innerHTML = `
      <li class="history-empty">
        <span class="material-symbols-rounded">hourglass_empty</span>
        <span>Nenhum numero gerado ainda</span>
      </li>`;
    return;
  }

  historyList.innerHTML = history.map(item => `
    <li>
      <span class="history-item-number">${item.number}</span>
      <span class="history-item-range">${item.min} - ${item.max}</span>
      <span class="material-symbols-rounded history-item-icon">arrow_right_alt</span>
    </li>
  `).join('');
}

function clearHistory() {
  history = [];
  renderHistory();
}

button.addEventListener('click', generateNumber);
clearHistoryBtn.addEventListener('click', clearHistory);

// Keyboard shortcut: Enter
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') generateNumber();
});