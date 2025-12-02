/* ============================================
   HERITAGE DIGITAL - SCRIPT.JS
   Engineering excellence in vanilla JavaScript
   ============================================ */

'use strict';

/* ============================================
   UTILITY FUNCTIONS
   ============================================ */

/**
 * Debounce function to limit function execution rate
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
const debounce = (func, wait = 250) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

/**
 * Throttle function to limit function execution rate
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
const throttle = (func, limit = 250) => {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

/* ============================================
   TIME-BASED GREETING
   ============================================ */

class TimeBasedGreeting {
    constructor(selector = '.time-greeting') {
        this.element = document.querySelector(selector);
        if (this.element) {
            this.update();
            // Update every minute
            setInterval(() => this.update(), 60000);
        }
    }

    update() {
        const hour = new Date().getHours();
        let greeting;

        if (hour < 12) {
            greeting = 'Good Morning';
        } else if (hour < 18) {
            greeting = 'Good Afternoon';
        } else {
            greeting = 'Good Evening';
        }

        if (this.element) {
            this.element.textContent = greeting;
        }
    }
}

/* ============================================
   SMOOTH SCROLL NAVIGATION
   ============================================ */

class ClassicSmoothScroll {
    constructor() {
        this.navLinks = document.querySelectorAll('[data-scroll-to]');
        this.init();
    }

    init() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', this.handleClick.bind(this));
        });
    }

    handleClick(e) {
        e.preventDefault();

        const targetSelector = e.target.getAttribute('data-scroll-to') ||
            e.target.closest('[data-scroll-to]')?.getAttribute('data-scroll-to');

        if (!targetSelector) return;

        const targetElement = document.querySelector(targetSelector);

        if (targetElement) {
            const navElement = document.querySelector('.classic-nav');
            const headerHeight = navElement ? navElement.offsetHeight : 0;
            const targetPosition = targetElement.offsetTop - headerHeight - 20;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            const navMenu = document.querySelector('.nav-menu');
            const navToggle = document.querySelector('.nav-toggle');
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle?.setAttribute('aria-expanded', 'false');
            }
        }
    }
}

/* ============================================
   MOBILE NAVIGATION
   ============================================ */

class MobileNavigation {
    constructor() {
        this.toggle = document.querySelector('.nav-toggle');
        this.menu = document.querySelector('.nav-menu');
        this.overlay = null;

        if (this.toggle && this.menu) {
            this.init();
        }
    }

    init() {
        this.toggle.addEventListener('click', () => this.toggleMenu());

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.menu.contains(e.target) &&
                !this.toggle.contains(e.target) &&
                this.menu.classList.contains('active')) {
                this.closeMenu();
            }
        });

        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.menu.classList.contains('active')) {
                this.closeMenu();
            }
        });
    }

    toggleMenu() {
        if (this.menu.classList.contains('active')) {
            this.closeMenu();
        } else {
            this.openMenu();
        }
    }

    openMenu() {
        this.menu.classList.add('active');
        this.toggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    closeMenu() {
        this.menu.classList.remove('active');
        this.toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }
}

/* ============================================
   FORM VALIDATION
   ============================================ */

class ClassicFormValidator {
    constructor(formSelector = '#contactForm') {
        this.form = document.querySelector(formSelector);
        if (!this.form) return;

        this.inputs = this.form.querySelectorAll('.classic-input, .classic-textarea');
        this.submitButton = this.form.querySelector('.submit-button');
        this.successMessage = this.form.querySelector('.form-success');

        this.init();
    }

