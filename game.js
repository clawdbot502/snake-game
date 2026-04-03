const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const grid = 20, size = 20;
let snake = [{x: 10, y: 10}], food = {x: 15, y: 15}, dx = 0, dy = 0, score = 0;

function draw() {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#f00';
  ctx.fillRect(food.x * grid, food.y * grid, size - 2, size - 2);

  ctx.fillStyle = '#0f0';
  snake.forEach(s => ctx.fillRect(s.x * grid, s.y * grid, size - 2, size - 2));
}

function update() {
  const head = {x: snake[0].x + dx, y: snake[0].y + dy};

  if (head.x < 0 || head.x >= size || head.y < 0 || head.y >= size || snake.some(s => s.x === head.x && s.y === head.y)) {
    snake = [{x: 10, y: 10}]; dx = 0; dy = 0; score = 0;
  } else {
    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) {
      score++; food = {x: Math.floor(Math.random() * size), y: Math.floor(Math.random() * size)};
    } else {
      snake.pop();
    }
  }
  document.getElementById('score').textContent = 'Score: ' + score;
}

document.addEventListener('keydown', e => {
  if (e.key === 'ArrowUp' && dy === 0) { dx = 0; dy = -1; }
  if (e.key === 'ArrowDown' && dy === 0) { dx = 0; dy = 1; }
  if (e.key === 'ArrowLeft' && dx === 0) { dx = -1; dy = 0; }
  if (e.key === 'ArrowRight' && dx === 0) { dx = 1; dy = 0; }
});

setInterval(() => { update(); draw(); }, 100);
draw();
