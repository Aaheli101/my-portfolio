'use client';

import { useEffect } from 'react';
import { growFade } from '@/lib/fade';

/* side-menu highlighting and the fade over the hero */
export default function CaseEffects() {
  useEffect(() => {
    const links = [...document.querySelectorAll('.rail nav a')];
    const sections = links.map((link) => document.querySelector(link.hash));
    const spy = () => {
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      let current = 0;
      sections.forEach((section, i) => { if (section.getBoundingClientRect().top < innerHeight * 0.4) current = i; });
      if (atEnd) current = sections.length - 1;
      links.forEach((link, i) => link.classList.toggle('active', i === current));
    };
    addEventListener('scroll', spy, { passive: true });
    spy();
    const stopFade = growFade(document.querySelector('.layout'), 280);
    return () => {
      removeEventListener('scroll', spy);
      stopFade();
    };
  }, []);
  return null;
}
