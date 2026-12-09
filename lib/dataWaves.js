import { animate, prefersCalm } from './canvas';

/* footer background: streams of tiny black "tech data" flowing in waves across the lime */
const CELL_W = 5, CELL_H = 8;
const SWELL = 1.2, LENGTH = 40; // wave height in rows, wave length in characters

// each stream: [height of the line (0 top, 1 bottom), how fast the wave rolls,
//               characters per second the data moves (negative = leftwards), text]
const STREAMS = [
  [0.18, 0.9, 9, '01101001 0x3FA9 //sync >> 200 OK {id:42} 11001010 :: load=87% <data/> '],
  [0.5, 1.2, -12, '</> 10010110 [ping 24ms] 0xC0DE ++ fn() => true ## 01011100 % 99.9 | '],
  [0.82, 1.5, 7, '$ run build.. 00111010 0x7E10 && node_04 :: 110101 ~/data > [####--] '],
];

export function startDataWaves(canvas) {
  const calm = prefersCalm();

  return animate(canvas, ({ ctx, w, h }, now) => {
    const t = calm ? 0 : now / 1000;
    const cols = Math.ceil(w / CELL_W), rows = Math.ceil(h / CELL_H);
    ctx.clearRect(0, 0, w, h);
    ctx.font = 'bold 8px Consolas, "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#000';

    STREAMS.forEach(([level, roll, flow, text], i) => {
      const shift = Math.floor(t * flow);
      for (let col = 0; col < cols; col++) {
        const row = Math.round(level * rows + Math.sin((col / LENGTH) * Math.PI * 2 - t * roll + i * 0.9) * SWELL);
        const k = ((col - shift) % text.length + text.length) % text.length;
        ctx.fillText(text[k], (col + 0.5) * CELL_W, (row + 0.5) * CELL_H);
        // loose bits trailing under the stream
        const bit = col - shift + i * 5;
        if (((bit % 9) + 9) % 9 === 0) ctx.fillText(((bit % 2) + 2) % 2 ? '1' : '0', (col + 0.5) * CELL_W, (row + 2.5) * CELL_H);
      }
    });
  });
}
