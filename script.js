/**
 * Geetanjali Enterprises - Main JavaScript
 * Smooth scrolling, mobile menu, header scroll effect, section animations
 */

(function () {
    'use strict';

    const header = document.getElementById('header');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav__link');
    const sections = document.querySelectorAll('.section, .hero');
    const yearEl = document.getElementById('year');

    // Set footer year
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Smooth scroll for anchor links
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                if (href === '#') return;
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    closeMobileMenu();
                }
            });
        });
    }

    // Mobile menu toggle
    function toggleMobileMenu() {
        const isOpen = navMenu.classList.toggle('show');
        navToggle.setAttribute('aria-expanded', isOpen);
        const icon = navToggle.querySelector('i');
        icon.classList.toggle('fa-bars', !isOpen);
        icon.classList.toggle('fa-times', isOpen);
        document.body.classList.toggle('menu-open', isOpen);
    }

    function closeMobileMenu() {
        navMenu.classList.remove('show');
        navToggle.setAttribute('aria-expanded', 'false');
        const icon = navToggle.querySelector('i');
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
        document.body.classList.remove('menu-open');
    }

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', toggleMobileMenu);
        navLinks.forEach(function (link) {
            link.addEventListener('click', closeMobileMenu);
        });
    }

    // Header scroll effect
    function updateHeaderOnScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    // Section scroll animations
    function initScrollAnimations() {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -80px 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        sections.forEach(function (section) {
            if (section.id && section.id !== 'hero') {
                observer.observe(section);
            }
        });
    }

    // Run after DOM ready
    function init() {
        initSmoothScroll();
        initScrollAnimations();
        updateHeaderOnScroll();
        window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
