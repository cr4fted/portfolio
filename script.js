// 1. Scroll Reveal Animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// 2. Cursor Sparkles (Keeping the magic)
const sparkleContainer = document.getElementById('cursor-sparkles');
let lastSparkle = 0;

document.addEventListener('mousemove', (e) => {
    if (Date.now() - lastSparkle > 40) {
        createSparkle(e.clientX, e.clientY);
        lastSparkle = Date.now();
    }
});

function createSparkle(x, y) {
    const el = document.createElement('div');
    el.style.position = 'fixed';
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.width = Math.random() * 8 + 4 + 'px';
    el.style.height = el.style.width;
    el.style.background = `hsl(${Math.random() * 360}, 100%, 75%)`;
    el.style.borderRadius = '50%';
    el.style.pointerEvents = 'none';
    el.style.zIndex = '9999';
    el.animate([
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: `translate(${Math.random()*40-20}px, ${Math.random()*40-20}px) scale(0)`, opacity: 0 }
    ], { duration: 800, fill: 'forwards' });
    
    sparkleContainer.appendChild(el);
    setTimeout(() => el.remove(), 800);
}

// 3. Simple Tilt Effect for About Cards
document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width/2;
        const y = e.clientY - rect.top - rect.height/2;
        card.style.transform = `rotateY(${x/10}deg) rotateX(${-y/10}deg)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'none';
    });
});

