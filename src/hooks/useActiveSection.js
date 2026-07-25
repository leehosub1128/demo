import { useEffect, useState } from 'react';

export default function useActiveSection(ids, enabled = true) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    if (!enabled || typeof IntersectionObserver === 'undefined') {
      setActiveId('');
      return undefined;
    }

    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;

    const ratios = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        const ranked = [...ratios.entries()]
          .filter(([, ratio]) => ratio > 0)
          .sort((a, b) => b[1] - a[1]);
        setActiveId(ranked.length ? ranked[0][0] : '');
      },
      { rootMargin: '-78px 0px -45% 0px', threshold: [0, 0.15, 0.4, 0.75] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids, enabled]);

  return activeId;
}
