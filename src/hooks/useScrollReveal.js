import { useEffect } from 'react';

export function useScrollReveal(trigger) {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-reveal]'));
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    elements.forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight) {
        element.classList.add('visible');
      } else {
        observer.observe(element);
      }
    });

    const fallback = window.setTimeout(() => {
      elements.forEach((element) => element.classList.add('visible'));
    }, 1400);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
    };
  }, [trigger]);
}
