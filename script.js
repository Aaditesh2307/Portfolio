// Particle Background Animation
class ParticleBackground {
    constructor() {
        this.canvas = document.getElementById('particles');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 50;

        this.resize();
        this.init();
        this.animate();

        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach(particle => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Wrap around edges
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;

            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(0, 212, 255, ${particle.opacity})`;
            this.ctx.fill();
        });

        // Draw connections
        this.particles.forEach((p1, i) => {
            this.particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = `rgba(0, 212, 255, ${0.15 * (1 - distance / 150)})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.stroke();
                }
            });
        });

        requestAnimationFrame(() => this.animate());
    }
}

// Scroll-triggered Animations
class ScrollAnimations {
    constructor() {
        this.elements = document.querySelectorAll('.fade-up');
        this.observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        this.elements.forEach(el => this.observer.observe(el));
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }
}

// 3D Card Hover Effect
class CardHoverEffect {
    constructor() {
        this.cards = document.querySelectorAll('.project-card, .profile-card');
        this.init();
    }

    init() {
        this.cards.forEach(card => {
            card.addEventListener('mousemove', (e) => this.handleMouseMove(e, card));
            card.addEventListener('mouseleave', () => this.handleMouseLeave(card));
        });
    }

    handleMouseMove(e, card) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    }

    handleMouseLeave(card) {
        card.style.transform = '';
    }
}

// Smooth Scrolling for Anchor Links
class SmoothScroll {
    constructor() {
        this.links = document.querySelectorAll('a[href^="#"]');
        this.init();
    }

    init() {
        this.links.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href === '#') return;

                e.preventDefault();
                const target = document.querySelector(href);

                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// Parallax Effect for Hero Section
class ParallaxEffect {
    constructor() {
        this.hero = document.querySelector('.hero');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const heroHeight = this.hero.offsetHeight;

            if (scrolled < heroHeight) {
                this.hero.style.transform = `translateY(${scrolled * 0.5}px)`;
                this.hero.style.opacity = 1 - (scrolled / heroHeight) * 0.5;
            }
        });
    }
}

// Hide Scroll Indicator on Scroll
class ScrollIndicator {
    constructor() {
        this.indicator = document.querySelector('.scroll-indicator');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;

            if (scrolled > 100) {
                this.indicator.style.opacity = '0';
                this.indicator.style.pointerEvents = 'none';
            } else {
                this.indicator.style.opacity = '1';
                this.indicator.style.pointerEvents = 'auto';
            }
        });
    }
}

// Lazy Loading for Images
class LazyImageLoader {
    constructor() {
        this.images = document.querySelectorAll('img[src]');
        this.observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            {
                threshold: 0.01,
                rootMargin: '50px'
            }
        );

        this.init();
    }

    init() {
        this.images.forEach(img => {
            this.observer.observe(img);
        });
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                this.observer.unobserve(img);
            }
        });
    }
}

// Enhanced Recognition Card Interactions
class RecognitionCards {
    constructor() {
        this.cards = document.querySelectorAll('.recognition-card');
        this.init();
    }

    init() {
        this.cards.forEach((card, index) => {
            card.addEventListener('click', () => {
                // Create modal overlay to view image in full size
                this.showImageModal(card.querySelector('img'));
            });
        });
    }

    showImageModal(img) {
        const modal = document.createElement('div');
        modal.className = 'image-modal';
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <img src="${img.src}" alt="${img.alt}">
                    <button class="modal-close">✕</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Add styles
        const style = document.createElement('style');
        style.textContent = `
            .image-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 9999;
                animation: fadeIn 0.3s ease;
            }
            
            .modal-overlay {
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 2rem;
            }
            
            .modal-content {
                position: relative;
                max-width: 90%;
                max-height: 90%;
            }
            
            .modal-content img {
                max-width: 100%;
                max-height: 90vh;
                border-radius: 16px;
                box-shadow: 0 20px 60px rgba(0, 212, 255, 0.3);
            }
            
            .modal-close {
                position: absolute;
                top: -40px;
                right: 0;
                background: rgba(255, 255, 255, 0.1);
                border: 2px solid rgba(255, 255, 255, 0.3);
                color: white;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                font-size: 1.5rem;
                cursor: pointer;
                transition: all 0.3s ease;
                backdrop-filter: blur(10px);
            }
            
            .modal-close:hover {
                background: rgba(255, 68, 102, 0.8);
                border-color: #ff4466;
                transform: rotate(90deg);
            }
        `;
        document.head.appendChild(style);

        // Close modal on click
        const closeBtn = modal.querySelector('.modal-close');
        const overlay = modal.querySelector('.modal-overlay');

        closeBtn.addEventListener('click', () => {
            modal.remove();
            style.remove();
        });

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                modal.remove();
                style.remove();
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', function escHandler(e) {
            if (e.key === 'Escape') {
                modal.remove();
                style.remove();
                document.removeEventListener('keydown', escHandler);
            }
        });
    }
}

// Code Snippet Copy Functionality
class CodeCopyButton {
    constructor() {
        this.snippets = document.querySelectorAll('.code-snippet');
        this.init();
    }

    init() {
        this.snippets.forEach(snippet => {
            const button = document.createElement('button');
            button.className = 'copy-code-btn';
            button.innerHTML = '📋 Copy';
            button.style.cssText = `
                position: absolute;
                top: 8px;
                right: 8px;
                background: rgba(0, 212, 255, 0.2);
                border: 1px solid var(--color-accent-primary);
                color: var(--color-accent-primary);
                padding: 4px 12px;
                border-radius: 6px;
                font-size: 0.75rem;
                cursor: pointer;
                transition: all 0.3s ease;
            `;

            snippet.style.position = 'relative';
            snippet.appendChild(button);

            button.addEventListener('click', () => {
                const code = snippet.querySelector('.code-content').textContent;
                navigator.clipboard.writeText(code).then(() => {
                    button.innerHTML = '✓ Copied!';
                    button.style.background = 'rgba(0, 255, 136, 0.2)';
                    button.style.borderColor = 'var(--color-success)';
                    button.style.color = 'var(--color-success)';

                    setTimeout(() => {
                        button.innerHTML = '📋 Copy';
                        button.style.background = 'rgba(0, 212, 255, 0.2)';
                        button.style.borderColor = 'var(--color-accent-primary)';
                        button.style.color = 'var(--color-accent-primary)';
                    }, 2000);
                });
            });

            button.addEventListener('mouseenter', () => {
                button.style.background = 'rgba(0, 212, 255, 0.3)';
                button.style.transform = 'translateY(-2px)';
            });

            button.addEventListener('mouseleave', () => {
                if (!button.innerHTML.includes('Copied')) {
                    button.style.background = 'rgba(0, 212, 255, 0.2)';
                    button.style.transform = 'translateY(0)';
                }
            });
        });
    }
}

// Initialize all features when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new ParticleBackground();
    new ScrollAnimations();
    new CardHoverEffect();
    new SmoothScroll();
    new ParallaxEffect();
    new ScrollIndicator();
    new LazyImageLoader();
    new RecognitionCards();
    new CodeCopyButton();
});

// Performance optimization: Pause animations when tab is not visible
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause heavy animations
        document.body.style.animationPlayState = 'paused';
    } else {
        // Resume animations
        document.body.style.animationPlayState = 'running';
    }
});
