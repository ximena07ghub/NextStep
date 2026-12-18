import './pages/register.js';
import './pages/student/index.js'
import './pages/student/vacancy-detail.js'
import './pages/student/bookmarks.js'
import './pages/student/company-profile.js'
import './pages/student/profile.js'
import './pages/company/profile'
import './pages/company/change-membership'
import './pages/company/applications'
import './pages/company/applicant-profile'
import './pages/company/ratings'
import './pages/company/vacancy-create'
import './pages/company/vacancy-detail'
import './pages/company/vacancy-edit'

document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.reveal-on-scroll');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hero = document.querySelector('.landing-hero__image');

    if (reducedMotion || !('IntersectionObserver' in window)) {
        elements.forEach((element) => element.classList.add('is-visible'));
    } else {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.1 });
        elements.forEach((element) => observer.observe(element));
    }

    // The hero illustration slides with the page scroll, not just on initial reveal.
    if (hero && !reducedMotion) {
        let scheduled = false;
        const updateHero = () => {
            const section = hero.closest('.landing-hero');
            if (!section) return;
            const rect = section.getBoundingClientRect();
            const progress = Math.min(1, Math.max(0, -rect.top / Math.max(rect.height, 1)));
            hero.style.setProperty('--hero-scroll-y', `${Math.round(progress * -75)}px`);
            scheduled = false;
        };
        const schedule = () => {
            if (!scheduled) {
                scheduled = true;
                window.requestAnimationFrame(updateHero);
            }
        };
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        updateHero();
    }
});
