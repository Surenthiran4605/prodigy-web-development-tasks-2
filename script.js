let timer = null;
let milliseconds = 0;
let isRunning = false;
let lapCount = 0;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");
const lapTimes = document.getElementById("lapTimes");

function updateDisplay() {
  const hours = Math.floor(milliseconds / 360000);
  const minutes = Math.floor((milliseconds % 360000) / 6000);
  const seconds = Math.floor((milliseconds % 6000) / 100);
  const ms = milliseconds % 100;

  display.textContent = 
    String(hours).padStart(2, '0') + ':' +
    String(minutes).padStart(2, '0') + ':' +
    String(seconds).padStart(2, '0') + '.' +
    String(ms).padStart(2, '0');
}

function start() {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      milliseconds++;
      updateDisplay();
    }, 10);

    startBtn.disabled = true;
    pauseBtn.disabled = false;
    lapBtn.disabled = false;
  }
}

function pause() {
  if (isRunning) {
    isRunning = false;
    clearInterval(timer);
    timer = null;

    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
  }
}

function reset() {
  pause();
  milliseconds = 0;
  lapCount = 0;
  updateDisplay();
  
  startBtn.disabled = false;
  pauseBtn.disabled = true;
  lapBtn.disabled = true;

  lapTimes.innerHTML = '<div class="no-laps">No laps recorded yet</div>';
}

function lap() {
  if (isRunning) {
    lapCount++;
    
    const hours = Math.floor(milliseconds / 360000);
    const minutes = Math.floor((milliseconds % 360000) / 6000);
    const seconds = Math.floor((milliseconds % 6000) / 100);
    const ms = milliseconds % 100;

    const lapTime = 
      String(hours).padStart(2, '0') + ':' +
      String(minutes).padStart(2, '0') + ':' +
      String(seconds).padStart(2, '0') + '.' +
      String(ms).padStart(2, '0');

    if (lapCount === 1) {
      lapTimes.innerHTML = '';
    }

    const lapItem = document.createElement('div');
    lapItem.className = 'lap-item';
    lapItem.innerHTML = `
      <span class="lap-number">Lap ${lapCount}</span>
      <span class="lap-time">${lapTime}</span>
    `;

    lapTimes.insertBefore(lapItem, lapTimes.firstChild);
  }
}

// Initialize display
updateDisplay();
