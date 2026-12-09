'use client';

import { useEffect } from 'react';
import { createTileSound } from '@/lib/tileSound';

// what makes the sound: project cards, side-quest tiles, tool icons, menu options (the menu's socials included)
// and the social links in the about section, "Reach me" and the footer (Resume)
const TARGETS = '.project, .tiles .empty, .tool-icons li, .menu a, .socials a, .reach-icons a, .foot-icons a';
const SETTLE = 250; // milliseconds the cursor must rest on it
const FAST = 0.5; // pixels per millisecond; anything quicker counts as passing by

/* plays the hover-tile sound for those too, on every page */
export default function HoverSounds() {
  useEffect(() => {
    const sound = createTileSound();
    /* the target the cursor has just entered or left, ignoring moves within it */
    const crossed = (e) => {
      const target = e.target.closest?.(TARGETS);
      return target && !target.contains(e.relatedTarget) ? target : null;
    };
    // the sound waits until the cursor has settled, so sweeping across stays silent
    let waiting = null, timer = null, last = null;
    const cancel = () => { clearTimeout(timer); waiting = null; };
    const wait = () => {
      clearTimeout(timer);
      timer = setTimeout(() => { waiting = null; sound.play(); }, SETTLE);
    };

    const enter = (e) => {
      const target = crossed(e);
      if (!target) return;
      if (e.pointerType === 'touch') { sound.play(); return; } // a tap is deliberate
      waiting = target;
      wait();
    };
    const move = (e) => {
      const speed = last ? Math.hypot(e.clientX - last.x, e.clientY - last.y) / Math.max(1, e.timeStamp - last.t) : 0;
      last = { x: e.clientX, y: e.clientY, t: e.timeStamp };
      if (waiting && speed > FAST) wait(); // still rushing: start the wait again
    };
    const leave = (e) => { if (crossed(e)) { cancel(); sound.fadeOut(); } };

    document.addEventListener('pointerover', enter);
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerout', leave);
    return () => {
      document.removeEventListener('pointerover', enter);
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerout', leave);
      cancel();
      sound.close();
    };
  }, []);
  return null;
}