    init() {
        // Validate on blur
        this.inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearError(input));
        });

        // Handle form submission
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    validateField(field) {
        const errorElement = field.nextElementSibling;

        if (!field.checkValidity()) {
            field.classList.add('classic-error');
            field.classList.remove('classic-valid');

            if (errorElement && errorElement.classList.contains('error-message')) {
                errorElement.textContent = this.getErrorMessage(field);
            }
            return false;
        }

        field.classList.remove('classic-error');
        field.classList.add('classic-valid');

        if (errorElement && errorElement.classList.contains('error-message')) {
            errorElement.textContent = '';
        }

        return true;
    }

    clearError(field) {
        if (field.classList.contains('classic-error')) {
            field.classList.remove('classic-error');
            const errorElement = field.nextElementSibling;
            if (errorElement && errorElement.classList.contains('error-message')) {
                errorElement.textContent = '';
            }
        }
    }

    getErrorMessage(field) {
        if (field.validity.valueMissing) {
            return 'This field is required';
        }
        if (field.validity.typeMismatch) {
            if (field.type === 'email') {
                return 'Please enter a valid email address';
            }
            return 'Please enter a valid value';
        }
        if (field.validity.tooShort) {
            return `Please enter at least ${field.minLength} characters`;
        }
        if (field.validity.tooLong) {
            return `Please enter no more than ${field.maxLength} characters`;
        }
        return 'Please check this field';
    }

    async handleSubmit(e) {
        e.preventDefault();

        // Validate all fields
        let isValid = true;
        this.inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        if (!isValid) {
            return;
        }

        // Show loading state
        this.submitButton.classList.add('loading');
        this.submitButton.disabled = true;

        // Simulate form submission (replace with actual API call)
        try {
            await this.submitForm();
            this.showSuccess();
            this.form.reset();
            this.inputs.forEach(input => {
                input.classList.remove('classic-valid');
            });
        } catch (error) {
            this.showError(error.message);
        } finally {
            this.submitButton.classList.remove('loading');
            this.submitButton.disabled = false;
        }
    }

    async submitForm() {
        // Simulate API call
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log('Form submitted successfully');
                resolve();
            }, 1500);
        });
    }

    showSuccess() {
        if (this.successMessage) {
            this.successMessage.textContent = 'Thank you for your message! We will be in touch soon.';
            this.successMessage.classList.add('show');

            setTimeout(() => {
                this.successMessage.classList.remove('show');
            }, 5000);
        }
    }

    showError(message) {
        if (this.successMessage) {
            this.successMessage.textContent = `Error: ${message}. Please try again.`;
            this.successMessage.style.background = 'rgba(128, 0, 32, 0.1)';
            this.successMessage.style.borderColor = 'var(--burgundy)';
            this.successMessage.classList.add('show');

            setTimeout(() => {
                this.successMessage.classList.remove('show');
                this.successMessage.style.background = '';
                this.successMessage.style.borderColor = '';
            }, 5000);
        }
    }
}

/* ============================================
   GALLERY LIGHTBOX
   ============================================ */

class ClassicGallery {
    constructor(containerSelector = '.classic-gallery') {
        this.container = document.querySelector(containerSelector);
        if (!this.container) return;

        this.items = Array.from(this.container.querySelectorAll('.gallery-item'));
        this.lightbox = document.querySelector('.classic-lightbox');
        this.currentIndex = 0;

        if (this.lightbox) {
            this.init();
        }
    }

    init() {
        // Add click handlers to gallery items
        this.items.forEach((item, index) => {
            item.addEventListener('click', () => this.openLightbox(index));
        });

        // Lightbox controls
        const closeBtn = this.lightbox.querySelector('.lightbox-close');
        const prevBtn = this.lightbox.querySelector('.lightbox-prev');
        const nextBtn = this.lightbox.querySelector('.lightbox-next');

        if (closeBtn) closeBtn.addEventListener('click', () => this.closeLightbox());
        if (prevBtn) prevBtn.addEventListener('click', () => this.prevImage());
        if (nextBtn) nextBtn.addEventListener('click', () => this.nextImage());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeydown(e));

        // Close on background click
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) {
                this.closeLightbox();
            }
        });
    }

    openLightbox(index) {
        this.currentIndex = index;
        this.showImage();
        this.lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    closeLightbox() {
        this.lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    showImage() {
        const item = this.items[this.currentIndex];
        if (!item) return;

        const img = item.querySelector('img');
        const title = item.querySelector('.item-title')?.textContent || '';
        const category = item.querySelector('.item-category')?.textContent || '';

        const content = this.lightbox.querySelector('.lightbox-content');
        if (content && img) {
            content.innerHTML = `
        <img src="${img.src}" alt="${img.alt}">
        <div style="text-align: center; margin-top: var(--space-lg); color: var(--ivory);">
          <h3 style="font-family: 'Cormorant Garamond', serif; font-size: var(--text-2xl); margin-bottom: var(--space-xs);">${title}</h3>
          <p style="font-size: var(--text-sm); color: var(--gold-light); text-transform: uppercase; letter-spacing: 0.1em;">${category}</p>
        </div>
      `;
        }
    }

    nextImage() {
        this.currentIndex = (this.currentIndex + 1) % this.items.length;
        this.showImage();
    }

    prevImage() {
        this.currentIndex = (this.currentIndex - 1 + this.items.length) % this.items.length;
        this.showImage();
    }

    handleKeydown(e) {
        if (this.lightbox.getAttribute('aria-hidden') === 'false') {
            switch (e.key) {
                case 'Escape':
                    this.closeLightbox();
                    break;
                case 'ArrowRight':
                    this.nextImage();
                    break;
                case 'ArrowLeft':
                    this.prevImage();
                    break;
            }
        }
    }
}

/* ============================================
   IMAGE LAZY LOADING
   ============================================ */

class ClassicImageLoader {
    constructor() {
        this.images = document.querySelectorAll('img[loading="lazy"]');
        this.init();
    }

    init() {
        if ('IntersectionObserver' in window) {
            this.lazyLoadImages();
        } else {
            // Fallback for older browsers
            this.loadImagesImmediately();
        }
    }

    lazyLoadImages() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;

                    const onImageLoad = () => {
                        img.style.opacity = '1';
                        img.style.transform = 'scale(1)';
                    };

                    if (img.complete) {
                        onImageLoad();
                    } else {
                        img.addEventListener('load', onImageLoad);
                        img.addEventListener('error', () => {
                            img.style.opacity = '1'; // Ensure visibility even on error
                        });
                    }

                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px'
        });

        this.images.forEach(img => {
            // Initialize styles for smooth reveal
            img.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';

            if (!img.complete) {
                img.style.opacity = '0';
                img.style.transform = 'scale(1.02)'; // Subtle zoom out effect
            } else {
                img.style.opacity = '1';
                img.style.transform = 'scale(1)';
            }

            observer.observe(img);
        });
    }

    loadImagesImmediately() {
        this.images.forEach(img => {
            if (img.dataset.src) {
                img.src = img.dataset.src;
            }
            img.style.opacity = '1';
        });
    }
}

