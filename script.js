// Canvas setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game variables
let gameRunning = true;
let gameTime = 60;
let playerScore = 0;
let aiScore = 0;

// Player object
const player = {
    x: 100,
    y: canvas.height - 150,
    width: 30,
    height: 40,
    speed: 5,
    jumpPower: 0,
    velocityY: 0,
    color: '#FF6B6B',
    hasball: false
};

// AI object
const ai = {
    x: canvas.width - 130,
    y: canvas.height - 150,
    width: 30,
    height: 40,
    speed: 3,
    velocityY: 0,
    color: '#4ECDC4',
    hasBall: false
};

// Ball object
const ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    radius: 8,
    velocityX: 0,
    velocityY: 0,
    friction: 0.98,
    color: '#FFA500'
};

// Hoop positions
const hoops = {
    player: { x: canvas.width - 100, y: 100, radius: 40 },
    ai: { x: 100, y: 100, radius: 40 }
};

// Input handling
const keys = {};

window.addEventListener('keydown', (e) => {
    keys[e.key] = true;
    
    if (e.key === ' ') {
        e.preventDefault();
        shoot();
    }
    if (e.key === 'r' || e.key === 'R') {
        resetGame();
    }
});

window.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// Movement function
function movePlayer() {
    // Horizontal movement
    if (keys['ArrowLeft'] || keys['a'] || keys['A']) {
        player.x = Math.max(0, player.x - player.speed);
    }
    if (keys['ArrowRight'] || keys['d'] || keys['D']) {
        player.x = Math.min(canvas.width - player.width, player.x + player.speed);
    }
    
    // Jumping
    if ((keys['ArrowUp'] || keys['w'] || keys['W']) && player.velocityY === 0) {
        player.velocityY = -12;
    }
    
    // Apply gravity
    player.velocityY += 0.5;
    player.y += player.velocityY;
    
    // Ground collision
    const groundY = canvas.height - 150;
    if (player.y >= groundY) {
        player.y = groundY;
        player.velocityY = 0;
    }
}

// AI movement
function moveAI() {
    // Simple AI: chase the ball
    if (ball.x < ai.x - 20) {
        ai.x = Math.max(0, ai.x - ai.speed);
    } else if (ball.x > ai.x + ai.width + 20) {
        ai.x = Math.min(canvas.width - ai.width, ai.x + ai.speed);
    }
    
    // Jump towards ball
    if (Math.abs(ball.y - (canvas.height - 150)) < 100 && ai.velocityY === 0) {
        if (Math.random() > 0.92) {
            ai.velocityY = -12;
        }
    }
    
    // Apply gravity
    ai.velocityY += 0.5;
    ai.y += ai.velocityY;
    
    // Ground collision
    const groundY = canvas.height - 150;
    if (ai.y >= groundY) {
        ai.y = groundY;
        ai.velocityY = 0;
    }
}

// Shoot function
function shoot() {
    if (playerHasBall()) {
        const angle = Math.atan2(hoops.ai.y - player.y, hoops.ai.x - player.x);
        const power = 8;
        ball.velocityX = Math.cos(angle) * power;
        ball.velocityY = Math.sin(angle) * power - 3;
        player.hasBall = false;
    }
}

// Check if player has ball
function playerHasBall() {
    const dist = Math.hypot(ball.x - player.x - player.width / 2, ball.y - player.y - player.height / 2);
    return dist < 40;
}

// Check if AI has ball
function aiHasBall() {
    const dist = Math.hypot(ball.x - ai.x - ai.width / 2, ball.y - ai.y - ai.height / 2);
    return dist < 40;
}

// Ball physics
function updateBall() {
    // Apply gravity
    ball.velocityY += 0.4;
    
    // Update position
    ball.x += ball.velocityX;
    ball.y += ball.velocityY;
    
    // Apply friction
    ball.velocityX *= ball.friction;
    ball.velocityY *= ball.friction;
    
    // Boundary collision
    if (ball.x - ball.radius < 0) {
        ball.x = ball.radius;
        ball.velocityX = -ball.velocityX * 0.8;
    }
    if (ball.x + ball.radius > canvas.width) {
        ball.x = canvas.width - ball.radius;
        ball.velocityX = -ball.velocityX * 0.8;
    }
    if (ball.y - ball.radius < 0) {
        ball.y = ball.radius;
        ball.velocityY = -ball.velocityY * 0.8;
    }
    if (ball.y + ball.radius > canvas.height - 100) {
        ball.y = canvas.height - 100 - ball.radius;
        ball.velocityY = -ball.velocityY * 0.8;
        ball.velocityX *= 0.95;
    }
}

