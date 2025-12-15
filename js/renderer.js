import { ball, paddle1, paddle2, powerUp } from './entities.js';

export function draw(ctx, canvasWidth, canvasHeight) {
    // Clear canvas
    ctx.fillStyle = 'rgba(10, 10, 30, 0.3)';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // Draw center line
    ctx.setLineDash([15, 15]);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(canvasWidth / 2, 0);
    ctx.lineTo(canvasWidth / 2, canvasHeight);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw paddles
    drawPaddle(ctx, paddle1, '#4ade80', paddle1.powerUp);
    drawPaddle(ctx, paddle2, '#f472b6', paddle2.powerUp);

    // Draw ball trail
    if (ball.trail) {
        ball.trail.forEach((pos, i) => {
            const alpha = i / ball.trail.length * 0.5;
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, ball.size / 2 * (i / ball.trail.length), 0, Math.PI * 2);
            ctx.fill();
        });
    }

    // Draw ball
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = '#4a9eff';
    ctx.shadowBlur = 20;
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.size / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Draw power-up
    if (powerUp) {
        powerUp.pulse = (powerUp.pulse + 0.1) % (Math.PI * 2);
        const scale = 1 + Math.sin(powerUp.pulse) * 0.2;

        ctx.save();
        ctx.translate(powerUp.x, powerUp.y);
        ctx.scale(scale, scale);

        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, powerUp.size / 2);
        if (powerUp.type === 'speed') {
            gradient.addColorStop(0, '#fbbf24');
            gradient.addColorStop(1, '#f59e0b');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(0, 0, powerUp.size / 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#000';
            ctx.font = 'bold 16px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('⚡', 0, 0);
        } else {
            gradient.addColorStop(0, '#a78bfa');
            gradient.addColorStop(1, '#8b5cf6');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(0, 0, powerUp.size / 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#000';
            ctx.font = 'bold 14px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('↕', 0, 0);
        }

        ctx.restore();
    }
}

function drawPaddle(ctx, paddle, color, hasPowerUp) {
    const gradient = ctx.createLinearGradient(paddle.x, 0, paddle.x + paddle.width, 0);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, hasPowerUp ? '#fbbf24' : color);

    ctx.fillStyle = gradient;
    ctx.shadowColor = color;
    ctx.shadowBlur = hasPowerUp ? 25 : 15;

    // Rounded rectangle
    const radius = 6;
    ctx.beginPath();
    // Check browser support for roundRect, fallback to rect if needed
    if (ctx.roundRect) {
        ctx.roundRect(paddle.x, paddle.y, paddle.width, paddle.height, radius);
    } else {
        ctx.rect(paddle.x, paddle.y, paddle.width, paddle.height);
    }
    ctx.fill();
    ctx.shadowBlur = 0;
}
