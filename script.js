const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreElement = document.getElementById("score");
const gameOverText = document.getElementById("game-over-text");

// Grid and game size configuration
const gridSize = 20; 
const tileCount = canvas.width / gridSize;

// Game variables
let snake = [{ x: 10, y: 10 }]; // Start in the middle
let food = { x: 5, y: 5 };
let dx = 1;  // Horizontal velocity (moving right initially)
let dy = 0;  // Vertical velocity
let score = 0;
let gameInterval;
let gameSpeed = 100; // Milliseconds per frame
let isGameOver = false;

// Start the game loop
resetGame();

function gameLoop() {
    if (isGameOver) return;

    moveSnake();
    
    if (checkGameOver()) {
        isGameOver = true;
        gameOverText.classList.remove("hidden");
        clearInterval(gameInterval);
        return;
    }

    checkFoodCollision();
    draw();
}

function draw() {
    // Clear canvas
    ctx.fillStyle = "#111";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw snake
    ctx.fillStyle = "#00ff00"; // Green snake
    snake.forEach((part, index) => {
        // Make the head a slightly different color if you want
        ctx.fillStyle = index === 0 ? "#00ff88" : "#00cc00";
        ctx.fillRect(part.x * gridSize, part.y * gridSize, gridSize - 2, gridSize - 2);
    });

    // Draw food
    ctx.fillStyle = "#ff0055"; // Red food
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);
}

function moveSnake() {
    // Create new head based on velocity
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(head); // Add new head to front
    snake.pop(); // Remove tail (keeps snake same length unless eating)
}

function checkFoodCollision() {
    if (snake[0].x === food.x && snake[0].y === food.y) {
        score += 10;
        scoreElement.innerText = score;
        
        // Grow snake by duplicating the tail
        snake.push({ ...snake[snake.length - 1] });
        
        generateFood();
    }
}

function generateFood() {
    food.x = Math.floor(Math.random() * tileCount);
    food.y = Math.floor(Math.random() * tileCount);

    // Ensure food doesn't spawn on top of the snake
    snake.forEach(part => {
        if (part.x === food.x && part.y === food.y) {
            generateFood();
        }
    });
}

function checkGameOver() {
    const head = snake[0];

    // Wall collisions
    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
        return true;
    }

    // Self collisions (skip index 0 because that's the head itself)
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }
    return false;
}

// Handle Inputs
window.addEventListener("keydown", e => {
    switch (e.key) {
        case "ArrowUp":
        case "w":
        case "W":
            if (dy === 1) break; // Prevent moving backward into yourself
            dx = 0; dy = -1;
            break;
        case "ArrowDown":
        case "s":
        case "S":
            if (dy === -1) break;
            dx = 0; dy = 1;
            break;
        case "ArrowLeft":
        case "a":
        case "A":
            if (dx === 1) break;
            dx = -1; dy = 0;
            break;
        case "ArrowRight":
        case "d":
        case "D":
            if (dx === -1) break;
            dx = 1; dy = 0;
            break;
        case " ": // Spacebar to restart
            if (isGameOver) {
                resetGame();
            }
            break;
    }
});

function resetGame() {
    snake = [{ x: 10, y: 10 }];
    generateFood();
    dx = 1;
    dy = 0;
    score = 0;
    scoreElement.innerText = score;
    isGameOver = false;
    gameOverText.classList.add("hidden");
    
    clearInterval(gameInterval);
    gameInterval = setInterval(gameLoop, gameSpeed);
}