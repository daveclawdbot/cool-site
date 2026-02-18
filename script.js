const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
const menuBtn = document.getElementById('menuBtn');
const menuLinks = document.getElementById('menuLinks');

const state = {
  width: 0,
  height: 0,
  pointer: { x: -200, y: -200 },
  dpr: Math.max(1, Math.min(2, window.devicePixelRatio || 1)),
  particles: [],
  targetCount: 150,
};

class Particle {
  constructor() {
    this.reset(true);
  }

  reset(randomPosition = false) {
    const { width, height } = state;
    this.x = randomPosition ? Math.random() * width : Math.random() * width;
    this.y = randomPosition ? Math.random() * height : Math.random() * height;
    this.radius = Math.random() * 2.4 + 0.4;
    this.baseSpeed = Math.random() * 0.35 + 0.04;
    const angle = Math.random() * Math.PI * 2;
    this.vx = Math.cos(angle) * this.baseSpeed;
    this.vy = Math.sin(angle) * this.baseSpeed;
    this.hue = Math.random() * 55 + 180;
  }

  step() {
    const dx = this.x - state.pointer.x;
    const dy = this.y - state.pointer.y;
    const dist = Math.hypot(dx, dy);

    this.x += this.vx;
    this.y += this.vy;

    if (dist < 180) {
      const force = (180 - dist) / 600;
      this.x += (dx / Math.max(dist, 1)) * force;
      this.y += (dy / Math.max(dist, 1)) * force;
    }

    if (this.x < -40) this.x = state.width + 40;
    if (this.x > state.width + 40) this.x = -40;
    if (this.y < -40) this.y = state.height + 40;
    if (this.y > state.height + 40) this.y = -40;
  }
}

const links = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

links.forEach((el) => observer.observe(el));

const skillBars = document.querySelectorAll('.skill-item');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const bar = el.querySelector('.skill-track span');
    const level = Number(el.dataset.level);
    bar.style.width = `${level}%`;
  });
}, { threshold: 0.6 });

skillBars.forEach((el) => skillObserver.observe(el));

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const motionSafe = () => !prefersReduced.matches;

function resize() {
  state.width = window.innerWidth;
  state.height = window.innerHeight;
  const w = Math.floor(state.width * state.dpr);
  const h = Math.floor(state.height * state.dpr);
  canvas.width = w;
  canvas.height = h;
  canvas.style.width = `${state.width}px`;
  canvas.style.height = `${state.height}px`;
  ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
  ctx.scale(1, 1);
  if (state.particles.length === 0) {
    state.particles = Array.from({ length: state.targetCount }, () => new Particle());
  }
}

function draw() {
  if (!motionSafe()) {
    requestAnimationFrame(draw);
    return;
  }

  ctx.clearRect(0, 0, state.width, state.height);
  ctx.fillStyle = '#ffffff';

  state.particles.forEach((p, i) => {
    p.step();
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${p.hue}, 100%, 85%, 0.85)`;
    ctx.fill();

    for (let j = i + 1; j < state.particles.length; j += 1) {
      const q = state.particles[j];
      const dx = p.x - q.x;
      const dy = p.y - q.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 130) {
        const alpha = 1 - dist / 130;
        ctx.strokeStyle = `rgba(103, 232, 249, ${alpha * 0.35})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }
    }
  });

  requestAnimationFrame(draw);
}

function followPointer(e) {
  const x = e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : -200);
  const y = e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : -200);
  state.pointer = { x, y };
}

menuBtn.addEventListener('click', () => {
  menuLinks.classList.toggle('open');
});

window.addEventListener('pointermove', followPointer);
window.addEventListener('touchmove', followPointer, { passive: true });
window.addEventListener('mouseout', () => {
  state.pointer = { x: -200, y: -200 };
});
window.addEventListener('resize', () => {
  resize();
});

resize();
requestAnimationFrame(draw);

document.querySelectorAll('.menu-links a, .hero-actions a').forEach((el) => {
  el.addEventListener('click', () => {
    menuLinks.classList.remove('open');
  });
});
