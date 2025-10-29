// ====== VARIABLES GLOBALES ======
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');
const header = document.querySelector('.header');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const themeToggle = document.querySelector('.theme-toggle');
const workFilter = document.querySelectorAll('.filter-btn');
const workItems = document.querySelectorAll('.work-item');
const serviceCards = document.querySelectorAll('.service-card');
const teamMembers = document.querySelectorAll('.team-member');
const contactForm = document.querySelector('.contact-form form');
const statNumbers = document.querySelectorAll('.stat-number');
const progressFills = document.querySelectorAll('.progress-fill');
const circleProgress = document.querySelector('.circle-progress');

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;
let followerX = 0;
let followerY = 0;

// ====== PRELOADER ======
function initPreloader() {
    const preloader = document.querySelector('.preloader');
    const loadingProgress = document.querySelector('.loading-progress');
    
    // Simular carga
    let progress = 0;
    const loadingInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(loadingInterval);
            
            setTimeout(() => {
                preloader.style.opacity = '0';
                setTimeout(() => {
                    preloader.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }, 500);
            }, 500);
        }
        loadingProgress.style.width = `${progress}%`;
    }, 100);
    
    // Ocultar overflow durante la carga
    document.body.style.overflow = 'hidden';
}

// ====== CURSOR PERSONALIZADO ======
function initCustomCursor() {
    if (window.innerWidth <= 768) return; // Deshabilitar en móviles
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Animación suave del cursor
    function animateCursor() {
        // Cursor principal (más rápido)
        cursorX += (mouseX - cursorX) * 0.3;
        cursorY += (mouseY - cursorY) * 0.3;
        
        // Cursor seguidor (más lento)
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        
        cursor.style.transform = `translate(${cursorX - 10}px, ${cursorY - 10}px)`;
        cursorFollower.style.transform = `translate(${followerX - 20}px, ${followerY - 20}px)`;
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    // Efectos de hover
    const hoverElements = document.querySelectorAll('a, button, .service-card, .work-item, .team-member');
    
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.transform += ' scale(1.5)';
            cursorFollower.style.transform += ' scale(1.2)';
            cursor.style.mixBlendMode = 'normal';
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.style.transform = cursor.style.transform.replace(' scale(1.5)', '');
            cursorFollower.style.transform = cursorFollower.style.transform.replace(' scale(1.2)', '');
            cursor.style.mixBlendMode = 'difference';
        });
    });
}

// ====== TEMA OSCURO ======
function initThemeToggle() {
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    updateThemeIcon(currentTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Efecto de transición suave
        document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 300);
    });
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// ====== NAVEGACIÓN MÓVIL ======
function initMobileMenu() {
    if (!menuToggle || !nav) {
        console.warn('Menu elements not found');
        return;
    }
    
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        menuToggle.classList.toggle('active');
        
        // Prevenir scroll cuando el menú está abierto
        if (nav.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    });
    
    // Cerrar menú al hacer clic en un enlace
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            menuToggle.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
    
    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
            nav.classList.remove('active');
            menuToggle.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// ====== SCROLL SUAVE ======
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ====== EFECTOS DE SCROLL ======
function initScrollEffects() {
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', throttle(() => {
        const scrollY = window.scrollY;
        
        // Header scroll effects
        if (scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            
            if (document.documentElement.getAttribute('data-theme') === 'dark') {
                header.style.background = 'rgba(15, 23, 42, 0.98)';
            }
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'none';
            
            if (document.documentElement.getAttribute('data-theme') === 'dark') {
                header.style.background = 'rgba(15, 23, 42, 0.95)';
            }
        }
        
        // Header hide/show on scroll
        if (scrollY > lastScrollY && scrollY > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollY = scrollY;
        
        // Parallax effect para orbs
        const orbs = document.querySelectorAll('.gradient-orb');
        orbs.forEach((orb, index) => {
            const speed = 0.5 + (index * 0.2);
            const yPos = -(scrollY * speed);
            orb.style.transform = `translateY(${yPos}px)`;
        });
        
        // Floating cards parallax
        const floatingCards = document.querySelectorAll('.floating-card');
        floatingCards.forEach((card, index) => {
            const speed = 0.3 + (index * 0.1);
            const yPos = -(scrollY * speed);
            card.style.transform += ` translateY(${yPos}px)`;
        });
    }, 16));
}

