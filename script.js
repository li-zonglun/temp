document.addEventListener('DOMContentLoaded', () => {
    // Scroll Animation Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('section-visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.hidden-section').forEach((section) => {
        observer.observe(section);
    });

    // Custom Confetti System
    const canvas = document.getElementById('confetti');
    const ctx = canvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    let particles = [];
    const colors = ['#c084fc', '#ec4899', '#f59e0b', '#3b82f6', '#10b981', '#fde68a'];

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height - height;
            this.size = Math.random() * 8 + 4;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.speedX = Math.random() * 4 - 2;
            this.speedY = Math.random() * 4 + 2;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 5 - 2.5;
            this.shape = Math.random() > 0.5 ? 'circle' : 'rect';
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.rotation += this.rotationSpeed;

            if (this.y > height) {
                this.y = -20;
                this.x = Math.random() * width;
                this.speedX = Math.random() * 4 - 2;
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate((this.rotation * Math.PI) / 180);
            ctx.fillStyle = this.color;
            ctx.beginPath();
            if (this.shape === 'circle') {
                ctx.arc(0, 0, this.size, 0, Math.PI * 2);
            } else {
                ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            }
            ctx.fill();
            ctx.restore();
        }
    }

    function initConfetti(count = 100) {
        particles = [];
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }

    let animationId;
    function animateConfetti() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        animationId = requestAnimationFrame(animateConfetti);
    }

    // Resize handler
    window.addEventListener('resize', () => {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    });

    // Start with a gentle confetti shower
    initConfetti(50);
    animateConfetti();

    // Button interaction for a confetti explosion
    const celebrateBtn = document.getElementById('celebrateBtn');
    celebrateBtn.addEventListener('click', () => {
        // Add more particles and give them a burst upwards initially if we want, 
        // but simply adding more density works well
        initConfetti(300);
        
        // Return to normal after a bit
        setTimeout(() => {
            initConfetti(50);
        }, 3000);
    });
});
