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
    const stops = [
      startHalftone(document.getElementById('halftone')),
      startCat(document.querySelector('.art-star')),
      startTiles(document.getElementById('intro')),
      startKoi(document.getElementById('boxes')),
      startGarden(document.getElementById('garden')),
      growFade(document.querySelector('.portfolio'), 220),
    ];
    return () => stops.forEach((stop) => stop());
  }, []);
  return null;
}