// ====== ANIMACIONES DE SCROLL ======
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                
                // Animaciones escalonadas para elementos hijos
                const staggerChildren = entry.target.querySelectorAll('.stagger-child');
                staggerChildren.forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('animate');
                    }, index * 150);
                });
                
                // Animaciones especiales para ciertos elementos
                if (entry.target.classList.contains('about-visual')) {
                    animateProgressBars();
                    animateCircleProgress();
                }
            }
        });
    }, observerOptions);
    
    // Observar elementos con animaciones
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// ====== CONTADOR DE ESTADÍSTICAS ======
function initStatsCounter() {
    const observerOptions = {
        threshold: 0.5
    };
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 20);
}

// ====== BARRAS DE PROGRESO ======
function animateProgressBars() {
    progressFills.forEach((fill, index) => {
        setTimeout(() => {
            const progress = fill.getAttribute('data-progress');
            fill.style.width = `${progress}%`;
        }, index * 200);
    });
}

// ====== PROGRESO CIRCULAR ======
function animateCircleProgress() {
    if (!circleProgress) return;
    
    const percentage = circleProgress.getAttribute('data-percentage');
    const degrees = (percentage / 100) * 360;
    
    let currentDegree = 0;
    const timer = setInterval(() => {
        currentDegree += 2;
        if (currentDegree >= degrees) {
            currentDegree = degrees;
            clearInterval(timer);
        }
        
        circleProgress.style.background = `conic-gradient(
            var(--primary-color) ${currentDegree}deg,
            var(--bg-secondary) ${currentDegree}deg
        )`;
    }, 10);
}

// ====== FILTRO DE TRABAJO ======
function initWorkFilter() {
    workFilter.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            
            // Actualizar botones activos
            workFilter.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filtrar elementos con animación
            workItems.forEach((item, index) => {
                const categories = item.getAttribute('data-category').split(' ');
                
                if (filter === 'all' || categories.includes(filter)) {
                    setTimeout(() => {
                        item.style.display = 'block';
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(30px) scale(0.8)';
                        
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0) scale(1)';
                        }, 50);
                    }, index * 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(30px) scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ====== EFECTOS DE TARJETAS DE SERVICIO ======
function initServiceCardEffects() {
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Efecto de inclinación 3D
            card.style.transform = 'translateY(-10px) rotateX(5deg) rotateY(5deg)';
            
            // Efecto de brillo
            const hoverEffect = card.querySelector('.service-hover-effect');
            if (hoverEffect) {
                hoverEffect.style.opacity = '0.1';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
            
            const hoverEffect = card.querySelector('.service-hover-effect');
            if (hoverEffect) {
                hoverEffect.style.opacity = '0';
            }
        });
        
        // Efecto de movimiento del mouse
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
    });
}

