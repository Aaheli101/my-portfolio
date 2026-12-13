'use client';

import { useEffect, useRef } from 'react';

const CELL = 8;           // size of one pixel block
const DURATION = 1700;    // milliseconds for the scan to cross the title
const FRAME = 45;         // redraw this often, so it steps like a screen refreshing
const SPREAD = 9;         // how ragged the scan edge is, in blocks
const LIME = '#1d1d1d';
const INDIGO = '#1d1d1d';
const PINK = '#1d1d1d';
const GLYPHS = '01<>/\\#{}[]=+';
const EVERY = 3500;       // once loaded, the title glitches again this often
const READOUT = 26;       // room under the title for the loading counter
const pick = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

/* a heading that "boots up": a scan line crosses it from left to right, data blocks and bits of
   code flicker along its ragged edge, the letters glitch and lock in behind it, a percentage
   counts up underneath, and a typing cursor stays blinking at the end. After that, a patch of it
   glitches every few seconds.
   A mask reveals the letters; a canvas on top draws the effects. */
export default function PixelTitle({ className, children }) {
  const titleRef = useRef(null);
  const fxRef = useRef(null);

  useEffect(() => {
    const el = titleRef.current;
    const fx = fxRef.current;
    const show = () => { el.style.visibility = 'visible'; };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { show(); el.classList.add('typed'); return; }

    let timer = 0;
    let stopped = false;
    const unmask = () => { Object.assign(el.style, { maskImage: '', maskSize: '', maskRepeat: '', transform: '', textShadow: '' }); };

    const start = () => {
      if (stopped) return;
      const width = Math.ceil(el.offsetWidth);
      const height = Math.ceil(el.offsetHeight);
      const mask = document.createElement('canvas');
      mask.width = width;
      mask.height = height;
      const m = mask.getContext('2d');

      // the effects canvas lies exactly over the title, with room on the right for the cursor
      const extra = CELL * 8;
      fx.width = width + extra;
      fx.height = height + READOUT;
      Object.assign(fx.style, { left: `${el.offsetLeft}px`, top: `${el.offsetTop}px`, width: `${fx.width}px`, height: `${fx.height}px` });
      const f = fx.getContext('2d');

      const cols = Math.ceil(width / CELL);
      const rows = Math.ceil(height / CELL);
      // each row of blocks lags a little differently, in small clumps like data arriving
      const lag = Array.from({ length: cols * rows }, (_, i) => Math.random() * SPREAD * 0.6 + (Math.floor(i / cols / 2) * 7 % 5) * SPREAD * 0.1);
      const total = cols + SPREAD * 2;
      const began = performance.now();

      const block = (col, row, color, alpha = 1) => {
        f.globalAlpha = alpha;
        f.fillStyle = color;
        f.fillRect(col * CELL, row * CELL, CELL - 1, CELL - 1);
      };

      const paint = () => {
        const front = ((performance.now() - began) / DURATION) * total;
        m.clearRect(0, 0, width, height);
        f.clearRect(0, 0, fx.width, fx.height);
        f.font = `bold ${CELL + 4}px Consolas, monospace`;
        f.textBaseline = 'top';
        m.fillStyle = '#efefef';
        for (let row = 0; row < rows; row++) {
          for (let col = 0; col < cols; col++) {
            const age = front - col - lag[row * cols + col];   // blocks since the scan reached it
            if (age >= 2) m.fillRect(col * CELL, row * CELL, CELL, CELL);
            if (age >= 0 && age < 2) {
              const r = Math.random();
              if (r < 0.35) block(col, row, LIME, 0.9);
              else if (r < 0.6) { f.globalAlpha = 1; f.fillStyle = LIME; f.fillText(pick(), col * CELL, row * CELL - 2); }
            }
            else if (age >= 2 && age < 5) { if (Math.random() < 0.14) block(col, row, Math.random() < 0.8 ? INDIGO : PINK); }
            else if (age < 0 && age > -8 && Math.random() < 0.035) { f.globalAlpha = 0.55; f.fillStyle = Math.random() < 0.5 ? LIME : INDIGO; f.fillText(pick(), col * CELL, row * CELL - 2); }
          }
        }
        // glitch: now and then the letters jump sideways with a split-colour shadow, and thin bars tear across
        const glitch = front < total * 0.85 && Math.random() < 0.18;
        el.style.transform = glitch ? `translateX(${Math.random() < 0.5 ? -5 : 5}px)` : '';
        el.style.textShadow = glitch ? `-4px 0 ${LIME}, 4px 0 ${INDIGO}` : '';
        if (glitch) {
          f.globalAlpha = 0.8;
          for (let i = 0; i < 3; i++) {
            f.fillStyle = i % 2 ? LIME : INDIGO;
            f.fillRect(Math.random() * width * 0.8, Math.random() * height, 30 + Math.random() * 120, 2);
          }
        }
        // loading counter under the title
        const done = Math.min(100, Math.floor((front / total) * 100));
        f.globalAlpha = 1;
        f.fillStyle = LIME;
        f.font = '13px Consolas, monospace';
        f.fillText(`> loading about_me ${'|'.repeat(Math.floor(done / 5)).padEnd(20, '.')} ${String(done).padStart(3, '0')}%`, 4, height + 8);
        // the scan line itself
        if (front < cols) {
          f.globalAlpha = 1;
          f.fillStyle = LIME;
          f.fillRect(Math.floor(front) * CELL, 0, 2, height);
        }
        el.style.maskImage = `url(${mask.toDataURL()})`;
        el.style.maskSize = `${width}px ${height}px`;
        el.style.maskRepeat = 'no-repeat';
        show();
        if (front < total) timer = setTimeout(paint, FRAME);
        else { unmask(); f.clearRect(0, 0, fx.width, fx.height); el.classList.add('typed'); timer = setTimeout(burst, EVERY); }   // the cursor stays, and "completed" appears
      };

      // a short burst of the same glitch, on a different patch of the title each time.
      // CSS (.about-title.glitching::before) redraws just that patch, knocked sideways.
      let spot = { x: 0, y: 0 };
      const burst = (n = 0) => {
        const on = n < 6;
        // measured again each time, in case the window has been resized
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        fx.width = w;
        fx.height = h;
        Object.assign(fx.style, { left: `${el.offsetLeft}px`, top: `${el.offsetTop}px`, width: `${w}px`, height: `${h}px` });
        if (n === 0) {
          // pick a new patch, well away from the last one
          let next;
          do { next = { x: Math.random() * 0.65, y: Math.random() * 0.55 }; }
          while (Math.abs(next.x - spot.x) < 0.22);
          spot = next;
          el.style.setProperty('--clip', `inset(${spot.y * 100}% ${(0.65 - spot.x) * 100}% ${(0.55 - spot.y) * 100}% ${spot.x * 100}%)`);
        }
        el.classList.toggle('glitching', on);
        if (on) {
          el.style.setProperty('--shift', `${n % 2 ? 9 : -9}px`);
          f.globalAlpha = 0.8;
          for (let i = 0; i < 3; i++) {
            f.fillStyle = i % 2 ? LIME : INDIGO;
            f.fillRect((spot.x + Math.random() * 0.15) * w, (spot.y + Math.random() * 0.45) * h, (0.08 + Math.random() * 0.14) * w, 2);
          }
        }
        timer = on ? setTimeout(burst, 60, n + 1) : setTimeout(burst, EVERY);
      };

      paint();
    };

    // wait for the heading font so the letters don't change shape half way (but never for long)
    Promise.race([document.fonts.load('40px fuuld'), new Promise((done) => setTimeout(done, 1200))]).then(start, start);

    return () => {
      stopped = true;
      clearTimeout(timer);
      unmask();
      el.classList.remove('typed', 'glitching');
      fx.getContext('2d').clearRect(0, 0, fx.width, fx.height);
    };
  }, []);

  return (
    <div className="pixel-title">
      <h1 ref={titleRef} className={className} data-text={children} style={{ visibility: 'hidden' }}>{children}</h1>
      <canvas ref={fxRef} width="0" height="0" aria-hidden="true" />
      {/* takes the loading line's place once it is done (shown by CSS when the title has its cursor) */}
      <span className="load-done">&gt; completed</span>
    </div>
  );
}
