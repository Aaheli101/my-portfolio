'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Brand from '@/components/Brand';
import SocialIcons from '@/components/SocialIcons';

// HOME goes to the very top, the opening screen
const LINKS = [['#top', 'HOME'], ['#works', 'WORKS'], ['/about', 'ABOUT ME'], ['#archive', 'SIDE QUESTS']];
const CLOSING = 450; // milliseconds the closing animation takes

/* the name in the corner and the side menu it opens from the left */
export default function Menu({ tone = 'pink' }) {
  const [state, setState] = useState('closed'); // 'closed', 'open' or 'closing'
  const onHome = usePathname() === '/'; // off the home page, "#works" must become "/#works"
  const open = state === 'open';
  const close = () => setState((now) => (now === 'open' ? 'closing' : now));

  // while it is open the page stays still, and Escape closes it
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const escape = (e) => { if (e.key === 'Escape') close(); };
    addEventListener('keydown', escape);
    return () => {
      document.body.style.overflow = '';
      removeEventListener('keydown', escape);
    };
  }, [open]);

  // keep it on the page until it has finished animating away
  useEffect(() => {
    if (state !== 'closing') return;
    const timer = setTimeout(() => setState('closed'), CLOSING);
    return () => clearTimeout(timer);
  }, [state]);

  return (
    <>
      <Brand expanded={open} onClick={() => setState('open')} />
      {/* placed at the end of the page, so it sits above everything including the corner name */}
      {state !== 'closed' && createPortal(<>
        {/* the dimmed page beside the menu; clicking it closes the menu */}
        <div className={`menu-shade menu-shade-${state}`} onClick={close} />
        <div className={`menu menu-${state}${tone ? ` menu-${tone}` : ''}`}>
        <button className="menu-close" aria-label="Close menu" onClick={close}>✕</button>
        {LINKS.map(([href, label], i) => (
          <Link key={href} href={!onHome && href.startsWith('#') ? `/${href}` : href} style={{ '--i': i }} onClick={() => setTimeout(close)}><small>{`0${i + 1}`}</small>{label}</Link>
        ))}
        <SocialIcons className="menu-socials" onClick={() => setTimeout(close)} />
        </div>
      </>, document.body)}
    </>
  );
}
