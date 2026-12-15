'use client';

import { useEffect } from 'react';

/* A mouse or finger click should not leave a box around what was clicked. The focus is let go after
   the click; keyboard users (click.detail is 0 for Enter and Space) keep their focus outline. */
export default function ClickBlur() {
  useEffect(() => {
    const release = (e) => { if (e.detail) e.target.closest?.('a, button')?.blur(); };
    document.addEventListener('click', release);
    return () => document.removeEventListener('click', release);
  }, []);
  return null;
}
