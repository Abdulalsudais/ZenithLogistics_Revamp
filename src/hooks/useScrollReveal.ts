import { useEffect } from 'react';

export function useScrollReveal() {
  useEffect(() => {
    const revealSelector = [
      '.reveal-on-scroll',
      '.hero-copy-block', '.hero-panel', '.hero-rings', '.trust-inner', '.service-card',
      '.feature-visual', '.why-copy', '.industry-card', '.coverage-copy',
      '.coverage-map', '.metric-grid > div', '.process-card', '.quote-aside',
      '.quote-card', '.faq-list', '.cta-band',
    ].join(', ');
    const elements = Array.from(document.querySelectorAll<HTMLElement>(revealSelector));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    elements.forEach((element) => element.classList.add('reveal-on-scroll'));

    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -48px' });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}
