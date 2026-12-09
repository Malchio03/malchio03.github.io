// ===== Cambio tema =====
const root = document.documentElement;
const themeToggle = document.querySelector('#theme-toggle');

themeToggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;

    try {
        localStorage.setItem('theme', next);
    } catch (error) {
    }
});

// ===== Menu mobile =====
const menuToggle = document.querySelector('#menu-toggle');
const navLinks = document.querySelector('.nav-links');

function setMenu(open) {
    navLinks.classList.toggle('active', open);
    menuToggle.setAttribute('aria-expanded', String(open));
}

menuToggle.addEventListener('click', () => {
    setMenu(!navLinks.classList.contains('active'));
});

navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
});

// ===== Animazione degli elementi allo scroll =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((element, index) => {
    element.style.transitionDelay = `${(index % 4) * 80}ms`;
    observer.observe(element);
});

// ===== Carosello degli screenshot =====
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('[data-carousel]').forEach((carousel) => {
    const track = carousel.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const dotsContainer = carousel.querySelector('.carousel-dots');
    let current = 0;

    const dots = slides.map((_, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot';
        dot.setAttribute('aria-label', `Go to screenshot ${index + 1}`);
        dot.addEventListener('click', () => goTo(index));
        dotsContainer.append(dot);
        return dot;
    });

    function goTo(index) {
        current = (index + slides.length) % slides.length; 
        track.scrollTo({
            left: current * track.clientWidth,
            behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
    }

    function updateDots() {
        current = Math.round(track.scrollLeft / track.clientWidth);
        dots.forEach((dot, index) => {
            dot.setAttribute('aria-current', String(index === current));
        });
    }

    carousel.querySelector('.carousel-prev').addEventListener('click', () => goTo(current - 1));
    carousel.querySelector('.carousel-next').addEventListener('click', () => goTo(current + 1));
    track.addEventListener('scroll', updateDots, { passive: true });

    carousel.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') goTo(current - 1);
        if (event.key === 'ArrowRight') goTo(current + 1);
    });

    updateDots();
});

document.querySelector('#year').textContent = new Date().getFullYear();
