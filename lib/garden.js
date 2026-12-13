import { prefersCalm } from './canvas';

/* footer background: tiny black ASCII flowers and leaves that bloom over and over while in view */
const CELL_W = 5, CELL_H = 8;
const HOLD = 2.5; // seconds the flowers stay open before growing again

// little motifs, five characters wide; "o" marks the middle a flower opens from
const FLOWERS = [
  ['  @  ', ' @o@ ', '  @  ', '  |/ ', ' \\|  '],
  [' \\|/ ', ' -o- ', ' /|\\ ', ' \\|  ', '  |/ '],
  [' .*. ', ' *o* ', " '*' ", '  |/ ', ' \\|  '],
  [' _ _ ', '(_o_)', ' (_) ', '  |  ', ' \\|/ '],
];
const LEAVES = [
  ['     ', ' \\ / ', ' \\|/ ', ' ~|~ ', '  |  '],
  ['  ,  ', ' (\\  ', '  \\) ', ' (/  ', '  /  '],
];

/* the same "random" numbers every time, so the garden does not change on resize */
const chance = (n) => {
  const v = Math.sin(n * 127.1) * 43758.5453;
  return v - Math.floor(v);
};

/* every character of the background, with the moments it appears and changes */
function plant(cols, rows) {
  const cells = [];
  // motifs sit in a tight, staggered pattern: flowers and leaves taking turns
  for (let line = 0, y = 0; y < rows; line++, y += 5) {
    for (let i = 0, x = line % 2 ? -3 : 0; x < cols; i++, x += 6) {
      const seed = line * 97 + i;
      const flower = (i + line) % 2 === 0;
      const set = flower ? FLOWERS : LEAVES;
      const motif = set[Math.floor(chance(seed + 1) * set.length)];
      const start = chance(seed + 50) * 1.6 + (line % 3) * 0.15; // seconds
      const shift = Math.round(chance(seed + 9) - 0.5);

      motif.forEach((text, dy) => [...text].forEach((ch, dx) => {
        if (ch === ' ') return;
        const col = x + dx, row = y + dy + shift;
        const grow = start + (4 - dy) * 0.14; // from the bottom up
        if (ch === 'o') cells.push({ col, row, stages: [[grow, '.'], [grow + 0.25, 'o'], [grow + 0.5, '@']] });
        else if (flower && dy < 3) cells.push({ col, row, stages: [[start + 0.9 + Math.abs(dx - 2) * 0.16, ch]] });
        else cells.push({ col, row, stages: [[grow, ch]] });
      }));
    }
  }
  return cells;
}
export function startGarden(canvas) {
  const calm = prefersCalm();
  const ctx = canvas.getContext('2d');
  let cells = [], width = 0, height = 0, end = 0, frameId = 0, started = null, visible = false;

  function draw(t) {
    ctx.clearRect(0, 0, width, height);
    for (const { col, row, stages } of cells) {
      let ch = null;
      for (const [at, next] of stages) if (t >= at) ch = next;
      if (!ch) continue;
      const x = (col + 0.5) * CELL_W, y = (row + 0.5) * CELL_H;
      ctx.fillText(ch, x, y);
      ctx.strokeText(ch, x, y);
    }
  }

  function play() {
    cancelAnimationFrame(frameId);
    started = null;
    const step = (now) => {
      started ??= now;
      const t = (now - started) / 1000;
      draw(t % (end + HOLD)); // grow, bloom, rest, then start over
      frameId = requestAnimationFrame(step);
    };
    frameId = requestAnimationFrame(step);
  }

  const resize = new ResizeObserver(() => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = 'bold 8px Consolas, "Courier New", monospace';
    ctx.fillStyle = ctx.strokeStyle = '#efefef';
    ctx.lineWidth = 0.2; // a thin outline round each character; raise it for a darker black
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    cells = plant(Math.ceil(width / CELL_W), Math.ceil(height / CELL_H));
    end = Math.max(0, ...cells.flatMap((c) => c.stages.map(([at]) => at)));
    if (calm) draw(end);
    else if (visible) play();
  });
  resize.observe(canvas);

  // bloom when it comes into view; fold up again once it is fully gone
  const seen = new IntersectionObserver(([e]) => {
    if (calm) return;
    if (!visible && e.intersectionRatio >= 0.3) { visible = true; play(); }
    else if (!e.isIntersecting) { visible = false; cancelAnimationFrame(frameId); draw(-1); }
  }, { threshold: [0, 0.3] });
  seen.observe(canvas);

  return () => {
    cancelAnimationFrame(frameId);
    resize.disconnect();
    seen.disconnect();
  };
}
