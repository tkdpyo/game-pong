import { paddle2, ball } from './entities.js';
import { gameState } from './state.js';
import { DIFFICULTY_SETTINGS } from './constants.js';

export function updateAI(canvasHeight) {
    if (gameState.gameMode !== 'single') return;

    const settings = DIFFICULTY_SETTINGS[gameState.difficulty];

    // Predict ball position
    let predictedY = ball.y;
    if (ball.speedX > 0) {
        const timeToReach = (paddle2.x - ball.x) / ball.speedX;
        predictedY = ball.y + ball.speedY * timeToReach;

        // Account for bounces
        while (predictedY < 0 || predictedY > canvasHeight) {
            if (predictedY < 0) predictedY = -predictedY;
            if (predictedY > canvasHeight) predictedY = 2 * canvasHeight - predictedY;
        }
    }

    // Add reaction delay/error
    const error = (Math.random() - 0.5) * 50 * settings.reactionDelay;
    paddle2.targetY = predictedY + error - paddle2.height / 2;

    // Move towards target
    const diff = paddle2.targetY - paddle2.y;
    if (Math.abs(diff) > 5) {
        paddle2.y += Math.sign(diff) * Math.min(Math.abs(diff), settings.aiSpeed);
    }

    // Keep paddle in bounds
    paddle2.y = Math.max(0, Math.min(canvasHeight - paddle2.height, paddle2.y));
}
