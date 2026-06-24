const WORK_TIME = 25 * 60; // 25分钟
const BREAK_TIME = 5 * 60;  // 5分钟

let timer = null;
let timeLeft = WORK_TIME;
let isWork = true;
let isRunning = false;
let completedCount = 0;

const timerEl = document.getElementById('timer');
const statusEl = document.getElementById('status');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const completedEl = document.getElementById('completedCount');

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function updateDisplay() {
  timerEl.textContent = formatTime(timeLeft);
  statusEl.textContent = isWork ? '工作' : '休息';
}

function switchMode() {
  isWork = !isWork;
  timeLeft = isWork ? WORK_TIME : BREAK_TIME;
  if (!isWork) {
    completedCount++;
    completedEl.textContent = completedCount;
  }
  updateDisplay();
}

function tick() {
  timeLeft--;
  if (timeLeft < 0) {
    switchMode();
  }
  updateDisplay();
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;
  timer = setInterval(tick, 1000);
  startBtn.disabled = true;
  pauseBtn.disabled = false;
}

function pauseTimer() {
  if (!isRunning) return;
  isRunning = false;
  clearInterval(timer);
  timer = null;
  startBtn.disabled = false;
  pauseBtn.disabled = true;
}

function resetTimer() {
  pauseTimer();
  isWork = true;
  timeLeft = WORK_TIME;
  isRunning = false;
  updateDisplay();
  startBtn.disabled = false;
  pauseBtn.disabled = true;
}

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

pauseBtn.disabled = true;
updateDisplay();