// ====== EFECTOS DE MIEMBROS DEL EQUIPO ======
function initTeamMemberEffects() {
    teamMembers.forEach(member => {
        member.addEventListener('mouseenter', () => {
            // Efecto de zoom en la imagen
            const image = member.querySelector('.member-image img');
            if (image) {
                image.style.transform = 'scale(1.1) rotate(5deg)';
            }
            
            // Efecto de elevación
            member.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        member.addEventListener('mouseleave', () => {
            const image = member.querySelector('.member-image img');
            if (image) {
                image.style.transform = 'scale(1) rotate(0deg)';
            }
            
            member.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ====== VALIDACIÓN DE FORMULARIO ======
function initContactForm() {
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        
        // Validación básica
        if (!name || !email || !message) {
            showNotification('Por favor, completa todos los campos obligatorios', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Por favor, ingresa un email válido', 'error');
            return;
        }
        
        // Simular envío
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            showNotification('¡Mensaje enviado correctamente! Te contactaremos pronto.', 'success');
            contactForm.reset();
            
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
    
    // Validación en tiempo real
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateField(input);
        });
        
        input.addEventListener('input', () => {
            clearFieldError(input);
        });
    });
}

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    
    clearFieldError(field);
    
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, 'Este campo es obligatorio');
        return false;
    }
    
    if (fieldName === 'email' && value && !isValidEmail(value)) {
        showFieldError(field, 'Ingresa un email válido');
        return false;
    }
    
    return true;
}

function showFieldError(field, message) {
    field.style.borderColor = '#e74c3c';
    
    let errorElement = field.parentNode.querySelector('.field-error');
    if (!errorElement) {
        errorElement = document.createElement('span');
        errorElement.className = 'field-error';
        errorElement.style.cssText = `
            color: #e74c3c;
            font-size: 0.8rem;
            margin-top: 0.25rem;
            display: block;
        `;
        field.parentNode.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
}

function clearFieldError(field) {
    field.style.borderColor = '';
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 350px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        backdrop-filter: blur(20px);
        display: flex;
        align-items: center;
        gap: 0.75rem;
        background: ${type === 'success' ? 
            'linear-gradient(135deg, #27ae60, #2ecc71)' : 
            'linear-gradient(135deg, #e74c3c, #c0392b)'};
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// ====== EFECTOS DE RIPPLE PARA BOTONES ======
function initRippleEffect() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-outline');
    
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.4);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            button.style.position = 'relative';
            button.style.overflow = 'hidden';
            button.appendChild(ripple);
            
            setTimeout(() => {
                if (button.contains(ripple)) {
                    button.removeChild(ripple);
                }
            }, 600);
        });
    });
}

// ====== EFECTOS DE PARTÍCULAS ======
function initParticleEffects() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    particlesContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
        overflow: hidden;
    `;
    
    hero.appendChild(particlesContainer);
    
    // Crear partículas flotantes
    for (let i = 0; i < 50; i++) {
        createParticle(particlesContainer);
    }
    
    // Recrear partículas periódicamente
    setInterval(() => {
        if (particlesContainer.children.length < 30) {
            createParticle(particlesContainer);
        }
    }, 2000);
}

function createParticle(container) {
    const particle = document.createElement('div');
    const size = Math.random() * 6 + 2;
    const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        opacity: ${Math.random() * 0.5 + 0.2};
        animation: float ${Math.random() * 4 + 3}s ease-in-out infinite;
        animation-delay: ${Math.random() * 2}s;
    `;
    
    container.appendChild(particle);
    
    // Remover partícula después de un tiempo
    setTimeout(() => {
        if (container.contains(particle)) {
            container.removeChild(particle);
        }
    }, 15000);
}

// ====== LAZY LOADING DE IMÁGENES ======
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
                
                // Efecto de fade in
                img.style.opacity = '0';
                img.onload = () => {
                    img.style.transition = 'opacity 0.3s ease';
                    img.style.opacity = '1';
                };
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
}

// ====== EFECTOS DE TEXTO KINÉTICO ======
function initKineticText() {
    const titleLines = document.querySelectorAll('.title-line');
    
    titleLines.forEach((line, index) => {
        const text = line.textContent;
        line.innerHTML = '';
        
        // Crear spans para cada letra
        text.split('').forEach((char, charIndex) => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.cssText = `
                display: inline-block;
                opacity: 0;
                transform: translateY(50px) rotateX(90deg);
                transition: all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
                transition-delay: ${(index * 100) + (charIndex * 50)}ms;
            `;
            line.appendChild(span);
        });
    });
    
    // Activar animación cuando sea visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const spans = entry.target.querySelectorAll('span');
                spans.forEach(span => {
                    span.style.opacity = '1';
                    span.style.transform = 'translateY(0) rotateX(0)';
                });
            }
        });
    });
    
    titleLines.forEach(line => {
        observer.observe(line);
    });
}

