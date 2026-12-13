'use client';

import { useEffect, useRef } from 'react';

/* A heading built from a grid of outlined cells that never stops changing. Bands travel across
   it: full squares, then medium, then small, then empty outlines, in the site's lime,
   pink and indigo, with small indigo squares jumping about. Only the letters are drawn (no background).
   The look follows a Pinterest motion reference; it is drawn here from scratch. */

// the site's palette
const LIME = '#1d1d1d';
const PINK = '#1d1d1d';
const INDIGO = '#1d1d1d';
const RING = 'rgba(29, 29, 29, 0.6)';
const COLORS = [LIME, PINK, INDIGO, PINK, LIME, INDIGO];
const FADE_IN = 2.2;     // seconds for the whole word to fade in, dot by dot
const DOT_FADE = 0.7;    // how long each dot takes
const MARGIN = 1;         // empty cells around the letters

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const ease = (v) => v * v * (3 - 2 * v);
const noise = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };

export default function GridTitle({ text }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let grid = null;
    let frame = 0;
    let stopped = false;
    let began = 0;

    // work out which cells fall inside the letters
    const build = () => {
      const probe = document.createElement('canvas').getContext('2d');
      const family = 'fuuld, "Big Shoulders Display", sans-serif';
      const size = Math.min(180, Math.max(64, innerWidth * 0.11));
      const font = `${size}px ${family}`;
      const cell = Math.max(4, Math.round(size / 21));
      probe.font = font;
      const metrics = probe.measureText(text);
      const ascent = metrics.actualBoundingBoxAscent || size * 0.7;
      const cols = Math.ceil(metrics.width / cell) + MARGIN * 2;
      const rows = Math.ceil(ascent / cell) + MARGIN * 2;

      const ink = document.createElement('canvas');
      ink.width = cols * cell;
      ink.height = rows * cell;
      const pen = ink.getContext('2d', { willReadFrequently: true });
      pen.font = font;
      pen.fillStyle = pen.strokeStyle = '#1d1d1d';
      pen.lineWidth = cell * 0.9;           // thickens the letters to about two cells
      pen.fillText(text, MARGIN * cell, MARGIN * cell + ascent);
      pen.strokeText(text, MARGIN * cell, MARGIN * cell + ascent);
      const data = pen.getImageData(0, 0, ink.width, ink.height).data;
      const letters = new Uint8Array(cols * rows);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          let filled = 0;
          for (let y = 0; y < cell; y++) for (let x = 0; x < cell; x++) filled += data[((r * cell + y) * ink.width + c * cell + x) * 4 + 3] > 128;
          letters[r * cols + c] = filled > cell * cell * 0.45 ? 1 : 0;
        }
      }

      const ratio = devicePixelRatio || 1;
      canvas.width = cols * cell * ratio;
      canvas.height = rows * cell * ratio;
      canvas.style.width = `${cols * cell}px`;
      grid = { cell, cols, rows, letters, ratio };
    };

    const draw = (t) => {
      const { cell, cols, rows, letters, ratio } = grid;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, cols * cell, rows * cell);
      const radius = cell * 0.48;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (!letters[r * cols + c]) continue;
          // each dot has its own moment to appear: mostly chance, drifting from left to right
          const delay = (noise(c, r) * 0.65 + (c / cols) * 0.35) * (FADE_IN - DOT_FADE);
          const shown = ease(clamp01((t - delay) / DOT_FADE));
          if (!shown) continue;
          // where this cell is in the travelling cycle; the rows are offset into a chevron
          const phase = (((c - Math.abs(r - rows / 2) * 0.9) / 26 - t * 0.38) % 1 + 1) % 1;
          // each little group of cells changes colour now and then
          const pick = noise(c + Math.floor(t * 2 + noise(r, c) * 3) * 13, r);
          const color = COLORS[Math.floor(pick * COLORS.length)];

          ctx.save();
          ctx.translate(c * cell + cell / 2, r * cell + cell / 2);
          ctx.scale(radius * (0.25 + 0.75 * shown), radius * (0.25 + 0.75 * shown));   // grows from a speck
          ctx.globalAlpha = shown;
          ctx.lineWidth = 1.2 / radius;
          ctx.strokeStyle = RING;
          ctx.strokeRect(-0.92, -0.92, 1.84, 1.84);     // every cell keeps its outline

          // squares all the way: the bands differ in how big the square inside is
          const square = (half) => ctx.fillRect(-half, -half, half * 2, half * 2);
          ctx.fillStyle = color;
          if (phase < 0.3) {                           // full squares
            square(0.82);
            if (color === INDIGO) {                    // a lime slash inside the indigo ones
              ctx.strokeStyle = LIME;
              ctx.lineWidth = 2 / radius;
              ctx.beginPath();
              ctx.moveTo(-0.55, -0.55);
              ctx.lineTo(0.55, 0.55);
              ctx.stroke();
            }
          } else if (phase < 0.5) {                    // medium squares
            square(0.6);
          } else if (phase < 0.74) {                   // small squares
            square(0.4);
          } else {                                     // empty cells, with a tiny square left behind
            ctx.globalAlpha = 0.8 * shown;
            square(0.18);
          }
          ctx.restore();
        }
      }

      // indigo squares with a lime cross, jumping to new letter cells a few times a second
      const tick = Math.floor(t * 5);
      for (let n = 0; n < 40; n++) {
        const c = Math.floor(noise(n, tick) * cols);
        const r = Math.floor(noise(tick, n + 7) * rows);
        if (!letters[r * cols + c] || t < FADE_IN * 0.8) continue;   // the squares join once the word is in
        const x = c * cell + cell * 0.1, y = r * cell, w = cell * 0.8, h = cell * 1.15;
        ctx.fillStyle = INDIGO;
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = LIME;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x + w * 0.2, y + h * 0.2);
        ctx.lineTo(x + w * 0.8, y + h * 0.8);
        ctx.moveTo(x + w * 0.8, y + h * 0.2);
        ctx.lineTo(x + w * 0.2, y + h * 0.8);
        ctx.stroke();
      }
    };

    const loop = (now) => {
      draw((now - began) / 1000);
      frame = requestAnimationFrame(loop);
    };

    const rebuild = () => { if (grid) { build(); if (still) draw(FADE_IN); } };

    const start = () => {
      if (stopped) return;
      build();
      if (still) { draw(FADE_IN); return; }
      frame = requestAnimationFrame((now) => { began = now; loop(now); });
    };

    // the letters are measured from the heading font, so wait for it (but never for long)
    Promise.race([document.fonts.load('40px fuuld'), new Promise((done) => setTimeout(done, 1200))]).then(start, start);
    addEventListener('resize', rebuild);

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      removeEventListener('resize', rebuild);
    };
  }, [text]);

  return (
    <div className="grid-title">
      <h1 className="read-only">{text}</h1>
      <canvas ref={ref} width="0" height="0" aria-hidden="true" />
    </div>
  );
}
