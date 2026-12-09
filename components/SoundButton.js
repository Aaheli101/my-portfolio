'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import { isSoundOn, onSoundChange, setMuted } from '@/lib/audio';

// browsers stay silent until one click; this lives until the page is loaded or refreshed again
let clicked = false;

/* the music icon on the opening screen: on by default, switches the website's sound off and on */
export default function SoundButton() {
  const on = useSyncExternalStore(onSoundChange, isSoundOn, () => true);
  const first = useRef(!clicked);

  useEffect(() => {
    const done = () => { clicked = true; first.current = false; };
    addEventListener('click', done, { once: true });
    return () => removeEventListener('click', done);
  }, []);

  // if the button gets that first click, it enables the sound rather than switching it off
  const toggle = () => setMuted(first.current ? false : on);

  return (
    <button
      type="button" className={`sound-button sound-${on ? 'on' : 'off'}`}
      aria-label="Website sound" aria-pressed={on}
      onClick={toggle}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 18V5l11-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="17" cy="16" r="3" />
        {!on && <path className="slash" d="M3 3l18 18" />}
      </svg>
    </button>
  );
}
