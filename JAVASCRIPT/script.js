// script.js

// Envolvemos todo el código en DOMContentLoaded para asegurarnos de que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Registro de plugins de GSAP
    gsap.registerPlugin(ScrollTrigger, TextPlugin);

    // Animación de escritura en el título principal
    const typedTextSpan = document.querySelector(".typed-text");
    const cursorSpan = document.querySelector(".cursor");

    const textArray = ["¡Hola! Soy Alvaro"];
    const typingDelay = 100;
    const newTextDelay = 2000; // Delay entre textos
    let charIndex = 0;

    function type() {
        if (typedTextSpan && charIndex < textArray[0].length) {
            typedTextSpan.textContent += textArray[0].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        }
    }

    // Iniciamos la animación de escritura
    type();

    // Animación inicial para la sección Hero
    if (document.querySelector(".hero-content")) {
        gsap.from(".hero-content", { duration: 1.5, opacity: 0, y: -50, ease: "power2.out" });
    }
    if (document.querySelector(".hero-image img")) {
        gsap.from(".hero-image img", { duration: 1.5, opacity: 0, x: 100, ease: "power2.out" });
    }

    // Animaciones para las secciones al hacer scroll con GSAP
    gsap.utils.toArray("section").forEach(section => {
        // Evitar animar la sección Hero, ya que ya está animada
        if (!section.classList.contains('hero')) {
            gsap.from(section, {
                scrollTrigger: {
                    trigger: section,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                },
                duration: 1,
                opacity: 0,
                y: 50,
                ease: "power2.out"
            });
        }
    });

    // Animaciones para los proyectos
    if (document.querySelector(".proyectos-galeria")) {
        gsap.from(".proyecto", {
            scrollTrigger: {
                trigger: ".proyectos-galeria",
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            duration: 1,
            opacity: 0,
            y: 50,
            stagger: 0.2,
            ease: "power2.out"
        });
    }

    // Animaciones para las habilidades
    if (document.querySelector(".habilidades-contenido")) {
        gsap.from(".habilidad", {
            scrollTrigger: {
                trigger: ".habilidades-contenido",
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            duration: 1,
            opacity: 0,
            y: 50,
            stagger: 0.2,
            ease: "power2.out"
        });
    }

    // Animaciones para los artículos del blog
    if (document.querySelector(".blog-contenido")) {
        gsap.from(".articulo", {
            scrollTrigger: {
                trigger: ".blog-contenido",
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            duration: 1,
            opacity: 0,
            y: 50,
            stagger: 0.2,
            ease: "power2.out"
        });
    }

    // Animación de rotación en los iconos de habilidades al pasar el cursor
    document.querySelectorAll('.habilidad').forEach(habilidad => {
        habilidad.addEventListener('mouseenter', () => {
            const icon = habilidad.querySelector('i');
            if (icon) {
                gsap.to(icon, {
                    rotationY: 360,
                    duration: 1,
                    ease: "power2.out"
                });
            }
        });
    });

    // Animación para el formulario de contacto
    if (document.querySelector(".contacto form")) {
        gsap.from(".contacto form", {
            scrollTrigger: {
                trigger: ".contacto",
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            duration: 1,
            opacity: 0,
            y: 50,
            ease: "power2.out"
        });
    }

    // Efecto Parallax para la sección Hero
    if (document.querySelector(".hero-image img")) {
        gsap.to(".hero-image img", {
            yPercent: 20,
            ease: "none",
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });
    }

    // Animación del menú hamburguesa y navegación
    const burgerIcon = document.querySelector('.burger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links li');

    if (burgerIcon && navLinks) {
        burgerIcon.addEventListener('click', () => {
            // Toggle navegación
            navLinks.classList.toggle('nav-active');

            // Animación de enlaces
            navLinksItems.forEach((link, index) => {
                if (link.style.animation) {
                    link.style.animation = '';
                } else {
                    link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
                }
            });

            // Animación del icono de hamburguesa
            burgerIcon.classList.toggle('toggle');
        });
    }

    // Animación para los enlaces de navegación al hacer clic (scroll suave)
    document.querySelectorAll('.nav-links a').forEach(item => {
        item.addEventListener('click', e => {
            e.preventDefault();
            const targetSection = document.querySelector(item.getAttribute('href'));
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 60,
                    behavior: 'smooth'
                });
                // Cerrar menú en dispositivos móviles
                if (navLinks && navLinks.classList.contains('nav-active')) {
                    navLinks.classList.remove('nav-active');
                    if (burgerIcon) burgerIcon.classList.remove('toggle');
                    navLinksItems.forEach(link => {
                        link.style.animation = '';
                    });
                }
            }
        });
    });

    // Animaciones adicionales en botones al pasar el cursor
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            gsap.to(btn, {
                scale: 1.05,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                scale: 1,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });

    // Animación de cambio de color en los títulos de proyectos y artículos al pasar el cursor
    document.querySelectorAll('.proyecto-info h3, .articulo h3').forEach(title => {
        title.addEventListener('mouseenter', () => {
            title.style.background = 'linear-gradient(135deg, #ffcc00 0%, #ff6a00 100%)';
            title.style.webkitBackgroundClip = 'text';
            title.style.webkitTextFillColor = 'transparent';
            title.style.backgroundClip = 'text';
        });
        title.addEventListener('mouseleave', () => {
            title.style.background = '';
            title.style.webkitBackgroundClip = '';
            title.style.webkitTextFillColor = '';
            title.style.backgroundClip = '';
        });
    });

    // Funcionalidad de los modales de Proyectos
    const verMasBtns = document.querySelectorAll('.ver-mas');
    const modals = document.querySelectorAll('.modal');
    const closeBtns = document.querySelectorAll('.close');

    verMasBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const proyectoId = btn.getAttribute('data-proyecto');
            const modal = document.getElementById(`modal-proyecto-${proyectoId}`);
            if (modal) {
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden'; // Evitar scroll del fondo
                modal.setAttribute('tabindex', '-1');
                modal.focus();
            }
        });
    });

    // Funcionalidad para cerrar modales
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.getAttribute('data-close');
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto'; // Restaurar scroll
            }
        });
    });

    // Cerrar el modal al hacer clic fuera del contenido
    window.addEventListener('click', (e) => {
        modals.forEach(modal => {
            if (e.target == modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto'; // Restaurar scroll
            }
        });
    });

    // Funcionalidad para expandir artículos al hacer clic en "Leer más"
    const leerMasBtns = document.querySelectorAll('.leer-mas');

    leerMasBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const articulo = btn.closest('.articulo');
            const contenidoCompleto = articulo.querySelector('.articulo-completo');

            // Cerrar otros artículos
            document.querySelectorAll('.articulo.expanded').forEach(expanded => {
                if (expanded !== articulo) {
                    expanded.classList.remove('expanded');
                    const cont = expanded.querySelector('.articulo-completo');
                    if (cont) cont.style.display = 'none';
                    const btnOtr = expanded.querySelector('.leer-mas');
                    if (btnOtr) btnOtr.textContent = 'Leer más';
                }
            });

            if (articulo.classList.contains('expanded')) {
                // Contraer el artículo
                gsap.to(contenidoCompleto, {
                    height: 0,
                    duration: 0.5,
                    ease: "power2.inOut",
                    onStart: () => {
                        btn.textContent = 'Leer más';
                    },
                    onComplete: () => {
                        articulo.classList.remove('expanded');
                        contenidoCompleto.style.display = 'none';
                    }
                });
            } else {
                // Expandir el artículo
                contenidoCompleto.style.display = 'block';
                let fullHeight = contenidoCompleto.scrollHeight + 'px';

                gsap.fromTo(contenidoCompleto,
                    { height: 0 },
                    {
                        height: fullHeight,
                        duration: 0.5,
                        ease: "power2.inOut",
                        onStart: () => {
                            articulo.classList.add('expanded');
                            btn.textContent = 'Leer menos';
                        },
                        onComplete: () => {
                            contenidoCompleto.style.height = 'auto';
                        }
                    }
                );
            }
        });
    });

    // Animación para los iconos de redes sociales en el footer
    document.querySelectorAll('footer .social-media a').forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            gsap.to(icon, {
                y: -5,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        icon.addEventListener('mouseleave', () => {
            gsap.to(icon, {
                y: 0,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });

    // Animación de fondo en la sección Proyectos al hacer scroll
    gsap.to(".proyectos", {
        backgroundPosition: "50% 100%",
        ease: "none",
        scrollTrigger: {
            trigger: ".proyectos",
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });

    // Animaciones adicionales para hacer el sitio más dinámico
    // Animación de parallax en las imágenes de los proyectos
    gsap.utils.toArray('.proyecto img').forEach(img => {
        gsap.to(img, {
            yPercent: -20,
            ease: "none",
            scrollTrigger: {
                trigger: img,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    });

    // Animación para los títulos de las secciones
    gsap.utils.toArray('section h2').forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: "top 90%",
                toggleActions: "play none none reverse"
            },
            duration: 1,
            opacity: 0,
            y: -30,
            ease: "power2.out"
        });
    });

    // Animación para los párrafos de las secciones
    gsap.utils.toArray('section p').forEach(paragraph => {
        gsap.from(paragraph, {
            scrollTrigger: {
                trigger: paragraph,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            duration: 1,
            opacity: 0,
            y: 30,
            ease: "power2.out"
        });
    });

    // Animación para los botones de las secciones
    gsap.utils.toArray('section .btn').forEach(button => {
        gsap.from(button, {
            scrollTrigger: {
                trigger: button,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            duration: 1,
            opacity: 0,
            scale: 0.8,
            ease: "back.out(1.7)"
        });
    });

    // Animación de barras de habilidades al hacer scroll
    document.querySelectorAll('.habilidad .skill-progress').forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        ScrollTrigger.create({
            trigger: bar,
            start: 'top 90%',
            onEnter: () => {
                gsap.to(bar, { width: width, duration: 1.2, ease: 'power2.out' });
            }
        });
    });

});

// Simular el envío del formulario de contacto
const contactoForm = document.getElementById("contactoForm");
if (contactoForm) {
    contactoForm.addEventListener("submit", function(event) {
        event.preventDefault(); // Previene el envío real del formulario

        // Obtener los valores del formulario
        const nombre = document.querySelector('input[name="nombre"]').value;
        const email = document.querySelector('input[name="email"]').value;
        const mensaje = document.querySelector('textarea[name="mensaje"]').value;

        // Mostrar los datos en la consola (simulación)
        console.log(`Simulación de Envío: 
            Nombre: ${nombre}, 
            Email: ${email}, 
            Mensaje: ${mensaje}`);

        // Mostrar un mensaje al usuario
        alert("¡Gracias por tu mensaje! Esta es una simulación y no se envió realmente.");
        contactoForm.reset();
    });
}
