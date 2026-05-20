/* ============================================
   MATRIX HACKER v3 — Continuous Animations JS
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);
    const isFine = window.matchMedia('(pointer: fine)').matches;

    // ============ CURSOR ============
    const dot = document.getElementById('cursorDot');
    const outline = document.getElementById('cursorOutline');
    if (isFine && dot && outline) {
        let mx = 0, my = 0, ox = 0, oy = 0;
        document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.left = mx + 'px'; dot.style.top = my + 'px'; });
        (function follow() { ox += (mx - ox) * 0.15; oy += (my - oy) * 0.15; outline.style.left = ox + 'px'; outline.style.top = oy + 'px'; requestAnimationFrame(follow); })();
        document.querySelectorAll('a,button,.project-card,.skill-card,.exp-card,.mq-item,.edu-card,.sfbtn,.ci-card').forEach(el => {
            el.addEventListener('mouseenter', () => outline.classList.add('hover'));
            el.addEventListener('mouseleave', () => outline.classList.remove('hover'));
        });
    }

    // ============ MATRIX RAIN ============
    const canvas = document.getElementById('matrixCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEF{}[]<>|=+-*#@$%';
        const fs = 14;
        let cols, drops;
        function initRain() {
            canvas.width = canvas.parentElement.offsetWidth;
            canvas.height = canvas.parentElement.offsetHeight;
            cols = Math.floor(canvas.width / fs);
            drops = Array.from({ length: cols }, () => Math.random() * -100);
        }
        initRain();
        let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(initRain, 200); });
        (function rain() {
            ctx.fillStyle = 'rgba(13,17,23,0.06)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < drops.length; i++) {
                if (drops[i] < 0) { drops[i]++; continue; }
                const ch = chars[Math.floor(Math.random() * chars.length)];
                const y = drops[i] * fs;
                ctx.fillStyle = '#00ff41';
                ctx.font = `bold ${fs}px 'Fira Code',monospace`;
                ctx.fillText(ch, i * fs, y);
                if (drops[i] > 1) {
                    ctx.fillStyle = `rgba(0,255,65,${0.05 + Math.random() * 0.08})`;
                    ctx.font = `${fs}px 'Fira Code',monospace`;
                    ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * fs, y - fs * 2);
                }
                if (y > canvas.height && Math.random() > 0.975) drops[i] = Math.random() * -20;
                drops[i]++;
            }
            requestAnimationFrame(rain);
        })();
    }

    // ============ TYPING ============
    const phrases = ['Técnico en Desarrollo de Sistemas', 'Diseñador Gráfico', 'Cybersecurity Student', 'CCNA · eJPT · OSCP', 'Soporte TI & Infraestructura', 'Pentester in training_'];
    const typedEl = document.getElementById('typedText');
    let pI = 0, cI = 0, del = false;
    (function typeLoop() {
        if (!typedEl) return;
        del ? cI-- : cI++;
        typedEl.textContent = phrases[pI].substring(0, cI);
        let spd = del ? 30 : 65;
        if (!del && cI === phrases[pI].length) { spd = 2200; del = true; }
        else if (del && cI === 0) { del = false; pI = (pI + 1) % phrases.length; spd = 500; }
        setTimeout(typeLoop, spd);
    })();

    // ============ HEADER + PROGRESS ============
    const topbar = document.getElementById('topbar');
    const prog = document.getElementById('scrollProgress');
    window.addEventListener('scroll', () => {
        topbar.classList.toggle('scrolled', scrollY > 60);
        const t = document.documentElement.scrollHeight - innerHeight;
        if (t > 0) prog.style.width = ((scrollY / t) * 100) + '%';
    });

    // ============ SIDE NAV ============
    const secs = document.querySelectorAll('section[id]');
    const dots = document.querySelectorAll('.side-dot');
    window.addEventListener('scroll', () => {
        const sp = scrollY + 300;
        secs.forEach(s => { if (sp >= s.offsetTop && sp < s.offsetTop + s.offsetHeight) dots.forEach(d => d.classList.toggle('active', d.getAttribute('href') === '#' + s.id)); });
    });

    // ============ FULLSCREEN MENU ============
    const menuBtn = document.getElementById('menuBtn');
    const fsMenu = document.getElementById('fsMenu');
    menuBtn.addEventListener('click', () => { menuBtn.classList.toggle('active'); fsMenu.classList.toggle('active'); document.body.style.overflow = fsMenu.classList.contains('active') ? 'hidden' : ''; });
    fsMenu.querySelectorAll('.fs-link').forEach(l => l.addEventListener('click', () => { menuBtn.classList.remove('active'); fsMenu.classList.remove('active'); document.body.style.overflow = ''; }));

    // ============ SMOOTH SCROLL ============
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function (e) { e.preventDefault(); const t = document.querySelector(this.getAttribute('href')); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + pageYOffset - 80, behavior: 'smooth' }); });
    });

    // ============ COUNTERS ============
    let cntDone = false;
    ScrollTrigger.create({ trigger: '.hero-counters', start: 'top 85%', once: true, onEnter: () => {
        if (cntDone) return; cntDone = true;
        document.querySelectorAll('.counter-num').forEach(el => {
            const tg = +el.dataset.target; let c = 0;
            const timer = setInterval(() => { c += Math.max(1, tg / 45); if (c >= tg) { c = tg; clearInterval(timer); } el.textContent = Math.floor(c); }, 35);
        });
    }});

    // ============ 3D TILT ============
    if (isFine) {
        document.querySelectorAll('.tilt-card').forEach(c => {
            c.addEventListener('mousemove', e => {
                const r = c.getBoundingClientRect();
                const rx = ((e.clientY - r.top - r.height / 2) / (r.height / 2)) * 6;
                const ry = ((r.width / 2 - (e.clientX - r.left)) / (r.width / 2)) * 6;
                c.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.015,1.015,1.015)`;
                c.style.transition = 'transform .05s linear';
            });
            c.addEventListener('mouseleave', () => { c.style.transform = ''; c.style.transition = 'transform .4s ease'; });
        });
    }

    // ============ TEXT DECODE ============
    const decChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*!?<>{}[]';
    function decodeText(el) {
        const orig = el.textContent, len = orig.length;
        let iter = 0;
        const iv = setInterval(() => {
            el.textContent = orig.split('').map((ch, i) => i < iter ? orig[i] : decChars[Math.floor(Math.random() * decChars.length)]).join('');
            iter += .5;
            if (iter >= len) { el.textContent = orig; clearInterval(iv); }
        }, 30);
    }
    document.querySelectorAll('.decode-text').forEach(el => {
        ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => decodeText(el) });
    });

    // ============ SKILLS FILTER ============
    const filterBtns = document.querySelectorAll('.sfbtn');
    const skillCards = document.querySelectorAll('#skillsGrid .skill-card');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const f = btn.dataset.f;
            skillCards.forEach(card => {
                const show = f === 'all' || card.dataset.cat === f;
                card.classList.toggle('hidden', !show);
            });
        });
    });

    // ============ MAGNETIC BUTTONS ============
    if (isFine) {
        document.querySelectorAll('.magnetic').forEach(btn => {
            btn.addEventListener('mousemove', e => {
                const r = btn.getBoundingClientRect();
                btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .2}px)`;
                btn.style.transition = 'transform .1s ease';
            });
            btn.addEventListener('mouseleave', () => { btn.style.transform = ''; btn.style.transition = 'transform .4s ease'; });
        });
    }

    // ============ GSAP ENTRANCE ANIMATIONS ============
    // Hero
    const ht = gsap.timeline({ defaults: { ease: 'power3.out' } });
    ht.from('.hero-label', { opacity: 0, x: -30, duration: .5, delay: .3 })
      .from('.glitch', { opacity: 0, y: 40, duration: .7 }, '-=.2')
      .from('.hero-terminal', { opacity: 0, y: 20, duration: .5 }, '-=.3')
      .from('.hero-desc', { opacity: 0, y: 20, duration: .5 }, '-=.2')
      .from('.hero-btns', { opacity: 0, y: 20, duration: .5 }, '-=.2')
      .from('.hero-counters', { opacity: 0, y: 20, duration: .5 }, '-=.2')
      .from('.hero-avatar', { opacity: 0, scale: .7, rotation: -10, duration: .8 }, '-=.6')
      .from('.scroll-cta', { opacity: 0, y: 20, duration: .4 }, '-=.2');

    // Section labels
    document.querySelectorAll('.section-label').forEach(el => {
        gsap.from(el, { scrollTrigger: { trigger: el, start: 'top 88%' }, opacity: 0, x: -30, duration: .5 });
    });

    // About
    gsap.from('.about-img', { scrollTrigger: { trigger: '.about-layout', start: 'top 80%' }, opacity: 0, x: -50, rotation: -2, duration: .7 });
    gsap.from('.about-body', { scrollTrigger: { trigger: '.about-layout', start: 'top 80%' }, opacity: 0, x: 50, duration: .7 });
    document.querySelectorAll('.data-row').forEach((r, i) => {
        gsap.from(r, { scrollTrigger: { trigger: r, start: 'top 92%' }, opacity: 0, x: 25, duration: .3, delay: i * .06 });
    });

    // Experience cards
    document.querySelectorAll('.exp-card').forEach((c, i) => {
        gsap.from(c, { scrollTrigger: { trigger: c, start: 'top 88%' }, opacity: 0, x: i % 2 === 0 ? -40 : 40, duration: .5, delay: i * .04 });
    });

    // Skills filter tabs
    gsap.from('.skill-filters', { scrollTrigger: { trigger: '.skill-filters', start: 'top 85%' }, opacity: 0, y: 20, duration: .4 });

    // Skill cards — simple opacity fade, no conflict
    gsap.from('#skillsGrid .skill-card', {
        scrollTrigger: { trigger: '#skillsGrid', start: 'top 85%' },
        opacity: 0, y: 15, duration: .3,
        stagger: { each: .025, from: 'start' },
        clearProps: 'opacity,transform' // <-- KEY: clear after animation so CSS takes over
    });

    // Studying banner
    gsap.from('.studying-banner', { scrollTrigger: { trigger: '.studying-banner', start: 'top 90%' }, opacity: 0, y: 20, duration: .5 });

    // Education
    document.querySelectorAll('.edu-card').forEach((c, i) => {
        gsap.from(c, { scrollTrigger: { trigger: c, start: 'top 85%' }, opacity: 0, y: 30, rotation: i % 2 === 0 ? -2 : 2, duration: .5, delay: i * .15 });
    });

    // Projects
    document.querySelectorAll('.project-card').forEach((c, i) => {
        gsap.from(c, { scrollTrigger: { trigger: c, start: 'top 85%' }, opacity: 0, y: 40, scale: .95, duration: .6, delay: i * .1 });
    });

    // Contact
    gsap.from('.contact-form', { scrollTrigger: { trigger: '.contact-layout', start: 'top 80%' }, opacity: 0, x: -30, duration: .6 });
    gsap.from('.contact-info', { scrollTrigger: { trigger: '.contact-layout', start: 'top 80%' }, opacity: 0, x: 30, duration: .6 });

    // ============ CONTINUOUS GSAP ANIMATIONS ============
    // About image continuous parallax-like rotation
    gsap.to('.about-img img', {
        scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: 1 },
        y: -30, ease: 'none'
    });

    // Experience cards slight parallax
    document.querySelectorAll('.exp-card').forEach(c => {
        gsap.to(c, { scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: 1 }, x: 5, ease: 'none' });
    });

    // Education cards float effect via GSAP
    document.querySelectorAll('.edu-card').forEach((c, i) => {
        gsap.to(c, { y: -8, duration: 2 + i * .5, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * .3 });
    });

    // Project cards subtle float
    document.querySelectorAll('.project-card').forEach((c, i) => {
        gsap.to(c, { y: -6, duration: 2.5 + i * .3, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * .4 });
    });

    // Contact info cards float
    document.querySelectorAll('.ci-card').forEach((c, i) => {
        gsap.to(c, { y: -5, duration: 2 + i * .4, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * .2 });
    });

    // Counter continuous glow pulse (after counting)
    setTimeout(() => {
        document.querySelectorAll('.counter-num').forEach(el => {
            gsap.to(el, { textShadow: '0 0 20px rgba(0,255,65,.6), 0 0 40px rgba(0,255,65,.2)', duration: 1.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
        });
    }, 2000);

    // ============ MODALS ============
    document.querySelectorAll('.open-modal').forEach(b => {
        b.addEventListener('click', () => { const c = b.closest('.project-card'); if (!c) return; const m = document.getElementById(c.dataset.modal); if (m) { m.classList.add('active'); document.body.style.overflow = 'hidden'; } });
    });
    document.querySelectorAll('.modal-x').forEach(b => b.addEventListener('click', () => { b.closest('.modal').classList.remove('active'); document.body.style.overflow = ''; }));
    document.querySelectorAll('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) { m.classList.remove('active'); document.body.style.overflow = ''; } }));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.modal.active').forEach(m => { m.classList.remove('active'); document.body.style.overflow = ''; }); });

    // ============ CONTACT FORM ============
    const form = document.getElementById('contactForm');
    if (form) form.addEventListener('submit', function (e) { e.preventDefault(); showToast(`[+] Mensaje recibido de ${this.querySelector('[name="nombre"]').value}. Responderé pronto.`); form.reset(); });
});

function showToast(msg) {
    const c = document.getElementById('toast-container'); if (!c) return;
    const t = document.createElement('div'); t.className = 'toast';
    t.innerHTML = `<i class="fas fa-check-circle"></i><span>${msg}</span>`;
    c.appendChild(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 4000);
}
