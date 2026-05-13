// script.js - BÉTONIX CONSTRUCTIONS - Accessibilité, validation, animations

// Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    let progress = 0;
    const progressBar = document.querySelector('.preloader-progress');
    const progressInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(progressInterval);
        }
        if (progressBar) progressBar.style.width = `${progress}%`;
    }, 100);
    setTimeout(() => {
        if (preloader) {
            preloader.classList.add('fade-out');
            setTimeout(() => {
                preloader.style.display = 'none';
                preloader.setAttribute('aria-hidden', 'true');
            }, 500);
        }
    }, 1500);
});

gsap.registerPlugin(ScrollTrigger);

// --- Navigation ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Menu mobile
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        const expanded = menuToggle.getAttribute('aria-expanded') === 'true' || false;
        menuToggle.setAttribute('aria-expanded', !expanded);
        navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');
        if (!expanded) {
            focusFirstMenuElement();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('active')) {
            menuToggle.click();
            menuToggle.focus();
        }
    });

    const focusableSelectors = 'a, button';
    navLinks.addEventListener('keydown', (e) => {
        if (e.key === 'Tab' && navLinks.classList.contains('active')) {
            const focusable = navLinks.querySelectorAll(focusableSelectors);
            const firstFocusable = focusable[0];
            const lastFocusable = focusable[focusable.length - 1];
            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    e.preventDefault();
                    lastFocusable.focus();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    e.preventDefault();
                    firstFocusable.focus();
                }
            }
        }
    });

    function focusFirstMenuElement() {
        const focusable = navLinks.querySelectorAll(focusableSelectors);
        if (focusable.length) {
            focusable[0].focus();
        }
    }
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            menuToggle.click();
        }
    });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');
function updateActiveNav() {
    let currentSection = '';
    const scrollPosition = window.scrollY + 150;
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    navItems.forEach(item => {
        const href = item.getAttribute('href').substring(1);
        item.classList.toggle('active', href === currentSection);
    });
}
window.addEventListener('scroll', updateActiveNav);
updateActiveNav();

// --- Statistics counter ---
function animateNumbers() {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(el => {
        const target = parseInt(el.getAttribute('data-target'));
        if (!target || isNaN(target)) return;
        let current = 0;
        const increment = target / 50;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const animate = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            el.innerText = target;
                            clearInterval(animate);
                        } else {
                            el.innerText = Math.floor(current);
                        }
                    }, 20);
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.5 });
        observer.observe(el);
    });
}
animateNumbers();

// --- Project filters ---
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        const filterValue = btn.getAttribute('data-filter');
        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');
            if (filterValue === 'all' || category === filterValue) {
                card.style.display = 'block';
                card.setAttribute('aria-hidden', 'false');
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                card.setAttribute('aria-hidden', 'true');
                setTimeout(() => card.style.display = 'none', 300);
            }
        });
    });
});

// --- Testimonial slider avec accessibilité ---
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev-testimonial');
const nextBtn = document.querySelector('.next-testimonial');
let currentIndex = 0;

function showTestimonial(index) {
    testimonialCards.forEach((card, i) => {
        card.classList.toggle('active', i === index);
        card.setAttribute('aria-hidden', i !== index ? 'true' : 'false');
    });
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
        dot.setAttribute('aria-selected', i === index ? 'true' : 'false');
    });
    currentIndex = index;
}

if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + testimonialCards.length) % testimonialCards.length;
        showTestimonial(currentIndex);
    });
    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % testimonialCards.length;
        showTestimonial(currentIndex);
    });
    dots.forEach((dot, i) => dot.addEventListener('click', () => showTestimonial(i)));

    showTestimonial(0);
}

setInterval(() => {
    if (testimonialCards.length && document.hasFocus()) {
        currentIndex = (currentIndex + 1) % testimonialCards.length;
        showTestimonial(currentIndex);
    }
}, 5000);

