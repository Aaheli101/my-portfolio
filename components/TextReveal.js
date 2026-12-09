'use client';

import { useEffect } from 'react';

/* Project pages: body text fades and slides up into place when the page opens and as you scroll to it.
   The hidden starting state is in app/project.css (".case p, dd, blockquote"); this adds "rv-in" when each one comes into view. */
export default function TextReveal({ selector = '.case p, .case dd, .case blockquote' }) {
  useEffect(() => {
    const items = [...document.querySelectorAll(selector)];
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => el.classList.add('rv-in'));
      return;
    }
    const watcher = new IntersectionObserver((entries) => {
      // the ones that appear together arrive one after another
      entries.filter((e) => e.isIntersecting).forEach((entry, i) => {
        entry.target.style.transitionDelay = `${Math.min(i * 90, 450)}ms`;
        entry.target.classList.add('rv-in');
        watcher.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    items.forEach((el) => watcher.observe(el));
    return () => watcher.disconnect();
  }, [selector]);
  return null;
}
