document.addEventListener('DOMContentLoaded', () => {
    // ============================================
    // 1. VANTA.JS NET BACKGROUND
    // ============================================
    VANTA.NET({
        el: "#vanta-bg",
        mouseControls: true, touchControls: true, gyroControls: false,
        minHeight: 200.00, minWidth: 200.00, scale: 1.00, scaleMobile: 1.00,
        color: 0x2563eb, backgroundColor: 0xffffff,
        points: 12.00, maxDistance: 22.00, spacing: 16.00
    });

    // ============================================
    // 2. NAVBAR: scroll effect + active link
    // ============================================
    const nav = document.querySelector('.glass-nav');
    const vantaCanvas = document.querySelector('#vanta-bg canvas');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    function updateNav() {
        const scrollY = window.scrollY;
        // Shrink nav on scroll
        if (scrollY > 100) {
            nav.style.padding = '0.6rem 0';
            nav.style.background = 'rgba(255, 255, 255, 0.95)';
        } else {
            nav.style.padding = '1.2rem 0';
            nav.style.background = 'rgba(255, 255, 255, 0.7)';
        }
        // Dynamic hue on Vanta
        if (vantaCanvas) {
            vantaCanvas.style.filter = `hue-rotate(${scrollY * 0.05}deg)`;
        }
        // Active nav link highlight
        let current = '';
        sections.forEach(sec => {
            const top = sec.offsetTop - 200;
            if (scrollY >= top) current = sec.getAttribute('id');
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) link.classList.add('active');
        });
    }
    window.addEventListener('scroll', updateNav);
    updateNav();

    // ============================================
    // 3. TYPED TEXT in Hero
    // ============================================
    const typedEl = document.getElementById('typed-text');
    const phrases = [
        'Điện tử Viễn thông & Tech Enthusiast',
        'IoT Lover',
        'ESP32 Explorer',
        'Sinh viên ĐHCN — UET K70'
    ];
    let phraseIdx = 0, charIdx = 0, isDeleting = false;

    function typeLoop() {
        const current = phrases[phraseIdx];
        if (isDeleting) {
            typedEl.textContent = current.substring(0, charIdx--);
            if (charIdx < 0) { isDeleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; }
        } else {
            typedEl.textContent = current.substring(0, charIdx++);
            if (charIdx > current.length) { isDeleting = true; setTimeout(typeLoop, 2000); return; }
        }
        setTimeout(typeLoop, isDeleting ? 30 : 60);
    }
    if (typedEl) typeLoop();

    // ============================================
    // 4. SCROLL REVEAL — unique per element
    // ============================================
    const revealTypes = ['up', 'left', 'right', 'scale', 'rotate'];

    document.querySelectorAll('.reveal-item').forEach(el => {
        el.setAttribute('data-reveal', revealTypes[Math.floor(Math.random() * revealTypes.length)]);
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            } else {
                entry.target.classList.remove('revealed');
                entry.target.setAttribute('data-reveal', revealTypes[Math.floor(Math.random() * revealTypes.length)]);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -80px 0px' });

    document.querySelectorAll('.reveal-item').forEach(el => revealObserver.observe(el));

    // ============================================
    // 5. COUNT-UP ANIMATION for Stats
    // ============================================
    const statNums = document.querySelectorAll('.stat-num[data-target]');
    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target);
                let count = 0;
                const interval = setInterval(() => {
                    count++;
                    el.textContent = count;
                    if (count >= target) clearInterval(interval);
                }, 120);
                countObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    statNums.forEach(el => countObserver.observe(el));

    // ============================================
    // 6. HOBBY CARDS — tilt effect on hover
    // ============================================
    document.querySelectorAll('.hobby-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `translateY(-8px) perspective(500px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // ============================================
    // 7. PARALLAX STICKERS (Contact section)
    // ============================================
    const contactSection = document.querySelector('.contact-section');
    const stickers = document.querySelectorAll('.parallax-el');

    if (contactSection && stickers.length > 0) {
        contactSection.addEventListener('mousemove', (e) => {
            const rect = contactSection.getBoundingClientRect();
            const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
            const mouseY = (e.clientY - rect.top) / rect.height - 0.5;
            stickers.forEach(sticker => {
                const speed = parseFloat(sticker.dataset.speed) || 1;
                sticker.style.transform = `translate(${mouseX * speed * 35}px, ${mouseY * speed * 35}px)`;
            });
        });
        contactSection.addEventListener('mouseleave', () => {
            stickers.forEach(sticker => {
                sticker.style.transition = 'transform 0.6s ease';
                sticker.style.transform = 'translate(0, 0)';
                setTimeout(() => { sticker.style.transition = ''; }, 600);
            });
        });
    }
});
