import { ball, paddle1, paddle2, powerUp, clearPowerUp, resetBall } from './entities.js';
import { gameState, setGameOver } from './state.js';
import { WINNING_SCORE, POWER_UP_DURATION, PADDLE_HEIGHT } from './constants.js';
import { updateScoreDisplay, updatePowerUpDisplay, showOverlay } from './ui.js';

export function updateBall(canvasWidth, canvasHeight) {
    // Add to trail
    ball.trail.push({ x: ball.x, y: ball.y });
    if (ball.trail.length > 10) ball.trail.shift();

    ball.x += ball.speedX;
    ball.y += ball.speedY;

    // Wall collision
    if (ball.y - ball.size / 2 <= 0 || ball.y + ball.size / 2 >= canvasHeight) {
        ball.speedY *= -1;
        ball.y = ball.y <= ball.size / 2 ? ball.size / 2 : canvasHeight - ball.size / 2;
    }

    // Paddle collision
    if (checkPaddleCollision(paddle1)) {
        handlePaddleHit(paddle1, 1);
    }
    if (checkPaddleCollision(paddle2)) {
        handlePaddleHit(paddle2, -1);
    }

    // Power-up collision
    if (powerUp) {
        const dx = ball.x - powerUp.x;
        const dy = ball.y - powerUp.y;
        if (Math.sqrt(dx * dx + dy * dy) < ball.size / 2 + powerUp.size / 2) {
            const playerNum = ball.speedX > 0 ? 1 : 2;
            const paddle = playerNum === 1 ? paddle1 : paddle2;
            applyPowerUp(paddle, powerUp.type, playerNum);
            clearPowerUp();
        }
    }

    // Scoring
    if (ball.x < 0) {
        gameState.score2++;
        updateScoreDisplay();
        checkWin();
        if (!gameState.gameOver) resetBall(canvasWidth, canvasHeight);
    }
    if (ball.x > canvasWidth) {
        gameState.score1++;
        updateScoreDisplay();
        checkWin();
        if (!gameState.gameOver) resetBall(canvasWidth, canvasHeight);
    }
}

function checkPaddleCollision(paddle) {
    return ball.x - ball.size / 2 < paddle.x + paddle.width &&
        ball.x + ball.size / 2 > paddle.x &&
        ball.y - ball.size / 2 < paddle.y + paddle.height &&
        ball.y + ball.size / 2 > paddle.y;
}

function handlePaddleHit(paddle, direction) {
    // Calculate hit position (-1 to 1)
    const hitPos = (ball.y - (paddle.y + paddle.height / 2)) / (paddle.height / 2);

    // Increase speed slightly
    const speed = Math.min(Math.sqrt(ball.speedX ** 2 + ball.speedY ** 2) + 0.3, ball.maxSpeed);

    // Calculate new angle (max 60 degrees)
    const angle = hitPos * Math.PI / 3;

    ball.speedX = direction * Math.cos(angle) * speed;
    ball.speedY = Math.sin(angle) * speed;

    // Move ball outside paddle
    ball.x = paddle.x + (direction > 0 ? paddle.width + ball.size / 2 : -ball.size / 2);
}

function applyPowerUp(paddle, type, playerNum) {
    paddle.powerUp = { type, endTime: Date.now() + POWER_UP_DURATION };

    if (type === 'speed') {
        paddle.speed = 12;
    } else if (type === 'size') {
        paddle.height = PADDLE_HEIGHT * 1.5;
    }

    updatePowerUpDisplay(playerNum, type);

    setTimeout(() => {
        paddle.speed = 8;
        paddle.height = paddle.originalHeight;
        paddle.powerUp = null;
        updatePowerUpDisplay(playerNum, null);
    }, POWER_UP_DURATION);
}

function checkWin() {
    if (gameState.score1 >= WINNING_SCORE || gameState.score2 >= WINNING_SCORE) {
        setGameOver(true);
        const winner = gameState.score1 >= WINNING_SCORE ? 'Player 1' : (gameState.gameMode === 'single' ? 'AI' : 'Player 2');
        showOverlay(`${winner} Wins!`, `Final Score: ${gameState.score1} - ${gameState.score2}`);
        document.getElementById('resumeBtn').classList.add('hidden');
    }
}