// --- Smooth scroll ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// --- Custom cursor (desktop) ---
const cursor = document.querySelector('.custom-cursor');
const cursorDot = document.querySelector('.custom-cursor-dot');
if (cursor && cursorDot && window.innerWidth > 1024) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        cursorDot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });
    document.addEventListener('mousedown', () => {
        cursor.style.width = '32px';
        cursor.style.height = '32px';
    });
    document.addEventListener('mouseup', () => {
        cursor.style.width = '40px';
        cursor.style.height = '40px';
    });
    const hoverElements = document.querySelectorAll('a, button, .service-card, .project-card, .filter-btn');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.width = '60px';
            cursor.style.height = '60px';
            cursor.style.background = 'rgba(196, 154, 60, 0.15)';
            cursor.style.backdropFilter = 'invert(1)';
            cursorDot.style.width = '0px';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.width = '40px';
            cursor.style.height = '40px';
            cursor.style.background = 'transparent';
            cursor.style.backdropFilter = 'invert(1)';
            cursorDot.style.width = '8px';
        });
    });
}

// --- Validation avancée du formulaire & anti-spam ---
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    const honeypotField = document.getElementById('website');
    const formMessage = document.getElementById('form-message');

    function showError(input, message) {
        const errorDiv = document.getElementById(input.id + '-error');
        if (errorDiv) {
            errorDiv.textContent = message;
        }
        input.setAttribute('aria-invalid', 'true');
    }

    function clearError(input) {
        const errorDiv = document.getElementById(input.id + '-error');
        if (errorDiv) {
            errorDiv.textContent = '';
        }
        input.removeAttribute('aria-invalid');
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function validatePhone(phone) {
        if (!phone) return true;
        const cleaned = phone.replace(/[\s.-]/g, '');
        return /^(\+229|00229)?[0-9]{8,}$/.test(cleaned);
    }

    function showFormMessage(type, text) {
        formMessage.className = type;
        formMessage.textContent = text;
        formMessage.style.display = 'block';
        if (type === 'success') {
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }
    }

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        if (honeypotField && honeypotField.value.trim() !== '') {
            contactForm.reset();
            showFormMessage('success', 'Votre demande a bien été envoyée (simulation).');
            return;
        }

        const nomInput = document.getElementById('nom');
        const emailInput = document.getElementById('email');
        const telephoneInput = document.getElementById('telephone');
        const messageInput = document.getElementById('message');

        [nomInput, emailInput, telephoneInput, messageInput].forEach(clearError);

        if (!nomInput.value.trim()) {
            showError(nomInput, 'Le nom est requis.');
            isValid = false;
        }
        if (!emailInput.value.trim()) {
            showError(emailInput, 'L\'email est requis.');
            isValid = false;
        } else if (!validateEmail(emailInput.value.trim())) {
            showError(emailInput, 'Veuillez entrer un email valide.');
            isValid = false;
        }
        if (telephoneInput.value.trim() && !validatePhone(telephoneInput.value.trim())) {
            showError(telephoneInput, 'Format de téléphone invalide (ex: +229 01 90 00 00 00).');
            isValid = false;
        }
        if (!messageInput.value.trim()) {
            showError(messageInput, 'Veuillez décrire votre projet.');
            isValid = false;
        }

        if (!isValid) {
            showFormMessage('error', 'Veuillez corriger les erreurs ci-dessus.');
            const firstError = document.querySelector('[aria-invalid="true"]');
            if (firstError) firstError.focus();
            return;
        }

        showFormMessage('success', 'Merci pour votre message. Nous vous contacterons sous 48h.');
        contactForm.reset();
        [nomInput, emailInput, telephoneInput, messageInput].forEach(clearError);
    });

    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('input', () => {
            if (emailInput.value.trim() && !validateEmail(emailInput.value.trim())) {
                showError(emailInput, 'Format d\'email invalide.');
            } else {
                clearError(emailInput);
            }
        });
    }
}

// --- Animations GSAP (conservées) ---
gsap.from('.hero-content', {
    duration: 1,
    y: 50,
    opacity: 0,
    ease: 'power3.out'
});
gsap.from('.hero-stats', {
    duration: 0.8,
    y: 30,
    opacity: 0,
    delay: 0.3,
    ease: 'power3.out'
});
gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header, {
        scrollTrigger: {
            trigger: header,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out'
    });
});