// --- NAVEGAÇÃO ENTRE PÁGINAS ---
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));

    const activePage = document.getElementById(pageId);
    if(activePage) activePage.classList.add('active');
    
    const items = document.querySelectorAll('.nav-item');
    if(pageId === 'home') items[0].classList.add('active');
    if(pageId === 'memorias') items[1].classList.add('active');
    if(pageId === 'contador') items[2].classList.add('active');

    window.scrollTo(0, 0);
}

// --- LÓGICA DO CONTADOR (14/11/2024) ---
// Alterado de 2025 para 2024 conforme solicitado
const startDate = new Date('2024-11-14T00:00:00'); 

function updateCounter() {
    const now = new Date();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById('days-number').innerText = days;
    document.getElementById('hours-number').innerText = hours.toString().padStart(2, '0');
    document.getElementById('minutes-number').innerText = minutes.toString().padStart(2, '0');
    document.getElementById('seconds-number').innerText = seconds.toString().padStart(2, '0');
}

setInterval(updateCounter, 1000);
updateCounter();

// --- SISTEMA DE PARTÍCULAS (400) ---
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', () => { resizeCanvas(); init(); });
resizeCanvas();

let particlesArray = [];
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.2 + 0.5; 
        this.speedY = Math.random() * 0.4 + 0.1;
        this.speedX = (Math.random() - 0.5) * 0.2;
        this.color = `rgba(214, 0, 28, ${Math.random() * 0.5 + 0.3})`;
    }
    update() {
        this.y -= this.speedY;
        this.x += this.speedX;
        if (this.y < 0) { this.y = canvas.height; this.x = Math.random() * canvas.width; }
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 5;
        ctx.shadowColor = '#d6001c';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0; 
    }
}

function init() {
    particlesArray = [];
    const numberOfParticles = 400; 
    for (let i = 0; i < numberOfParticles; i++) { particlesArray.push(new Particle()); }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    requestAnimationFrame(animate);
}
init();
animate();