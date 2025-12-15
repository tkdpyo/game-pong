export const gameState = {
    gameMode: 'single',
    difficulty: 'medium',
    isPaused: false,
    gameOver: false,
    score1: 0,
    score2: 0,
    animationId: null,
    keys: {}
};

export function resetScore() {
    gameState.score1 = 0;
    gameState.score2 = 0;
}

export function setGameMode(mode) {
    gameState.gameMode = mode;
}

export function setDifficulty(level) {
    gameState.difficulty = level;
}

export function togglePause() {
    gameState.isPaused = !gameState.isPaused;
}

export function setGameOver(value) {
    gameState.gameOver = value;
}

export function setAnimationId(id) {
    gameState.animationId = id;
}
