import { animate, prefersCalm } from './canvas';

/* footer background: tiny black ASCII sea waves rolling across the lime */
const CELL_W = 5, CELL_H = 8;

// back to front: [height of the water line (0 top, 1 bottom), swell height in rows,
//                 wave length in characters, speed]
const SWELLS = [
  [0.18, 1.1, 40, 0.9],
  [0.5, 1.2, 40, 1.2],
  [0.82, 1.1, 40, 1.5],
];

export function startWaves(canvas) {
  const calm = prefersCalm();

  return animate(canvas, ({ ctx, w, h }, now) => {
    const t = calm ? 0 : now / 1000;
    const cols = Math.ceil(w / CELL_W), rows = Math.ceil(h / CELL_H);
    ctx.clearRect(0, 0, w, h);
    ctx.font = 'bold 8px Consolas, "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#000';
    const put = (ch, col, row) => ctx.fillText(ch, (col + 0.5) * CELL_W, (row + 0.5) * CELL_H);

    SWELLS.forEach(([level, swell, length, speed], i) => {
      // the water line in rows, at any column
      const surface = (col) => {
        const a = (col / length) * Math.PI * 2 - t * speed + i * 0.9;
        return level * rows + Math.sin(a) * swell;
      };
      for (let col = 0; col < cols; col++) {
        const y = surface(col), row = Math.round(y);
        const slope = surface(col + 1) - surface(col - 1);
        // foam on the crests, slanted strokes on the sides, ripples in the troughs
        const crest = y < level * rows - swell * 0.8;
        put(crest ? (col % 3 === 0 ? '@' : '^') : slope < -0.35 ? '/' : slope > 0.35 ? '\\' : '~', col, row);
        // a little spray under each water line, drifting with it
        const drift = col - Math.floor(t * speed * 4);
        if ((((drift % 7) + 7) % 7) === 0) put('.', col, row + 2);
        else if ((((drift % 11) + 11) % 11) === 5) put('-', col, row + 1);
      }
    });
  });
}
