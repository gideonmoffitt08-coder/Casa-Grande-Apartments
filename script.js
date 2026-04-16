/* Casa Grande Apartments - Interactions */

(function () {
    'use strict';

    /* Set current year in footer */
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* Header scroll state */
    const header = document.getElementById('siteHeader');
    const updateHeader = () => {
        if (!header) return;
        if (window.scrollY > 10) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });

    /* Mobile nav toggle */
    const navToggle = document.getElementById('navToggle');
    const nav = document.getElementById('primaryNav');
    if (navToggle && nav) {
        navToggle.addEventListener('click', () => {
            const open = nav.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(open));
        });
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* Active section highlighting */
    const navLinks = document.querySelectorAll('.primary-nav a');
    const sections = Array.from(document.querySelectorAll('main section[id]'));

    const setActiveLink = () => {
        const scrollPos = window.scrollY + 120;
        let activeId = sections[0] ? sections[0].id : '';
        for (const section of sections) {
            if (section.offsetTop <= scrollPos) activeId = section.id;
        }
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${activeId}`) link.classList.add('active');
            else link.classList.remove('active');
        });
    };
    setActiveLink();
    window.addEventListener('scroll', setActiveLink, { passive: true });

    /* Reveal-on-scroll animations */
    const revealTargets = document.querySelectorAll(
        '.section-head, .about-text, .about-image, .plan-card, .amenity, .gallery-item, .map-wrapper, .contact-info, .contact-form'
    );
    revealTargets.forEach(el => el.classList.add('reveal'));

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealTargets.forEach(el => observer.observe(el));
    } else {
        revealTargets.forEach(el => el.classList.add('is-visible'));
    }

    /* Contact form handling (demo) */
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    if (form && status) {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const name = form.name.value.trim();
            const email = form.email.value.trim();
            const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

            if (!name || !emailOk) {
                status.textContent = 'Please enter your name and a valid email address.';
                status.className = 'form-status error';
                return;
            }

            status.textContent = 'Thank you! Our leasing team will reach out within 1 business day.';
            status.className = 'form-status success';
            form.reset();
        });
    }
})();
