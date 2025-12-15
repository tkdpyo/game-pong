import { gameState } from './state.js';

export function updateScoreDisplay() {
    const s1 = document.getElementById('score1');
    const s2 = document.getElementById('score2');
    if (s1) s1.textContent = gameState.score1;
    if (s2) s2.textContent = gameState.score2;
}

export function updatePowerUpDisplay(playerNum, type) {
    const el = document.getElementById(`powerUp${playerNum}`);
    if (!el) return;

    if (type === 'speed') {
        el.textContent = '⚡ SPEED BOOST';
    } else if (type === 'size') {
        el.textContent = '📏 BIG PADDLE';
    } else {
        el.textContent = '';
    }
}

export function showOverlay(title, message) {
    const titleEl = document.getElementById('overlayTitle');
    const msgEl = document.getElementById('overlayMessage');
    const overlay = document.getElementById('overlay');

    if (titleEl) titleEl.textContent = title;
    if (msgEl) msgEl.textContent = message;
    if (overlay) overlay.classList.remove('hidden');
}

export function hideOverlay() {
    const overlay = document.getElementById('overlay');
    if (overlay) overlay.classList.add('hidden');
}

export function updateDifficultyUI(level) {
    document.querySelectorAll('.difficulty-btn').forEach(btn => {
        btn.classList.remove('ring-2', 'ring-white');
    });
    const btn = document.getElementById(`diff${level.charAt(0).toUpperCase() + level.slice(1)}`);
    if (btn) btn.classList.add('ring-2', 'ring-white');
}

export function switchScreen(fromId, toId) {
    document.getElementById(fromId).classList.add('hidden');
    document.getElementById(toId).classList.remove('hidden');
}

export function updateGameModeUI(mode) {
    document.getElementById('gameMode').textContent = mode === 'single' ? 'VS AI' : 'VS PLAYER';
    document.getElementById('player2Label').textContent = mode === 'single' ? 'AI' : 'PLAYER 2';
}
