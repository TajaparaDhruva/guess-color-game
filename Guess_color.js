// DOM Elements
const colorDisplay = document.querySelector('#colorDisplay');
const messageDisplay = document.querySelector('#message');
const currentStreakDisplay = document.querySelector('#currentStreak');
const bestStreakDisplay = document.querySelector('#bestStreak');

const colorBoxes = document.querySelectorAll('.color-box');
const newRoundBtn = document.querySelector('#newRoundBtn');
const easyBtn = document.querySelector('#easyBtn');
const hardBtn = document.querySelector('#hardBtn');
const resetStreakBtn = document.querySelector('#resetStreakBtn');

// State
let colors = [];
let correctColor = '';
let currentStreak = 0;
let bestStreak = 0;
let numColors = 6;
let gameActive = true; // ✅ IMPORTANT

// Init
function init() {
    loadBestStreak();
    setupGame();
    updateStreakDisplay();
}

// LocalStorage
function loadBestStreak() {
    const saved = localStorage.getItem('colorGameBestStreak');
    bestStreak = saved ? parseInt(saved) : 0;
}

function saveBestStreak() {
    localStorage.setItem('colorGameBestStreak', bestStreak);
}

function resetBestStreak() {
    bestStreak = 0;
    currentStreak = 0;
    localStorage.removeItem('colorGameBestStreak');
    updateStreakDisplay();
    messageDisplay.innerText = 'Streak reset!';
}

// Color Functions
function generateRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function generateColors(num) {
    let arr = [];
    for (let i = 0; i < num; i++) {
        arr.push(generateRandomColor());
    }
    return arr;
}

function pickCorrectColor() {
    return colors[Math.floor(Math.random() * colors.length)];
}

// Setup Game
function setupGame() {
    colors = generateColors(numColors);
    correctColor = pickCorrectColor();
    gameActive = true;

    colorDisplay.innerText = correctColor;

    messageDisplay.innerText = 'Pick a color!';
    messageDisplay.style.color = 'white';

    document.querySelector('header').style.backgroundColor = 'transparent';

    colorBoxes.forEach((box, index) => {
        if (index < numColors) {
            box.style.display = 'block';
            box.style.backgroundColor = colors[index];
            box.classList.remove('fade');
        } else {
            box.style.display = 'none';
        }
    });

    newRoundBtn.innerText = 'New Round';
}

// Normalize RGB (IMPORTANT FIX)
function normalizeColor(color) {
    return color.replace(/\s+/g, '');
}

// Click Logic
function handleColorClick(e) {
    if (!gameActive) return; // ✅ prevent extra clicks

    const clickedBox = e.target;

    if (clickedBox.classList.contains('fade')) return; // ✅ ignore faded

    const clickedColor = normalizeColor(clickedBox.style.backgroundColor);
    const targetColor = normalizeColor(correctColor);

    if (clickedColor === targetColor) {
        handleCorrect();
    } else {
        handleWrong(clickedBox);
    }
}

// Correct
function handleCorrect() {
    gameActive = false;

    currentStreak++;

    if (currentStreak > bestStreak) {
        bestStreak = currentStreak;
        saveBestStreak();
        messageDisplay.innerText = '🔥 New Best Streak!';
    } else {
        messageDisplay.innerText = 'Correct!';
    }

    messageDisplay.style.color = '#4ECDC4';

    colorBoxes.forEach(box => {
        box.style.backgroundColor = correctColor;
    });

    document.querySelector('header').style.backgroundColor = correctColor;

    updateStreakDisplay();
    newRoundBtn.innerText = 'Next Round';
}

// Wrong
function handleWrong(box) {
    currentStreak = 0;
    updateStreakDisplay();

    box.classList.add('fade');

    messageDisplay.innerText = 'Try Again!';
    messageDisplay.style.color = '#FF6B6B';
}

// Update UI
function updateStreakDisplay() {
    currentStreakDisplay.innerText = currentStreak;
    bestStreakDisplay.innerText = bestStreak;
}

// Modes
function setEasyMode() {
    numColors = 3;
    easyBtn.classList.add('selected');
    hardBtn.classList.remove('selected');
    setupGame();
}

function setHardMode() {
    numColors = 6;
    hardBtn.classList.add('selected');
    easyBtn.classList.remove('selected');
    setupGame();
}

// Events
colorBoxes.forEach(box => {
    box.addEventListener('click', handleColorClick);
});

newRoundBtn.addEventListener('click', setupGame);
easyBtn.addEventListener('click', setEasyMode);
hardBtn.addEventListener('click', setHardMode);
resetStreakBtn.addEventListener('click', resetBestStreak);

// Start
init();