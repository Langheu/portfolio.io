document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. ANIMATION DES PARTICULES (BACKGROUND) ---
    const canvas = document.getElementById('bgCanvas');
    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    let particles = [];
    class Particle {
        constructor() {
            this.init();
        }
        init() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 5 + 6;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.init();
        }
        draw() {
            ctx.fillStyle = 'rgba(85, 239, 196, 0.2)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < 100; i++) particles.push(new Particle());

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animate);
    }
    animate();

    // --- 2. MENU MOBILE (BURGER) ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // --- 3. EFFET 3D SUR L'IMAGE (ACCUEIL) ---
    const heroImg = document.querySelector('.hexagon-border');
    if (heroImg) {
        document.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            heroImg.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });
    }

const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Empêche le rechargement de la page
        
        const submitBtn = this.querySelector('button');
        const originalText = submitBtn.innerHTML;
        
        // Simulation d'envoi (Animation du bouton)
        submitBtn.innerHTML = 'ENVOI EN COURS... <i class="fas fa-spinner fa-spin"></i>';
        submitBtn.style.opacity = '0.7';

        setTimeout(() => {
            submitBtn.innerHTML = 'MESSAGE ENVOYÉ ! <i class="fas fa-check"></i>';
            submitBtn.style.background = '#ffffff';
            submitBtn.style.color = '#000000';
            this.reset(); // Vide le formulaire

            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = 'var(--primary)';
                submitBtn.style.color = '#000000';
                submitBtn.style.opacity = '1';
            }, 3000);
        }, 2000);
    });
}

});