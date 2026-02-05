// Cursor personalizado con Tailwind
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    setTimeout(() => {
        cursorFollower.style.left = e.clientX + 6 + 'px';
        cursorFollower.style.top = e.clientY + 6 + 'px';
    }, 50);
});

// Efecto de hover en elementos interactivos usando Tailwind classes
document.querySelectorAll('a, button, input, textarea').forEach(element => {
    element.addEventListener('mouseenter', () => {
        cursor.classList.add('scale-150');
        cursor.classList.remove('border-primary');
        cursor.classList.add('border-accent');
    });
    
    element.addEventListener('mouseleave', () => {
        cursor.classList.remove('scale-150');
        cursor.classList.add('border-primary');
        cursor.classList.remove('border-accent');
    });
});

// Scroll indicator con Tailwind
const scrollIndicator = document.getElementById('scrollIndicator');

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    scrollIndicator.style.width = scrolled + '%';
});

// Animación de las skill bars cuando son visibles
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
};

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.skill-progress');
            progressBars.forEach(bar => {
                const progress = bar.getAttribute('data-progress');
                bar.style.width = progress + '%';
            });
            skillObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const skillsSection = document.getElementById('skills');
if (skillsSection) {
    skillObserver.observe(skillsSection);
}

// Smooth scroll para navegación (ya incluido en Tailwind con scroll-smooth)
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Efecto parallax en hero usando Tailwind
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const hero = document.querySelector('#home');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / 800);
    }
});

// Animación de números en skills
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value + '%';
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Activar animación de números cuando las skills sean visibles
const skillItems = document.querySelectorAll('.skill-item');
const numberObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const percentage = entry.target.querySelector('.skill-percentage');
            if (percentage) {
                const targetValue = parseInt(percentage.textContent);
                animateValue(percentage, 0, targetValue, 1500);
                numberObserver.unobserve(entry.target);
            }
        }
    });
}, observerOptions);

skillItems.forEach(item => {
    numberObserver.observe(item);
});

// Validación del formulario con feedback visual usando Tailwind
const form = document.querySelector('form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        
        // Agregar clase de loading
        submitButton.innerHTML = '<span class="inline-block animate-pulse">ENVIANDO...</span>';
        submitButton.disabled = true;
        
        // Simular envío
        setTimeout(() => {
            submitButton.innerHTML = '<span class="inline-block">✓ ENVIADO</span>';
            submitButton.classList.remove('border-primary', 'text-primary');
            submitButton.classList.add('border-primary', 'bg-primary', 'text-dark');
            
            // Limpiar formulario
            form.querySelectorAll('input, textarea').forEach(input => input.value = '');
            
            // Restaurar botón
            setTimeout(() => {
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
                submitButton.classList.remove('bg-primary', 'text-dark');
                submitButton.classList.add('text-primary');
            }, 3000);
        }, 2000);
    });
}

// Easter egg: Konami code con efectos Tailwind
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.keyCode);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Activar modo "Matrix" con Tailwind
        document.body.classList.add('hue-rotate-180');
        
        // Crear lluvia de código
        const canvas = document.createElement('canvas');
        canvas.className = 'fixed top-0 left-0 w-full h-full pointer-events-none z-[10000] opacity-30';
        document.body.appendChild(canvas);
        
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%";
        const fontSize = 16;
        const columns = canvas.width / fontSize;
        const drops = [];
        
        for (let x = 0; x < columns; x++) {
            drops[x] = 1;
        }
        
        const draw = () => {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            ctx.fillStyle = '#00ff88';
            ctx.font = fontSize + 'px monospace';
            
            for (let i = 0; i < drops.length; i++) {
                const text = matrix.charAt(Math.floor(Math.random() * matrix.length));
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                
                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                
                drops[i]++;
            }
        };
        
        const matrixInterval = setInterval(draw, 35);
        
        // Desactivar después de 10 segundos
        setTimeout(() => {
            clearInterval(matrixInterval);
            canvas.remove();
            document.body.classList.remove('hue-rotate-180');
        }, 10000);
    }
});

// Preloader con Tailwind
window.addEventListener('load', () => {
    const preloader = document.createElement('div');
    preloader.className = 'fixed top-0 left-0 w-full h-full bg-dark z-[10000] flex items-center justify-center transition-opacity duration-500';
    
    const loader = document.createElement('div');
    loader.className = 'w-12 h-12 border-3 border-primary border-t-transparent rounded-full animate-spin';
    
    preloader.appendChild(loader);
    document.body.appendChild(preloader);
    
    setTimeout(() => {
        preloader.classList.add('opacity-0');
        setTimeout(() => {
            preloader.remove();
        }, 500);
    }, 1500);
});

// Performance: Reducir animaciones en dispositivos de bajo rendimiento
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('motion-reduce');
    document.querySelectorAll('[class*="animate-"]').forEach(element => {
        element.classList.forEach(className => {
            if (className.startsWith('animate-')) {
                element.classList.remove(className);
            }
        });
    });
}

// Actualizar año en footer
const footer = document.querySelector('footer p');
if (footer) {
    const currentYear = new Date().getFullYear();
    footer.textContent = footer.textContent.replace('2026', currentYear);
}

// Observer para animaciones de entrada
const fadeElements = document.querySelectorAll('.animate-fade-in-up');
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

fadeElements.forEach(element => {
    fadeObserver.observe(element);
});

// Navegación activa
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('text-primary');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('text-primary');
        }
    });
});

// Añadir efecto de ripple a los botones
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.className = 'absolute rounded-full bg-white/30 pointer-events-none animate-ping';
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

console.log('%c💻 Portfolio desarrollado con Tailwind CSS', 'color: #00ff88; font-size: 16px; font-weight: bold;');
console.log('%c¿Encontraste el Easter Egg? 🎮 (Hint: ↑↑↓↓←→←→BA)', 'color: #00d4ff; font-size: 14px;');