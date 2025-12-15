// Canvas Setup
import { gameState, resetScore, setGameMode, setDifficulty, togglePause, setGameOver, setAnimationId } from './state.js';
import { initPaddles, resetBall, spawnPowerUp, paddle1, paddle2 } from './entities.js';
import { updateBall } from './physics.js';
import { updateAI } from './ai.js';
import { draw } from './renderer.js';
import { updateScoreDisplay, showOverlay, hideOverlay, updateDifficultyUI, switchScreen, updateGameModeUI } from './ui.js';

// Canvas Setup
const canvasEl = document.getElementById('gameCanvas');
const context = canvasEl.getContext('2d');
const WIDTH = canvasEl.width;
const HEIGHT = canvasEl.height;

// Input Handling
const keys = {};

document.addEventListener('keydown', (e) => {
    keys[e.key] = true;
    if (['ArrowUp', 'ArrowDown', 'w', 's', ' '].includes(e.key)) {
        e.preventDefault();
    }
    if (e.key === ' ' && !gameState.gameOver) {
        pauseGame();
    }
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

function handleInput() {
    // Player 1 controls (W/S)
    if (keys['w'] || keys['W']) {
        paddle1.y -= paddle1.speed;
    }
    if (keys['s'] || keys['S']) {
        paddle1.y += paddle1.speed;
    }

    // Player 2 controls (Arrow keys) - only in multiplayer
    if (gameState.gameMode === 'multi') {
        if (keys['ArrowUp']) {
            paddle2.y -= paddle2.speed;
        }
        if (keys['ArrowDown']) {
            paddle2.y += paddle2.speed;
        }
    }

    // Keep paddles in bounds
    paddle1.y = Math.max(0, Math.min(HEIGHT - paddle1.height, paddle1.y));
    paddle2.y = Math.max(0, Math.min(HEIGHT - paddle2.height, paddle2.y));
}

// Game Loop
function gameLoop() {
    if (!gameState.isPaused && !gameState.gameOver) {
        handleInput();
        updateAI(HEIGHT);
        updateBall(WIDTH, HEIGHT);
        spawnPowerUp(WIDTH, HEIGHT);
    }
    draw(context, WIDTH, HEIGHT);
    setAnimationId(requestAnimationFrame(gameLoop));
}

// Global Control Functions
function initGame() {
    initPaddles(HEIGHT, WIDTH);
    resetBall(WIDTH, HEIGHT);
    resetScore();
    setGameOver(false);
    gameState.isPaused = false; // Reset pause state directly
    updateScoreDisplay();
}

export function startGame(mode) {
    setGameMode(mode);
    switchScreen('mainMenu', 'gameContainer');
    updateGameModeUI(mode);

    initGame();
    if (gameState.animationId) cancelAnimationFrame(gameState.animationId);
    gameLoop();
}

export function pauseGame() {
    if (gameState.gameOver) return;
    togglePause();
    if (gameState.isPaused) {
        showOverlay('PAUSED', 'Press Space or Resume to continue');
        document.getElementById('resumeBtn').classList.remove('hidden');
    } else {
        hideOverlay();
    }
}

export function resumeGame() {
    gameState.isPaused = false;
    hideOverlay();
}

export function restartGame() {
    hideOverlay();
    initGame();
}

export function backToMenu() {
    hideOverlay();
    if (gameState.animationId) cancelAnimationFrame(gameState.animationId);
    switchScreen('gameContainer', 'mainMenu');
}

export function selectDifficulty(level) {
    setDifficulty(level);
    updateDifficultyUI(level);
}

// Event Listeners Setup
function setupEventListeners() {
    document.getElementById('startSingleBtn').addEventListener('click', () => startGame('single'));
    document.getElementById('startMultiBtn').addEventListener('click', () => startGame('multi'));

    document.getElementById('diffEasy').addEventListener('click', () => selectDifficulty('easy'));
    document.getElementById('diffMedium').addEventListener('click', () => selectDifficulty('medium'));
    document.getElementById('diffHard').addEventListener('click', () => selectDifficulty('hard'));

    document.getElementById('pauseBtn').addEventListener('click', pauseGame);
    document.getElementById('resumeBtn').addEventListener('click', resumeGame);

    // Multiple Restart Buttons
    document.querySelectorAll('.restart-btn').forEach(btn => {
        btn.addEventListener('click', restartGame);
    });

    // Multiple Menu Buttons
    document.querySelectorAll('.menu-btn').forEach(btn => {
        btn.addEventListener('click', backToMenu);
    });
}

// Initialize
setupEventListeners();
