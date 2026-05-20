/* ============================================
   MATRIX HACKER v4 — Mobile Optimized JS
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const isMobile = window.innerWidth <= 900;

    // ============ CURSOR (desktop only) ============
    if (isFine) {
        const dot = document.getElementById('cursorDot');
        const outline = document.getElementById('cursorOutline');
        if (dot && outline) {
            let mx = 0, my = 0, ox = 0, oy = 0;
            document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.left = mx + 'px'; dot.style.top = my + 'px'; });
            (function follow() { ox += (mx - ox) * 0.15; oy += (my - oy) * 0.15; outline.style.left = ox + 'px'; outline.style.top = oy + 'px'; requestAnimationFrame(follow); })();
            document.querySelectorAll('a,button,.project-card,.skill-card,.exp-card,.mq-item,.edu-card,.sfbtn,.ci-card').forEach(el => {
                el.addEventListener('mouseenter', () => outline.classList.add('hover'));
                el.addEventListener('mouseleave', () => outline.classList.remove('hover'));
            });
        }
    }

    // ============ MATRIX RAIN (reduced on mobile) ============
    const canvas = document.getElementById('matrixCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        const chars = 'アイウエオカキクケコ0123456789ABCDEF{}[]<>|#@$';
        const fs = isMobile ? 16 : 14; // bigger = fewer columns on mobile
        let cols, drops;
        function initRain() {
            canvas.width = canvas.parentElement.offsetWidth;
            canvas.height = canvas.parentElement.offsetHeight;
            cols = Math.floor(canvas.width / fs);
            drops = Array.from({ length: cols }, () => Math.random() * -50);
        }
        initRain();
        let resizeTimer;
        window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(initRain, 300); });

        const fadeAlpha = isMobile ? 0.08 : 0.06; // faster fade on mobile = less GPU
        function rain() {
            ctx.fillStyle = `rgba(13,17,23,${fadeAlpha})`;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#00ff41';
            ctx.font = `bold ${fs}px monospace`;
            for (let i = 0; i < drops.length; i++) {
                if (drops[i] < 0) { drops[i]++; continue; }
                const y = drops[i] * fs;
                ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * fs, y);
                if (y > canvas.height && Math.random() > 0.975) drops[i] = Math.random() * -15;
                drops[i]++;
            }
            requestAnimationFrame(rain);
        }
        rain();
    }

    // ============ TYPING ============
    const phrases = ['Técnico en Desarrollo de Sistemas', 'Diseñador Gráfico', 'Cybersecurity Student', 'CCNA · eJPT · OSCP', 'Soporte TI & Infraestructura', 'Pentester in training_'];
    const typedEl = document.getElementById('typedText');
    if (typedEl) {
        let pI = 0, cI = 0, del = false;
        (function typeLoop() {
            del ? cI-- : cI++;
            typedEl.textContent = phrases[pI].substring(0, cI);
            let spd = del ? 30 : 65;
            if (!del && cI === phrases[pI].length) { spd = 2200; del = true; }
            else if (del && cI === 0) { del = false; pI = (pI + 1) % phrases.length; spd = 500; }
            setTimeout(typeLoop, spd);
        })();
    }

    // ============ HEADER + PROGRESS ============
    const topbar = document.getElementById('topbar');
    const prog = document.getElementById('scrollProgress');
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                topbar.classList.toggle('scrolled', scrollY > 50);
                const total = document.documentElement.scrollHeight - innerHeight;
                if (total > 0) prog.style.width = ((scrollY / total) * 100) + '%';
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    // ============ SIDE NAV (desktop only) ============
    if (!isMobile) {
        const secs = document.querySelectorAll('section[id]');
        const dots = document.querySelectorAll('.side-dot');
        window.addEventListener('scroll', () => {
            const sp = scrollY + 300;
            secs.forEach(s => {
                if (sp >= s.offsetTop && sp < s.offsetTop + s.offsetHeight)
                    dots.forEach(d => d.classList.toggle('active', d.getAttribute('href') === '#' + s.id));
            });
        }, { passive: true });
    }

    // ============ FULLSCREEN MENU ============
    const menuBtn = document.getElementById('menuBtn');
    const fsMenu = document.getElementById('fsMenu');
    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        fsMenu.classList.toggle('active');
        document.body.style.overflow = fsMenu.classList.contains('active') ? 'hidden' : '';
    });
    fsMenu.querySelectorAll('.fs-link').forEach(l => l.addEventListener('click', () => {
        menuBtn.classList.remove('active');
        fsMenu.classList.remove('active');
        document.body.style.overflow = '';
    }));

    // ============ SMOOTH SCROLL ============
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function (e) {
            e.preventDefault();
            const t = document.querySelector(this.getAttribute('href'));
            if (t) window.scrollTo({ top: t.getBoundingClientRect().top + pageYOffset - 70, behavior: 'smooth' });
        });
    });

    // ============ COUNTERS ============
    let cntDone = false;
    ScrollTrigger.create({ trigger: '.hero-counters', start: 'top 90%', once: true, onEnter: () => {
        if (cntDone) return; cntDone = true;
        document.querySelectorAll('.counter-num').forEach(el => {
            const tg = +el.dataset.target; let c = 0;
            const timer = setInterval(() => { c += Math.max(1, tg / 40); if (c >= tg) { c = tg; clearInterval(timer); } el.textContent = Math.floor(c); }, 35);
        });
    }});

    // ============ 3D TILT (desktop only) ============
    if (isFine && !isMobile) {
        document.querySelectorAll('.tilt-card').forEach(c => {
            c.addEventListener('mousemove', e => {
                const r = c.getBoundingClientRect();
                const rx = ((e.clientY - r.top - r.height / 2) / (r.height / 2)) * 5;
                const ry = ((r.width / 2 - (e.clientX - r.left)) / (r.width / 2)) * 5;
                c.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.01,1.01,1.01)`;
                c.style.transition = 'transform .05s linear';
            });
            c.addEventListener('mouseleave', () => { c.style.transform = ''; c.style.transition = 'transform .4s ease'; });
        });
    }

    // ============ TEXT DECODE (desktop only) ============
    if (isFine) {
        const decChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*!?<>';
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
    }

    // ============ SKILLS FILTER ============
    document.querySelectorAll('.sfbtn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.sfbtn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const f = btn.dataset.f;
            document.querySelectorAll('#skillsGrid .skill-card').forEach(card => {
                card.classList.toggle('hidden', f !== 'all' && card.dataset.cat !== f);
            });
        });
    });

    // ============ MAGNETIC (desktop only) ============
    if (isFine && !isMobile) {
        document.querySelectorAll('.magnetic').forEach(btn => {
            btn.addEventListener('mousemove', e => {
                const r = btn.getBoundingClientRect();
                btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .15}px,${(e.clientY - r.top - r.height / 2) * .15}px)`;
                btn.style.transition = 'transform .1s ease';
            });
            btn.addEventListener('mouseleave', () => { btn.style.transform = ''; btn.style.transition = 'transform .4s ease'; });
        });
    }

    // ============ GSAP ENTRANCE ANIMATIONS ============
    const animDefaults = { toggleActions: 'play none none none' };

    // Hero (always animated)
    const ht = gsap.timeline({ defaults: { ease: 'power3.out' } });
    ht.from('.hero-label', { opacity: 0, x: -20, duration: .4, delay: .2 })
      .from('.glitch', { opacity: 0, y: 30, duration: .5 }, '-=.15')
      .from('.hero-terminal', { opacity: 0, y: 15, duration: .4 }, '-=.2')
      .from('.hero-desc', { opacity: 0, y: 15, duration: .4 }, '-=.15')
      .from('.hero-btns', { opacity: 0, y: 15, duration: .4 }, '-=.15')
      .from('.hero-counters', { opacity: 0, y: 15, duration: .4 }, '-=.15')
      .from('.hero-avatar', { opacity: 0, scale: .8, duration: .6 }, '-=.4')
      .from('.scroll-cta', { opacity: 0, y: 15, duration: .3 }, '-=.15');

    // Section labels
    document.querySelectorAll('.section-label').forEach(el => {
        gsap.from(el, { scrollTrigger: { trigger: el, start: 'top 90%', ...animDefaults }, opacity: 0, x: -20, duration: .4 });
    });

    // About
    gsap.from('.about-img', { scrollTrigger: { trigger: '.about-layout', start: 'top 85%', ...animDefaults }, opacity: 0, x: isMobile ? 0 : -40, y: isMobile ? 20 : 0, duration: .5 });
    gsap.from('.about-body', { scrollTrigger: { trigger: '.about-layout', start: 'top 85%', ...animDefaults }, opacity: 0, x: isMobile ? 0 : 40, y: isMobile ? 20 : 0, duration: .5 });
    document.querySelectorAll('.data-row').forEach((r, i) => {
        gsap.from(r, { scrollTrigger: { trigger: r, start: 'top 95%', ...animDefaults }, opacity: 0, x: 15, duration: .25, delay: i * .04 });
    });

    // Experience
    document.querySelectorAll('.exp-card').forEach((c, i) => {
        gsap.from(c, { scrollTrigger: { trigger: c, start: 'top 92%', ...animDefaults }, opacity: 0, y: 20, duration: .4, delay: i * .03 });
    });

    // Skills
    gsap.from('.skill-filters', { scrollTrigger: { trigger: '.skill-filters', start: 'top 90%', ...animDefaults }, opacity: 0, y: 15, duration: .3 });
    gsap.from('#skillsGrid .skill-card', {
        scrollTrigger: { trigger: '#skillsGrid', start: 'top 88%', ...animDefaults },
        opacity: 0, y: 12, duration: .25,
        stagger: { each: .02, from: 'start' },
        clearProps: 'all'
    });
    gsap.from('.studying-banner', { scrollTrigger: { trigger: '.studying-banner', start: 'top 92%', ...animDefaults }, opacity: 0, y: 15, duration: .4 });

    // Education
    document.querySelectorAll('.edu-card').forEach((c, i) => {
        gsap.from(c, { scrollTrigger: { trigger: c, start: 'top 90%', ...animDefaults }, opacity: 0, y: 20, duration: .4, delay: i * .1 });
    });

    // Projects
    document.querySelectorAll('.project-card').forEach((c, i) => {
        gsap.from(c, { scrollTrigger: { trigger: c, start: 'top 90%', ...animDefaults }, opacity: 0, y: 25, duration: .4, delay: i * .08 });
    });

    // Contact
    gsap.from('.contact-form', { scrollTrigger: { trigger: '.contact-layout', start: 'top 85%', ...animDefaults }, opacity: 0, y: isMobile ? 20 : 0, x: isMobile ? 0 : -25, duration: .5 });
    gsap.from('.contact-info', { scrollTrigger: { trigger: '.contact-layout', start: 'top 85%', ...animDefaults }, opacity: 0, y: isMobile ? 20 : 0, x: isMobile ? 0 : 25, duration: .5 });

    // ============ CONTINUOUS GSAP (DESKTOP ONLY) ============
    if (isFine && !isMobile) {
        // About parallax
        gsap.to('.about-img img', {
            scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: 1 },
            y: -20, ease: 'none'
        });

        // Education float
        document.querySelectorAll('.edu-card').forEach((c, i) => {
            gsap.to(c, { y: -6, duration: 2 + i * .4, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * .3 });
        });

        // Project float
        document.querySelectorAll('.project-card').forEach((c, i) => {
            gsap.to(c, { y: -5, duration: 2.5 + i * .3, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * .3 });
        });

        // Contact float
        document.querySelectorAll('.ci-card').forEach((c, i) => {
            gsap.to(c, { y: -4, duration: 2 + i * .3, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * .2 });
        });

        // Counter glow
        setTimeout(() => {
            document.querySelectorAll('.counter-num').forEach(el => {
                gsap.to(el, { textShadow: '0 0 20px rgba(0,255,65,.5)', duration: 1.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
            });
        }, 2500);
    }

    // ============ MODALS ============
    document.querySelectorAll('.open-modal').forEach(b => {
        b.addEventListener('click', () => {
            const c = b.closest('.project-card');
            if (!c) return;
            const m = document.getElementById(c.dataset.modal);
            if (m) { m.classList.add('active'); document.body.style.overflow = 'hidden'; }
        });
    });
    document.querySelectorAll('.modal-x').forEach(b => b.addEventListener('click', () => { b.closest('.modal').classList.remove('active'); document.body.style.overflow = ''; }));
    document.querySelectorAll('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) { m.classList.remove('active'); document.body.style.overflow = ''; } }));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.modal.active').forEach(m => { m.classList.remove('active'); document.body.style.overflow = ''; }); });

    // ============ CV DOWNLOAD FEEDBACK ============
    const dlBtn = document.getElementById('downloadCV');
    if (dlBtn) {
        dlBtn.addEventListener('click', function () {
            const icon = this.querySelector('i');
            const span = this.querySelector('span');
            const originalHTML = span.innerHTML;
            
            // Visual feedback
            icon.className = 'fas fa-spinner fa-spin';
            span.innerHTML = 'Descargando...';
            this.style.borderColor = 'var(--matrix)';
            this.style.color = 'var(--matrix)';
            
            showToast('[↓] Descargando CV (~50MB). Por favor espera, el archivo es pesado.');
            
            // Restore button after 4 seconds
            setTimeout(() => {
                icon.className = 'fas fa-check';
                span.innerHTML = '¡Descarga iniciada!';
                this.style.borderColor = '';
                this.style.color = '';
                setTimeout(() => {
                    icon.className = 'fas fa-download';
                    span.innerHTML = originalHTML;
                }, 3000);
            }, 4000);
        });
    }

    // ============ CONTACT FORM ============
    const form = document.getElementById('contactForm');
    if (form) form.addEventListener('submit', function (e) {
        e.preventDefault();
        showToast(`[+] Mensaje recibido de ${this.querySelector('[name="nombre"]').value}.`);
        form.reset();
    });
});

function showToast(msg) {
    const c = document.getElementById('toast-container'); if (!c) return;
    const t = document.createElement('div'); t.className = 'toast';
    t.innerHTML = `<i class="fas fa-check-circle"></i><span>${msg}</span>`;
    c.appendChild(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 4000);
}