// Check scoring
function checkScore() {
    // Player scores (shoots into AI hoop)
    const distToAIHoop = Math.hypot(ball.x - hoops.ai.x, ball.y - hoops.ai.y);
    if (distToAIHoop < hoops.ai.radius && ball.y < hoops.ai.y + 30) {
        if (playerScore === 0 || Date.now() - lastScore > 500) {
            playerScore += 2;
            lastScore = Date.now();
            resetBallPosition();
        }
    }
    
    // AI scores (shoots into player hoop)
    const distToPlayerHoop = Math.hypot(ball.x - hoops.player.x, ball.y - hoops.player.y);
    if (distToPlayerHoop < hoops.player.radius && ball.y < hoops.player.y + 30) {
        if (aiScore === 0 || Date.now() - lastScore > 500) {
            aiScore += 2;
            lastScore = Date.now();
            resetBallPosition();
        }
    }
}

let lastScore = 0;

// Reset ball position
function resetBallPosition() {
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;
    ball.velocityX = 0;
    ball.velocityY = 0;
}

// AI shooting
function aiShoot() {
    if (aiHasBall() && Math.random() > 0.95) {
        const angle = Math.atan2(hoops.player.y - ai.y, hoops.player.x - ai.x);
        const power = 7;
        ball.velocityX = Math.cos(angle) * power;
        ball.velocityY = Math.sin(angle) * power - 2;
    }
}

// Draw functions
function drawCourt() {
    // Court lines
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    
    // Center line
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.stroke();
    
    // Three-point line (player side)
    ctx.beginPath();
    ctx.arc(canvas.width - 100, 100, 120, 0, Math.PI, true);
    ctx.stroke();
    
    // Three-point line (AI side)
    ctx.beginPath();
    ctx.arc(100, 100, 120, 0, Math.PI, false);
    ctx.stroke();
    
    // Free throw line (player side)
    ctx.strokeRect(canvas.width - 150, 80, 100, 200);
    
    // Free throw line (AI side)
    ctx.strokeRect(50, 80, 100, 200);
}

function drawHoops() {
    // AI hoop (left side)
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.arc(hoops.ai.x, hoops.ai.y, hoops.ai.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 3;
    
    // Player hoop (right side)
    ctx.strokeStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(hoops.player.x, hoops.player.y, hoops.player.radius, 0, Math.PI * 2);
    ctx.stroke();
    
    // Backboards
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.fillRect(hoops.ai.x - 60, hoops.ai.y - 10, 30, 60);
    ctx.fillRect(hoops.player.x + 30, hoops.player.y - 10, 30, 60);
}

function drawPlayer() {
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(player.x + player.width / 2, player.y - 10, 8, 0, Math.PI * 2);
    ctx.fill();
}

function drawAI() {
    ctx.fillStyle = ai.color;
    ctx.fillRect(ai.x, ai.y, ai.width, ai.height);
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ai.x + ai.width / 2, ai.y - 10, 8, 0, Math.PI * 2);
    ctx.fill();
}

function drawBall() {
    ctx.fillStyle = ball.color;
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1;
    ctx.stroke();
}

function drawGround() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.fillRect(0, canvas.height - 100, canvas.width, 100);
}

// Update UI
function updateUI() {
    document.getElementById('playerScore').textContent = playerScore;
    document.getElementById('aiScore').textContent = aiScore;
    document.getElementById('timer').textContent = gameTime;
}

// Reset game
function resetGame() {
    gameTime = 60;
    playerScore = 0;
    aiScore = 0;
    player.y = canvas.height - 150;
    player.velocityY = 0;
    ai.y = canvas.height - 150;
    ai.velocityY = 0;
    resetBallPosition();
    gameRunning = true;
    document.getElementById('gameOver').classList.add('hidden');
}

// Game loop
let lastTime = Date.now();
function gameLoop() {
    const currentTime = Date.now();
    if (currentTime - lastTime > 1000) {
        gameTime--;
        lastTime = currentTime;
    }
    
    if (gameTime <= 0) {
        gameRunning = false;
        showGameOver();
    }
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (gameRunning) {
        // Update game state
        movePlayer();
        moveAI();
        updateBall();
        aiShoot();
        checkScore();
    }
    
    // Draw everything
    drawGround();
    drawCourt();
    drawHoops();
    drawPlayer();
    drawAI();
    drawBall();
    
    updateUI();
    requestAnimationFrame(gameLoop);
}

function showGameOver() {
    const gameOverDiv = document.getElementById('gameOver');
    const finalScore = document.getElementById('finalScore');
    
    if (playerScore > aiScore) {
        finalScore.textContent = `You Win! ${playerScore} - ${aiScore}`;
    } else if (aiScore > playerScore) {
        finalScore.textContent = `AI Wins! ${aiScore} - ${playerScore}`;
    } else {
        finalScore.textContent = `It's a Tie! ${playerScore} - ${aiScore}`;
    }
    
    gameOverDiv.classList.remove('hidden');
}

// Start the game
gameLoop();