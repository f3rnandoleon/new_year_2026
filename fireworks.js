const overlay = document.getElementById("startOverlay");
const timerEl = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const music = document.getElementById("music");
const messageCard = document.getElementById("newYearMessage");
const messageLines = document.querySelectorAll(".message-card .line");

let soundEnabled = false;

/* 🕛 Medianoche Bolivia (UTC-4) */
const targetDate = new Date("2025-01-01T00:00:00-04:00");

function updateCountdown() {
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) {
    timerEl.textContent = "00:00:00";
    startBtn.disabled = false;
    return;
  }

  const hours = String(Math.floor(diff / (1000 * 60 * 60))).padStart(2, "0");
  const minutes = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, "0");
  const seconds = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");

  timerEl.textContent = `${hours}:${minutes}:${seconds}`;
}

/* ⏱️ Actualiza cada segundo */
updateCountdown();
setInterval(updateCountdown, 1000);

/* ▶ Botón solo cuando ya es 2026 */
startBtn.addEventListener("click", () => {
  soundEnabled = true;
  overlay.style.display = "none";
  music.volume = 0.1;
  music.play();

  // Mostrar mensaje después de 2 segundos
  setTimeout(() => {
    messageCard.classList.remove("hidden");

    messageLines.forEach((line, index) => {
        setTimeout(() => {
        line.style.animation = "lineFade 1.2s ease forwards";
        }, index * 700);
    });

    }, 1000);

});



overlay.addEventListener("click", () => {
  soundEnabled = true;
  overlay.style.display = "none";
  music.volume = 0.1;
  music.play();
});

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

window.addEventListener("resize", () => {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
});

const particles = [];
const gravity = 0.05;

const colors = [
  "#ff0043", "#14fc56", "#1e90ff",
  "#ffd700", "#ff7f50", "#da70d6",
  "#00ffff", "#ff00ff", "#ffffff"
];

function randomColor() {
  return colors[Math.floor(Math.random() * colors.length)];
}

class Particle {
  constructor(x, y, vx, vy, color, size = 2) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.alpha = 1;
    this.color = color;
    this.size = size;
    this.trail = [];
  }

  update() {
    this.trail.push({ x: this.x, y: this.y });
    if (this.trail.length > 5) this.trail.shift();

    this.vy += gravity;
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= 0.012;
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;

    this.trail.forEach((t, i) => {
      ctx.globalAlpha = this.alpha * (i / this.trail.length);
      ctx.beginPath();
      ctx.arc(t.x, t.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }
}

/* 🔥 TIPOS DE EXPLOSIÓN */

function classicExplosion(x, y) {
  for (let i = 0; i < 100; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 6 + 2;
    particles.push(
      new Particle(
        x, y,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
        randomColor()
      )
    );
  }
}

function ringExplosion(x, y) {
  const count = 120;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = 5;
    particles.push(
      new Particle(
        x, y,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
        randomColor(),
        2.5
      )
    );
  }
}

function doubleExplosion(x, y) {
  classicExplosion(x, y);
  setTimeout(() => classicExplosion(x, y), 200);
}

function palmExplosion(x, y) {
  for (let i = 0; i < 80; i++) {
    const angle = Math.random() * Math.PI - Math.PI / 2;
    const speed = Math.random() * 5 + 3;
    particles.push(
      new Particle(
        x, y,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
        "#ffd700",
        2
      )
    );
  }
}

function multicolorExplosion(x, y) {
  for (let i = 0; i < 110; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 6 + 2;
    particles.push(
      new Particle(
        x, y,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
        randomColor(),
        Math.random() * 3 + 1
      )
    );
  }
}

/* 🎯 LANZADOR ALEATORIO */
function launchFirework() {
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height * 0.45;

  const types = [
    classicExplosion,
    ringExplosion,
    doubleExplosion,
    palmExplosion,
    multicolorExplosion
  ];

  const firework = types[Math.floor(Math.random() * types.length)];
  firework(x, y);
}

/* 🎬 ANIMACIÓN */
function animate() {
  ctx.fillStyle = "rgba(0,0,0,0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].draw();

    if (particles[i].alpha <= 0) {
      particles.splice(i, 1);
    }
  }

  requestAnimationFrame(animate);
}

setInterval(launchFirework, 600);
animate();