// ====== UTILIDADES ======
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ====== INICIALIZACIÓN ======
document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initCustomCursor();
    initThemeToggle();
    initMobileMenu();
    initSmoothScroll();
    initScrollEffects();
    initScrollAnimations();
    initStatsCounter();
    initWorkFilter();
    initServiceCardEffects();
    initTeamMemberEffects();
    initContactForm();
    initRippleEffect();
    initParticleEffects();
    initLazyLoading();
    initKineticText();
});

// ====== OPTIMIZACIÓN DE RENDIMIENTO ======
// Aplicar throttle a eventos de scroll
window.addEventListener('scroll', throttle(() => {
    // El código de scroll ya está optimizado en initScrollEffects
}, 16)); // ~60fps

// Optimizar resize events
window.addEventListener('resize', debounce(() => {
    // Reajustar elementos si es necesario
    if (window.innerWidth > 768) {
        nav.classList.remove('active');
        menuToggle.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // Reinicializar cursor en cambios de tamaño
    if (window.innerWidth <= 768) {
        cursor.style.display = 'none';
        cursorFollower.style.display = 'none';
    } else {
        cursor.style.display = 'block';
        cursorFollower.style.display = 'block';
    }
}, 250));

// ====== MANEJO DE ERRORES ======
window.addEventListener('error', (e) => {
    console.error('Error en CreativeFlow Agency:', e.error);
});

// ====== ANALYTICS Y TRACKING ======
function trackEvent(category, action, label) {
    // Placeholder para analytics
    console.log(`Event tracked: ${category} - ${action} - ${label}`);
}

// Trackear interacciones importantes
document.addEventListener('click', (e) => {
    if (e.target.matches('.btn-primary, .btn-outline')) {
        trackEvent('Button', 'Click', e.target.textContent.trim());
    }
    
    if (e.target.matches('.filter-btn')) {
        trackEvent('Portfolio', 'Filter', e.target.textContent.trim());
    }
    
    if (e.target.matches('.work-link')) {
        trackEvent('Portfolio', 'View', 'Project');
    }
    
    if (e.target.matches('.social-link')) {
        trackEvent('Social', 'Click', 'Link');
    }
});

// ====== EFECTOS ADICIONALES ======
// Efecto de typing para elementos específicos
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Efecto de glitch para elementos especiales
function glitchEffect(element) {
    const originalText = element.textContent;
    const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    let iterations = 0;
    const maxIterations = 10;
    
    const interval = setInterval(() => {
        element.textContent = originalText
            .split('')
            .map((char, index) => {
                if (index < iterations) {
                    return originalText[index];
                }
                return glitchChars[Math.floor(Math.random() * glitchChars.length)];
            })
            .join('');
        
        if (iterations >= originalText.length) {
            clearInterval(interval);
            element.textContent = originalText;
        }
        
        iterations += 1/3;
    }, 30);
}

// ====== EASTER EGGS ======
// Konami Code
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.keyCode);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Easter egg activado
        document.body.style.filter = 'hue-rotate(180deg)';
        showNotification('🎉 ¡Easter egg activado! Modo arcoíris habilitado', 'success');
        
        setTimeout(() => {
            document.body.style.filter = '';
        }, 5000);
        
        konamiCode = [];
    }
});

// ====== PERFORMANCE MONITORING ======
if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            const loadTime = perfData.loadEventEnd - perfData.loadEventStart;
            
            if (loadTime > 3000) {
                console.warn('Tiempo de carga lento detectado:', loadTime + 'ms');
            }
        }, 0);
    });
}

// ====== ACCESIBILIDAD ======
// Detectar preferencias de movimiento reducido
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Deshabilitar animaciones complejas
    document.documentElement.style.setProperty('--transition-fast', '0.01s');
    document.documentElement.style.setProperty('--transition-normal', '0.01s');
    document.documentElement.style.setProperty('--transition-slow', '0.01s');
}

// Navegación por teclado mejorada
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// Agregar estilos para navegación por teclado
const keyboardStyles = document.createElement('style');
keyboardStyles.textContent = `
    .keyboard-navigation *:focus {
        outline: 2px solid var(--primary-color) !important;
        outline-offset: 2px !important;
    }
`;
document.head.appendChild(keyboardStyles);