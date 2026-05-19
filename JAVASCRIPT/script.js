/* ============================================
   MIDNIGHT TECH — Portfolio JavaScript
   Nelson Alvaro — Cusco, Perú
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
    gsap.registerPlugin(ScrollTrigger);

    // ========== TYPING EFFECT ==========
    const phrases = [
        'Técnico en Desarrollo de Sistemas',
        'Diseñador Gráfico',
        'Soporte TI & Infraestructura',
        'Administrador de Sistemas'
    ];
    const typedText = document.getElementById('typedText');
    let phraseIdx = 0, charIdx = 0, isDeleting = false;

    function typeEffect() {
        if (!typedText) return;
        const current = phrases[phraseIdx];

        if (isDeleting) {
            typedText.textContent = current.substring(0, charIdx - 1);
            charIdx--;
        } else {
            typedText.textContent = current.substring(0, charIdx + 1);
            charIdx++;
        }

        let delay = isDeleting ? 40 : 80;

        if (!isDeleting && charIdx === current.length) {
            delay = 2000;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            delay = 400;
        }

        setTimeout(typeEffect, delay);
    }
    typeEffect();

    // ========== HEADER SCROLL + PROGRESS ==========
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scrollProgress');

    window.addEventListener('scroll', () => {
        // Navbar scroll effect
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        // Scroll progress bar
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        scrollProgress.style.width = progress + '%';
    });

    // ========== ACTIVE NAV LINK ==========
    const sections = document.querySelectorAll('section[id]');
    const navLinksAll = document.querySelectorAll('.nav-links a');

    function highlightNav() {
        const scrollPos = window.scrollY + 200;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                navLinksAll.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    window.addEventListener('scroll', highlightNav);
    highlightNav();

    // ========== MOBILE MENU ==========
    const burger = document.getElementById('navBurger');
    const navLinks = document.getElementById('navLinks');

    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ========== SMOOTH SCROLL ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ========== GSAP SCROLL ANIMATIONS ==========
    // Hero entrance
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTl
        .from('.hero-badge', { opacity: 0, y: 20, duration: 0.6, delay: 0.2 })
        .from('.hero-greeting', { opacity: 0, y: 20, duration: 0.5 }, '-=0.3')
        .from('.hero-name', { opacity: 0, y: 30, duration: 0.6 }, '-=0.3')
        .from('.hero-typed', { opacity: 0, y: 20, duration: 0.5 }, '-=0.3')
        .from('.hero-desc', { opacity: 0, y: 20, duration: 0.5 }, '-=0.3')
        .from('.hero-cta', { opacity: 0, y: 20, duration: 0.5 }, '-=0.3')
        .from('.hero-stats', { opacity: 0, y: 20, duration: 0.5 }, '-=0.3')
        .from('.hero-image-wrapper', { opacity: 0, scale: 0.8, duration: 0.8 }, '-=0.8')
        .from('.hero-sidebar a', { opacity: 0, x: -20, duration: 0.3, stagger: 0.1 }, '-=0.5')
        .from('.hero-scroll', { opacity: 0, y: 20, duration: 0.5 }, '-=0.3');

    // Section headers
    document.querySelectorAll('.section-header').forEach(header => {
        gsap.from(header.children, {
            scrollTrigger: { trigger: header, start: 'top 85%', toggleActions: 'play none none none' },
            opacity: 0, y: 30, duration: 0.6, stagger: 0.15
        });
    });

    // About section
    gsap.from('.about-image', {
        scrollTrigger: { trigger: '.about-grid', start: 'top 80%', toggleActions: 'play none none none' },
        opacity: 0, x: -40, duration: 0.8
    });
    gsap.from('.about-content', {
        scrollTrigger: { trigger: '.about-grid', start: 'top 80%', toggleActions: 'play none none none' },
        opacity: 0, x: 40, duration: 0.8
    });

    // Timeline items
    document.querySelectorAll('.timeline-item').forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: { trigger: item, start: 'top 85%', toggleActions: 'play none none none' },
            opacity: 0, x: -30, duration: 0.6, delay: i * 0.05
        });
    });

    // Skill items
    document.querySelectorAll('.skill-item').forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: { trigger: item, start: 'top 90%', toggleActions: 'play none none none' },
            opacity: 0, y: 20, duration: 0.4, delay: (i % 3) * 0.1
        });
    });

    // Education cards
    document.querySelectorAll('.edu-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' },
            opacity: 0, y: 30, duration: 0.6, delay: i * 0.15
        });
    });

    // Certification cards
    document.querySelectorAll('.cert-card:not(.cert-hidden)').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: { trigger: card, start: 'top 90%', toggleActions: 'play none none none' },
            opacity: 0, scale: 0.95, duration: 0.4, delay: (i % 3) * 0.08
        });
    });

    // Project cards
    document.querySelectorAll('.project-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' },
            opacity: 0, y: 40, duration: 0.6, delay: i * 0.1
        });
    });

    // Contact section
    gsap.from('.contact-form', {
        scrollTrigger: { trigger: '.contact-grid', start: 'top 80%', toggleActions: 'play none none none' },
        opacity: 0, x: -30, duration: 0.7
    });
    gsap.from('.contact-info', {
        scrollTrigger: { trigger: '.contact-grid', start: 'top 80%', toggleActions: 'play none none none' },
        opacity: 0, x: 30, duration: 0.7
    });

    // ========== SKILLS TABS ==========
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            const panel = document.getElementById('tab-' + tabId);
            if (panel) {
                panel.classList.add('active');
                animateSkillBars(panel);
            }
        });
    });

    // ========== SKILL BARS ANIMATION ==========
    function animateSkillBars(container) {
        const fills = container.querySelectorAll('.skill-fill');
        fills.forEach(fill => {
            const width = fill.dataset.width;
            fill.style.width = '0%';
            setTimeout(() => {
                fill.style.width = width + '%';
            }, 100);
        });
    }

    // Animate initial active tab on scroll
    ScrollTrigger.create({
        trigger: '.skills',
        start: 'top 70%',
        onEnter: () => {
            const activePanel = document.querySelector('.tab-panel.active');
            if (activePanel) animateSkillBars(activePanel);
        },
        once: true
    });

    // ========== CERTIFICATIONS TOGGLE ==========
    const toggleBtn = document.getElementById('toggleCerts');
    const hiddenCerts = document.querySelectorAll('.cert-hidden');
    let certsExpanded = false;

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            certsExpanded = !certsExpanded;
            hiddenCerts.forEach(cert => cert.classList.toggle('show'));
            if (certsExpanded) {
                toggleBtn.innerHTML = '<i class="fas fa-chevron-up"></i> Mostrar menos';
            } else {
                toggleBtn.innerHTML = '<i class="fas fa-chevron-down"></i> Ver todos los certificados';
            }
        });
    }

    // ========== PROJECT MODALS ==========
    const openModalBtns = document.querySelectorAll('.open-modal');
    openModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.project-card');
            const modalId = card.dataset.modal;
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close modals
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.closest('.modal').classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.active').forEach(modal => {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
    });

    // ========== CONTACT FORM ==========
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const nombre = this.querySelector('[name="nombre"]').value;
            const email = this.querySelector('[name="email"]').value;
            const asunto = this.querySelector('[name="asunto"]').value;
            const mensaje = this.querySelector('[name="mensaje"]').value;

            console.log('Formulario enviado:', { nombre, email, asunto, mensaje });
            showToast(`¡Gracias ${nombre}! Tu mensaje ha sido recibido.`);
            contactForm.reset();
        });
    }
});

// ========== TOAST NOTIFICATION ==========
function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas fa-check-circle"></i><span>${message}</span>`;
    container.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('show'));

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 4000);
}