/* ============================================
   SUBTLE PARALLAX EFFECT
   ============================================ */

class ClassicParallax {
    constructor(selector = '.hero-ornaments', intensity = 0.3) {
        this.elements = document.querySelectorAll(selector);
        this.intensity = intensity;

        if (this.elements.length > 0) {
            this.init();
        }
    }

    init() {
        // Check for reduced motion preference
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion) {
            return;
        }

        const handleScroll = throttle(() => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * this.intensity;

            this.elements.forEach(element => {
                element.style.transform = `translateY(${rate}px)`;
            });
        }, 16); // ~60fps

        window.addEventListener('scroll', handleScroll, { passive: true });
    }
}

/* ============================================
   SCROLL REVEAL ANIMATIONS
   ============================================ */

class ScrollReveal {
    constructor() {
        this.sections = document.querySelectorAll('.page-section, .philosophy-card, .gallery-item');
        this.init();
    }

    init() {
        // Check for reduced motion preference
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion) {
            return;
        }

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });

            this.sections.forEach(section => {
                section.style.opacity = '0';
                section.style.transform = 'translateY(20px)';
                section.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
                observer.observe(section);
            });
        }
    }
}

/* ============================================
   EASTER EGG - KONAMI CODE
   ============================================ */

class ClassicEasterEgg {
    constructor() {
        this.konamiCode = [
            'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
            'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
            'b', 'a'
        ];
        this.input = [];
        this.init();
    }

    init() {
        document.addEventListener('keydown', (e) => {
            this.input.push(e.key);

            if (this.input.length > this.konamiCode.length) {
                this.input.shift();
            }

            if (this.input.join(',') === this.konamiCode.join(',')) {
                this.activate();
                this.input = [];
            }
        });
    }

    activate() {
        console.log('🎭 You found the secret! Classic design never goes out of style.');

        // Add special class for 10 seconds
        document.documentElement.classList.add('easter-egg-active');

        // Add some CSS for the easter egg
        if (!document.getElementById('easter-egg-style')) {
            const style = document.createElement('style');
            style.id = 'easter-egg-style';
            style.textContent = `
        .easter-egg-active .brand-icon,
        .easter-egg-active .icon-classic,
        .easter-egg-active .divider-diamond {
          animation: easterEggSpin 2s ease-in-out;
        }
        @keyframes easterEggSpin {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(360deg); }
        }
      `;
            document.head.appendChild(style);
        }

        setTimeout(() => {
            document.documentElement.classList.remove('easter-egg-active');
        }, 10000);
    }
}

/* ============================================
   STICKY HEADER ENHANCEMENT
   ============================================ */

class StickyHeader {
    constructor() {
        this.header = document.querySelector('.classic-nav');
        this.lastScroll = 0;

        if (this.header) {
            this.init();
        }
    }

    init() {
        const handleScroll = throttle(() => {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 100) {
                this.header.style.boxShadow = 'var(--shadow-md)';
                this.header.style.padding = 'var(--space-md) 0';
            } else {
                this.header.style.boxShadow = '';
                this.header.style.padding = 'var(--space-lg) 0';
            }

            this.lastScroll = currentScroll;
        }, 100);

        window.addEventListener('scroll', handleScroll, { passive: true });
    }
}

/* ============================================
   INITIALIZATION
   ============================================ */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('🏛️ Heritage Digital - Where Tradition Meets Innovation');

    // Initialize all components
    new TimeBasedGreeting();
    new ClassicSmoothScroll();
    new MobileNavigation();
    new ClassicFormValidator();
    new ClassicGallery();
    new ClassicImageLoader();
    new ClassicParallax();
    new ScrollReveal();
    new ClassicEasterEgg();
    new StickyHeader();

    console.log('✨ All systems initialized');
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('👋 Page hidden');
    } else {
        console.log('👁️ Page visible');
    }
});

// Log performance metrics
window.addEventListener('load', () => {
    if ('performance' in window) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`⚡ Page loaded in ${pageLoadTime}ms`);
    }
});
