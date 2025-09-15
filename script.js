const farm = document.getElementById('farm');
const scoreElem = document.getElementById('score');
let score = 0;

const rows = 5;
const cols = 5;
const farmGrid = [];

// Создаем клетки
for (let r = 0; r < rows; r++) {
  farmGrid[r] = [];
  for (let c = 0; c < cols; c++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    farm.appendChild(cell);

    // Инициализируем пустую клетку
    farmGrid[r][c] = { stage: 0, element: cell, timer: null };

    // Клик по клетке
    cell.addEventListener('click', () => handleClick(r, c));
  }
}

// Обработка клика
function handleClick(r, c) {
  const cell = farmGrid[r][c];
  if (cell.stage === 0) {
    plantSeed(cell);
  } else if (cell.stage === 3) {
    harvest(cell);
  }
}

// Посадка семечка
function plantSeed(cell) {
  cell.stage = 1;
  updateCell(cell);

  // Таймер роста
  cell.timer = setInterval(() => {
    if (cell.stage < 3) {
      cell.stage++;
      updateCell(cell);
    } else {
      clearInterval(cell.timer);
    }
  }, 2000); // каждые 2 секунды рост
}

// Обновление визуала клетки
function updateCell(cell) {
  cell.element.className = 'cell';
  if (cell.stage === 1) cell.element.classList.add('seedling');
  if (cell.stage === 2) cell.element.classList.add('growing');
  if (cell.stage === 3) cell.element.classList.add('mature');
}

// Сбор урожая
function harvest(cell) {
  score += 1;
  scoreElem.textContent = score;
  cell.stage = 0;
  updateCell(cell);
}
