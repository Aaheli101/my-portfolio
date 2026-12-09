'use client';

import { useEffect, useRef } from 'react';

/* The background of the About me page: a grid of little glowing squares and rings that light up
   along slowly flowing paths. The look follows a Pinterest motion reference; it is drawn here
   from scratch in the site's colours. */

const CELL = 18;                                  // spacing of the grid
const COLORS = ['#cfff04', '#ff2e9a', '#5d00ff'];
const KINDS = 4;                                  // solid square, hollow square, small dot, ring
const SPRITE = CELL * 2;                          // room around each shape for its glow

const noise = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };

/* every shape and colour is drawn once, with its glow, and then only copied */
function makeSprites(ratio) {
  return COLORS.map((color) => Array.from({ length: KINDS }, (_, kind) => {
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = SPRITE * ratio;
    const g = sprite.getContext('2d');
    g.scale(ratio, ratio);
    g.translate(SPRITE / 2, SPRITE / 2);
    g.fillStyle = g.strokeStyle = g.shadowColor = color;
    g.shadowBlur = 6 * ratio;
    g.lineWidth = 1;           // fine lines
    g.beginPath();
    if (kind === 0) { g.rect(-2.5, -2.5, 5, 5); g.fill(); }
    else if (kind === 1) { g.rect(-4.5, -4.5, 9, 9); g.stroke(); g.fillRect(-0.75, -0.75, 1.5, 1.5); }
    else if (kind === 2) { g.rect(-1.25, -1.25, 2.5, 2.5); g.fill(); }
    else { g.arc(0, 0, 4, 0, Math.PI * 2); g.stroke(); }
    return sprite;
  }));
}

export default function GlowGrid() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let sprites, ratio, width, height, frame = 0, last = -1;

    const fit = () => {
      ratio = Math.min(devicePixelRatio || 1, 2);
      width = innerWidth;
      height = innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      sprites = makeSprites(ratio);
      last = -1;
      if (still) draw(0);
    };

    const draw = (t) => {
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);
      for (let r = 0; r * CELL < height + CELL; r++) {
        for (let c = 0; c * CELL < width + CELL; c++) {
          // a slowly flowing field; cells near its "zero lines" light up, which makes winding paths
          const u = c / 9, v = r / 9;
          const field = Math.sin(u * 1.3 + Math.sin(v * 0.9 + t * 0.5) * 1.8) + Math.sin(v * 1.1 - t * 0.35 + Math.sin(u * 0.7 + t * 0.3) * 1.6);
          const near = 1 - Math.abs(field) / 0.36;     // smaller = thinner paths
          const grain = noise(c, r);
          if (near <= 0 || grain < 0.12) continue;
          const mix = Math.sin(u * 0.5 + t * 0.2) + Math.sin(v * 0.6 - t * 0.25) + grain * 0.9;
          const color = mix > 0.9 ? 0 : mix > -0.4 ? 1 : 2;
          // shapes change now and then, each at its own pace
          const kind = Math.floor(noise(c + Math.floor(t * 1.5 + grain * 5) * 7, r) * KINDS);
          ctx.globalAlpha = Math.min(1, near * 1.25) * (0.35 + grain * 0.65);
          ctx.drawImage(sprites[color][kind], c * CELL - SPRITE / 2, r * CELL - SPRITE / 2, SPRITE, SPRITE);
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now) => {
      frame = requestAnimationFrame(loop);
      const step = Math.floor(now / 66);          // about 15 times a second is plenty
      if (step === last) return;
      last = step;
      draw((step * 66) / 1000);
    };

    fit();
    addEventListener('resize', fit);
    if (!still) frame = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(frame); removeEventListener('resize', fit); };
  }, []);

  return <canvas ref={ref} className="glow-grid" aria-hidden="true" />;
}
