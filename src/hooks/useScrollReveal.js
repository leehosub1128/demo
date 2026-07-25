import { useEffect } from 'react';

const REVEAL_SELECTOR = [
  '.section-intro',
  '.problem-grid article',
  '.problem-answer',
  '.feature-grid article',
  '.detail-feature-grid article',
  '.screen-preview-grid article',
  '.screen-preview-link',
  '.customer-grid article',
  '.use-case',
  '.flow-step-wrap',
  '.impact-copy',
  '.impact-metrics article',
  '.cta h2',
  '.cta > p',
  '.closing-points',
  '.plan-hero > *',
  '.plan-intro',
  '.screen-plan-grid article',
].join(',');

const STAGGER_MS = 70;
const STAGGER_MAX = 5;

export default function useScrollReveal(pageKey, enabled = true) {
  useEffect(() => {
    if (!enabled) return undefined;

    const targets = Array.from(document.querySelectorAll(REVEAL_SELECTOR));
    if (!targets.length) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('reveal', 'reveal-in'));
      return undefined;
    }

    const countByParent = new Map();
    targets.forEach((el) => {
      const order = countByParent.get(el.parentElement) ?? 0;
      countByParent.set(el.parentElement, order + 1);
      el.style.transitionDelay = `${Math.min(order, STAGGER_MAX) * STAGGER_MS}ms`;
      el.classList.add('reveal');
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('reveal-in');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -5% 0px', threshold: 0 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pageKey, enabled]);
}
