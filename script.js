const canvas = document.getElementById("pong-canvas");
const ctx = canvas.getContext("2d");

const WIDTH = canvas.width;
const HEIGHT = canvas.height;

// Paddle settings
const PADDLE_WIDTH = 10;
const PADDLE_HEIGHT = 100;
const PADDLE_MARGIN = 20;
const PADDLE_SPEED = 5;

// Ball settings
const BALL_SIZE = 16;
const BALL_SPEED = 5;

// Game state
let leftPaddleY = HEIGHT / 2 - PADDLE_HEIGHT / 2;
let rightPaddleY = HEIGHT / 2 - PADDLE_HEIGHT / 2;
let ballX = WIDTH / 2 - BALL_SIZE / 2;
let ballY = HEIGHT / 2 - BALL_SIZE / 2;
let ballVX = BALL_SPEED * (Math.random() < 0.5 ? 1 : -1);
let ballVY = BALL_SPEED * (Math.random() * 2 - 1);

let leftScore = 0;
let rightScore = 0;

// Mouse control for player paddle
canvas.addEventListener("mousemove", function (e) {
  const rect = canvas.getBoundingClientRect();
  const mouseY = e.clientY - rect.top;
  leftPaddleY = mouseY - PADDLE_HEIGHT / 2;
  // Clamp paddle within bounds
  leftPaddleY = Math.max(0, Math.min(HEIGHT - PADDLE_HEIGHT, leftPaddleY));
});

function draw() {
  // Clear
  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  // Draw middle line
  ctx.setLineDash([10, 10]);
  ctx.beginPath();
  ctx.moveTo(WIDTH / 2, 0);
  ctx.lineTo(WIDTH / 2, HEIGHT);
  ctx.strokeStyle = "#fff";
  ctx.stroke();
  ctx.setLineDash([]);

  // Draw paddles
  ctx.fillStyle = "#fff";
  ctx.fillRect(
    PADDLE_MARGIN,
    leftPaddleY,
    PADDLE_WIDTH,
    PADDLE_HEIGHT
  ); // Left paddle
  ctx.fillRect(
    WIDTH - PADDLE_MARGIN - PADDLE_WIDTH,
    rightPaddleY,
    PADDLE_WIDTH,
    PADDLE_HEIGHT
  ); // Right paddle

  // Draw ball
  ctx.fillRect(ballX, ballY, BALL_SIZE, BALL_SIZE);

  // Draw scores
  ctx.font = "48px Arial";
  ctx.fillText(leftScore, WIDTH / 4, 50);
  ctx.fillText(rightScore, (3 * WIDTH) / 4, 50);
}

function update() {
  // Ball movement
  ballX += ballVX;
  ballY += ballVY;

  // Ball collision with top/bottom
  if (ballY <= 0) {
    ballY = 0;
    ballVY = -ballVY;
  }
  if (ballY + BALL_SIZE >= HEIGHT) {
    ballY = HEIGHT - BALL_SIZE;
    ballVY = -ballVY;
  }

  // Ball collision with left paddle
  if (
    ballX <= PADDLE_MARGIN + PADDLE_WIDTH &&
    ballY + BALL_SIZE >= leftPaddleY &&
    ballY <= leftPaddleY + PADDLE_HEIGHT
  ) {
    ballX = PADDLE_MARGIN + PADDLE_WIDTH;
    ballVX = -ballVX;
    // Add some paddle "spin"
    ballVY +=
      (ballY + BALL_SIZE / 2 - (leftPaddleY + PADDLE_HEIGHT / 2)) * 0.15;
  }

  // Ball collision with right paddle
  if (
    ballX + BALL_SIZE >= WIDTH - PADDLE_MARGIN - PADDLE_WIDTH &&
    ballY + BALL_SIZE >= rightPaddleY &&
    ballY <= rightPaddleY + PADDLE_HEIGHT
  ) {
    ballX = WIDTH - PADDLE_MARGIN - PADDLE_WIDTH - BALL_SIZE;
    ballVX = -ballVX;
    ballVY +=
      (ballY + BALL_SIZE / 2 - (rightPaddleY + PADDLE_HEIGHT / 2)) * 0.15;
  }

  // Ball out of bounds (score)
  if (ballX < 0) {
    rightScore++;
    resetBall();
  }
  if (ballX + BALL_SIZE > WIDTH) {
    leftScore++;
    resetBall();
  }

  // AI for right paddle (basic)
  const rightPaddleCenter = rightPaddleY + PADDLE_HEIGHT / 2;
  if (rightPaddleCenter < ballY + BALL_SIZE / 2 - 10) {
    rightPaddleY += PADDLE_SPEED;
  } else if (rightPaddleCenter > ballY + BALL_SIZE / 2 + 10) {
    rightPaddleY -= PADDLE_SPEED;
  }
  // Clamp within bounds
  rightPaddleY = Math.max(0, Math.min(HEIGHT - PADDLE_HEIGHT, rightPaddleY));
}

function resetBall() {
  ballX = WIDTH / 2 - BALL_SIZE / 2;
  ballY = HEIGHT / 2 - BALL_SIZE / 2;
  ballVX = BALL_SPEED * (Math.random() < 0.5 ? 1 : -1);
  ballVY = BALL_SPEED * (Math.random() * 2 - 1);
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();
