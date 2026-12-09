'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { watchBrand } from '@/lib/brand';

/* The name that stays in the corner of every screen */
export default function Brand({ href, onClick, expanded }) {
  const ref = useRef(null);
  useEffect(() => watchBrand(ref.current), []);

  const content = (
    <>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17" />
      </svg>
      Aaheli
    </>
  );
  // on the home page it is the menu button; on a project page it links back home
  return onClick
    ? <button ref={ref} type="button" className="brand site-brand" aria-label="Aaheli, open menu" aria-expanded={expanded} onClick={onClick}>{content}</button>
    : <Link ref={ref} className="brand site-brand" href={href}>{content}</Link>;
}
