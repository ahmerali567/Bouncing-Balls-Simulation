// Utility: Random Hex Color
function randomColor() {
  return "#" + Math.floor(Math.random() * 16777215).toString(16);
}

// Base Class: Ball
class Ball {
  constructor(x, y, radius, color, velocityX, velocityY) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.color = color;
    this.vx = velocityX;
    this.vy = velocityY;
  }

  draw(ctx) {
    ctx.beginPath();
    ctx.shadowBlur = 25;
    ctx.shadowColor = this.color;
    ctx.fillStyle = this.color;
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  update(canvas) {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x + this.radius > canvas.width || this.x - this.radius < 0) {
      this.vx *= -1;
    }
    if (this.y + this.radius > canvas.height || this.y - this.radius < 0) {
      this.vy *= -1;
    }
  }
}

// Subclass: MovingBall with acceleration
class MovingBall extends Ball {
  constructor(x, y, radius, color, velocityX, velocityY, ax, ay) {
    super(x, y, radius, color, velocityX, velocityY);
    this.ax = ax;
    this.ay = ay;
  }

  update(canvas) {
    this.vx += this.ax;
    this.vy += this.ay;
    super.update(canvas);
  }
}

// Setup
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const balls = [];

// Create some random balls
for (let i = 0; i < 20; i++) {
  const r = 15 + Math.random() * 15;
  const x = Math.random() * (canvas.width - r * 2) + r;
  const y = Math.random() * (canvas.height - r * 2) + r;
  const vx = (Math.random() - 0.5) * 6;
  const vy = (Math.random() - 0.5) * 6;
  balls.push(new Ball(x, y, r, randomColor(), vx, vy));
}

// Add ball on click
canvas.addEventListener("click", e => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const r = 15 + Math.random() * 15;
  const vx = (Math.random() - 0.5) * 6;
  const vy = (Math.random() - 0.5) * 6;
  balls.push(new MovingBall(x, y, r, randomColor(), vx, vy, 0.05, 0.05));

  // Pulse animation effect
  const pulse = document.createElement("div");
  pulse.className = "click-effect";
  pulse.style.left = e.pageX - 15 + "px";
  pulse.style.top = e.pageY - 15 + "px";
  document.body.appendChild(pulse);
  setTimeout(() => pulse.remove(), 500);
});

// Animation Loop
function animate() {
  // semi-transparent background for trail
  ctx.fillStyle = "rgba(20, 30, 48, 0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  balls.forEach(ball => {
    ball.update(canvas);
    ball.draw(ctx);
  });

  document.getElementById("info").textContent = `Balls: ${balls.length}`;

  requestAnimationFrame(animate);
}

animate();
