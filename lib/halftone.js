import { animate, prefersCalm } from './canvas';
import { SHADES } from './shades';

/* start screen: drifting multicolour dot field */
export function startHalftone(halftone) {
  const calm = prefersCalm();
  return animate(halftone, ({ ctx, w, h }, now) => {
    if (scrollY > innerHeight) return; // fully covered by the portfolio
    const t = calm ? 0 : now / 4000;
    const gap = 7;
    ctx.clearRect(0, 0, w, h);
    for (let y = gap / 2; y < h; y += gap) {
      for (let x = gap / 2; x < w; x += gap) {
        const u = x / 110, v = y / 110;
        const n = Math.sin(u + Math.sin(v * 0.8 + t)) + Math.sin(v * 1.1 - t * 0.7 + Math.sin(u * 0.6)) + Math.sin((u + v) * 0.6 + t * 0.5);
        const lit = Math.max(0, Math.min(1, n * 1.6 + 0.4));
        // colour runs diagonally across the panel and slowly ripples
        const mix = (x / w + y / h) / 2 + 0.22 * Math.sin(u * 0.7 - t) + 0.14 * Math.sin(v * 0.9 + t * 0.8);
        ctx.fillStyle = SHADES[Math.round(Math.max(0, Math.min(1, mix)) * 63)];
        ctx.globalAlpha = 0.22 + lit * 0.76;
        const s = 1.4 + lit * 2.4;
        ctx.fillRect(x - s / 2, y - s / 2, s, s);
      }
    }
    ctx.globalAlpha = 1;
  });
}
