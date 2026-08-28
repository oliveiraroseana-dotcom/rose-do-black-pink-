// --- 1. EFEITO DE PARTÍCULAS E ELEMENTOS CÓSMICOS (CANVAS) ---
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
let stars = [];
const mouse = { x: null, y: null, radius: 120 };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

window.addEventListener('mousemove', (e) => {
  mouse.x = e.x;
  mouse.y = e.y;
});

// Classe das Partículas Interativas
class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 1;
    this.baseX = this.x;
    this.baseY = this.y;
    this.density = (Math.random() * 30) + 1;
    this.color = '#66fcf1';
  }

  draw() {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.closePath();
    ctx.fill();
  }

  update() {
    let dx = mouse.x - this.x;
    let dy = mouse.y - this.y;
    let distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance < mouse.radius) {
      let forceDirectionX = dx / distance;
      let forceDirectionY = dy / distance;
      let maxDistance = mouse.radius;
      let force = (maxDistance - distance) / maxDistance;
      let directionX = forceDirectionX * force * this.density;
      let directionY = forceDirectionY * force * this.density;
      
      this.x -= directionX;
      this.y -= directionY;
    } else {
      if (this.x !== this.baseX) {
        let dx = this.x - this.baseX;
        this.x -= dx / 10;
      }
      if (this.y !== this.baseY) {
        let dy = this.y - this.baseY;
        this.y -= dy / 10;
      }
    }
  }
}

// Criar Estrelas e Luas no Fundo
class CelestialBody {
  constructor(type) {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.type = type;
    this.size = type === 'moon' ? 14 : Math.random() * 2;
  }

  draw() {
    if (this.type === 'star') {
      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = Math.random() * 0.8 + 0.2;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1.0;
    } else if (this.type === 'moon') {
      ctx.fillStyle = '#e0e6ed';
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#66fcf1';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }
}

function initParticles() {
  particles = [];
  stars = [];
  
  for (let i = 0; i < 70; i++) {
    particles.push(new Particle());
  }
  for (let i = 0; i < 100; i++) {
    stars.push(new CelestialBody('star'));
  }
  for (let i = 0; i < 3; i++) {
    stars.push(new CelestialBody('moon'));
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  stars.forEach(star => star.draw());
  particles.forEach(p => {
    p.draw();
    p.update();
  });
  
  requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();


// --- 2. BARRA DE PROGRESSO DE LEITURA ---
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = (scrollTop / docHeight) * 100;
  document.getElementById('progress-bar').style.width = scrolled + '%';
});


// --- 3. CONTADOR DE LIKES COM LOCALSTORAGE ---
const likeBtn = document.getElementById('like-btn');
const likeCountSpan = document.getElementById('like-count');

let savedLikes = parseInt(localStorage.getItem('blogPostLikes')) || 0;
likeCountSpan.textContent = savedLikes;

likeBtn.addEventListener('click', () => {
  savedLikes++;
  likeCountSpan.textContent = savedLikes;
  localStorage.setItem('blogPostLikes', savedLikes);
});


// --- 4. BOTÃO VOLTAR AO TOPO (SMOOTH SCROLL) ---
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
});

backToTopBtn
