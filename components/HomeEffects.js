'use client';

import { useEffect } from 'react';
import { startCat } from '@/lib/cat';
import { growFade } from '@/lib/fade';
import { startGarden } from '@/lib/garden';
import { startHalftone } from '@/lib/halftone';
import { startKoi } from '@/lib/koi';
import { startTiles } from '@/lib/tiles';

/* Starts everything that moves on the home page, and stops it when you leave */
export default function HomeEffects() {
  useEffect(() => {
    // a refresh always starts on the opening screen (not wherever the browser remembered)
    const nav = performance.getEntriesByType('navigation')[0];
    // (only right after the page itself loaded: later visits to home, e.g. the Back button on a project, keep their place)
    if (nav && nav.type === 'reload' && performance.now() < 4000) {
      if (location.hash) history.replaceState(null, '', location.pathname + location.search);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    const keepTop = () => { if (history.scrollRestoration) history.scrollRestoration = 'manual'; window.scrollTo({ top: 0, behavior: 'instant' }); };
    window.addEventListener('beforeunload', keepTop);

    const stops = [
      startHalftone(document.getElementById('halftone')),
      startCat(document.querySelector('.art-star')),
      startTiles(document.getElementById('intro')),
      startKoi(document.getElementById('boxes')),
      startGarden(document.getElementById('garden')),
      growFade(document.querySelector('.portfolio'), 220),
    ];
    // no 3D cat (no WebGL): show the flat star in its place
    if (!document.querySelector('.art-cat')) document.querySelector('.art-star')?.classList.add('art-show');
    return () => { window.removeEventListener('beforeunload', keepTop); history.scrollRestoration = 'auto'; stops.forEach((stop) => stop()); };
  }, []);
  return null;
}
