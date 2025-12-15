import { PADDLE_WIDTH, PADDLE_HEIGHT, BALL_SIZE, POWER_UP_SIZE } from './constants.js';

export let paddle1 = {};
export let paddle2 = {};
export let ball = {};
export let powerUp = null;

export function initPaddles(canvasHeight, canvasWidth) {
    paddle1 = {
        x: 20,
        y: canvasHeight / 2 - PADDLE_HEIGHT / 2,
        width: PADDLE_WIDTH,
        height: PADDLE_HEIGHT,
        speed: 8,
        dy: 0,
        powerUp: null,
        originalHeight: PADDLE_HEIGHT
    };

    paddle2 = {
        x: canvasWidth - 20 - PADDLE_WIDTH,
        y: canvasHeight / 2 - PADDLE_HEIGHT / 2,
        width: PADDLE_WIDTH,
        height: PADDLE_HEIGHT,
        speed: 8,
        dy: 0,
        targetY: canvasHeight / 2,
        powerUp: null,
        originalHeight: PADDLE_HEIGHT
    };
}

export function resetBall(canvasWidth, canvasHeight) {
    ball = {
        x: canvasWidth / 2,
        y: canvasHeight / 2,
        size: BALL_SIZE,
        speedX: 5 * (Math.random() > 0.5 ? 1 : -1),
        speedY: (Math.random() * 4 - 2),
        baseSpeed: 5,
        maxSpeed: 12,
        trail: []
    };
}

export function spawnPowerUp(canvasWidth, canvasHeight) {
    if (powerUp || Math.random() > 0.01) return;

    const types = ['speed', 'size'];
    powerUp = {
        x: canvasWidth / 4 + Math.random() * canvasWidth / 2,
        y: 50 + Math.random() * (canvasHeight - 100),
        size: POWER_UP_SIZE,
        type: types[Math.floor(Math.random() * types.length)],
        pulse: 0
    };
}

export function clearPowerUp() {
    powerUp = null;
}

// Helper to update entities properties (needed because we export let)
// Actually, with ES modules, the exported binding is live.
// So modifying `paddle1` properties works fine, but reassigning `paddle1` 
// (like `paddle1 = ...`) needs to be done inside this module.
// The init functions do exactly that.
