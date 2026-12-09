import { animate, prefersCalm } from './canvas';
import { createRippleSound } from './rippleSound';
import { SHADES } from './shades';

/* interactive boxes: a butterfly koi swimming through the grid */
export function startKoi(boxes) {
  const calm = prefersCalm();
  let GAP = 14, MAX = 11.5; const MIN = 2; // spacing, biggest, smallest (finer dots on phones, set per frame below)
  let pointer = null;
  let ripples = []; // one for each recent click: where and when
  const RINGS = 3, LIFE = 1800; // rings per click, and how long each lasts (ms)

  function track(e) {
    const r = boxes.getBoundingClientRect();
    pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  boxes.addEventListener('pointermove', track);
  boxes.addEventListener('pointerdown', track);
  const leave = () => { pointer = null; };
  boxes.addEventListener('pointerleave', leave);
  const echo = createRippleSound();
  const splash = (e) => {
    echo();
    const r = boxes.getBoundingClientRect();
    ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, born: performance.now() });
  };
  boxes.addEventListener('pointerdown', splash);

  // The koi is a spine of joints that trail behind the head, so every turn bends through the body.
  // Shapes are given as [place along the fish (0 nose, 1 tail tip), sideways offset], in fish lengths.
  const JOINTS = 28, BEND = 0.17; // most one joint can bend against the next
  const BODY = [[0, 0.034], [0.07, 0.066], [0.2, 0.084], [0.36, 0.074], [0.52, 0.05], [0.66, 0.026], [0.74, 0.017]];
  const pair = (shape) => [shape, shape.map(([s, o]) => [s, -o])];
  const FINS = [
    ...pair([[0.17, 0.06], [0.2, 0.15], [0.27, 0.215], [0.34, 0.22], [0.35, 0.17], [0.3, 0.1], [0.25, 0.065]]), // front
    ...pair([[0.44, 0.045], [0.5, 0.11], [0.57, 0.115], [0.54, 0.06], [0.51, 0.035]]),                          // rear
    // long forked tail
    [[0.7, 0.018], [0.8, 0.06], [0.9, 0.12], [1, 0.145], [0.94, 0.07], [0.86, 0.008],
     [0.93, -0.05], [0.99, -0.12], [0.89, -0.11], [0.8, -0.058], [0.7, -0.018]],
  ];

  const koi = { x: null, y: 0, heading: 0, turning: 0, speed: 2, beat: 0, last: 0, spine: [] };

  /* Distance from a point to the line a→b, plus how far along it the closest spot is */
  function toLine(x, y, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay;
    const f = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    return [Math.hypot(x - ax - dx * f, y - ay - dy * f), f];
  }

  /* 0 inside a polygon, otherwise the distance to its edge */
  function toShape(x, y, points) {
    let inside = false, best = Infinity;
    for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
      const [ax, ay] = points[i], [bx, by] = points[j];
      if ((ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
      best = Math.min(best, toLine(x, y, ax, ay, bx, by)[0]);
    }
    return inside ? 0 : best;
  }

  function widthAt(s) {
    const k = BODY.findIndex((b) => b[0] >= s);
    if (k <= 0) return BODY[k === 0 ? 0 : BODY.length - 1][1];
    const [from, to] = [BODY[k - 1], BODY[k]];
    return from[1] + (to[1] - from[1]) * (s - from[0]) / (to[0] - from[0]);
  }

  /* Swim one step towards the target */
  function swim(target, length, step) {
    const seg = length / (JOINTS - 1);
    if (koi.x === null) {
      Object.assign(koi, { x: target.x, y: target.y });
      // start in a gentle curve
      koi.spine = [{ x: koi.x, y: koi.y, a: 0 }];
      for (let i = 1; i < JOINTS; i++) {
        const prev = koi.spine[i - 1], a = i * 0.06;
        koi.spine.push({ x: prev.x - seg * Math.cos(a), y: prev.y - seg * Math.sin(a), a });
      }
    }
    const dx = target.x - koi.x, dy = target.y - koi.y, far = Math.hypot(dx, dy);
    const off = Math.atan2(Math.sin(Math.atan2(dy, dx) - koi.heading), Math.cos(Math.atan2(dy, dx) - koi.heading));
    const quick = pointer ? 1.5 : 1; // livelier when chasing the cursor, unhurried on its own
    // ease into and out of turns; close to the target it glides past in a wide loop
    const want = quick * Math.max(-0.045, Math.min(0.045, off * 0.06)) * Math.min(1, far / (length * 0.2));
    koi.turning += (want - koi.turning) * Math.min(1, 0.07 * quick * quick * step);
    // slows down to come around, so it doesn't swing out of the strip
    const pace = quick * Math.max(1.6, Math.min(4, far * 0.016)) * (1 - 0.55 * Math.min(1, Math.abs(off) / 2));
    koi.speed += (pace - koi.speed) * Math.min(1, 0.06 * quick * quick * step);
    koi.heading += koi.turning * step;
    koi.x += Math.cos(koi.heading) * koi.speed * step;
    koi.y += Math.sin(koi.heading) * koi.speed * step;
    koi.beat += (0.04 + koi.speed * 0.016) * step;

    Object.assign(koi.spine[0], { x: koi.x, y: koi.y, a: koi.heading });
    for (let i = 1; i < JOINTS; i++) {
      const prev = koi.spine[i - 1], joint = koi.spine[i];
      const a = Math.atan2(prev.y - joint.y, prev.x - joint.x);
      const bend = Math.atan2(Math.sin(a - prev.a), Math.cos(a - prev.a));
      joint.a = prev.a + Math.max(-BEND, Math.min(BEND, bend));
      joint.x = prev.x - seg * Math.cos(joint.a);
      joint.y = prev.y - seg * Math.sin(joint.a);
    }
  }

  const stop = animate(boxes, ({ ctx, w, h }, now) => {
    const step = Math.max(0, Math.min(3, (now - koi.last) / 16.7)); // 1 = one frame at 60fps
    koi.last = Math.max(koi.last, now);
    GAP = w < 560 ? 10 : 14; MAX = w < 560 ? 8.5 : 11.5;
    const length = Math.min(w * 0.55, h * 0.8) * (w < 560 ? 0.85 : 1); // smaller fish (and ripples) on phones
    // with no cursor over the grid, the koi wanders slowly by itself
    const t = now / 5200;
    const target = pointer || { x: w * (0.5 + 0.3 * Math.sin(t)), y: h * (0.5 + 0.18 * Math.sin(t * 1.7)) };
    if (!calm || pointer || koi.x === null) swim(target, length, calm && koi.x === null ? 0 : step);

    // add the side-to-side ripple, which grows towards the tail
    const wave = koi.spine.map((joint, i) => {
      const s = i / (JOINTS - 1);
      const sway = calm ? 0 : Math.sin(koi.beat - s * 5.5) * s * s * length * 0.05;
      return { x: joint.x - Math.sin(joint.a) * sway, y: joint.y + Math.cos(joint.a) * sway, a: joint.a };
    });
    const place = ([s, o]) => {
      const k = Math.min(JOINTS - 2, Math.floor(s * (JOINTS - 1))), f = s * (JOINTS - 1) - k;
      const a = wave[k], b = wave[k + 1];
      return [a.x + (b.x - a.x) * f - Math.sin(a.a) * o * length, a.y + (b.y - a.y) * f + Math.cos(a.a) * o * length];
    };
    const body = wave.slice(0, Math.floor(0.74 * (JOINTS - 1)) + 1)
      .map((joint, i) => ({ ...joint, r: widthAt(i / (JOINTS - 1)) * length }));
    const fins = FINS.map((fin) => fin.map(place));
    const eyes = [place([0.075, -0.034])]; // one eye, as in the reference photo

    const xs = [...body.map((p) => p.x), ...fins.flat().map((p) => p[0])];
    const ys = [...body.map((p) => p.y), ...fins.flat().map((p) => p[1])];
    const pad = length * 0.1;
    const box = [Math.min(...xs) - pad, Math.max(...xs) + pad, Math.min(...ys) - pad, Math.max(...ys) + pad];

    /* 1 = solid body, a bit less on the thin fins, fading out just past the edge */
    function strength(x, y) {
      if (x < box[0] || x > box[1] || y < box[2] || y > box[3]) return 0;
      if (eyes.some(([ex, ey]) => Math.hypot(x - ex, y - ey) < GAP * 0.65)) return 0;
      let out = Infinity;
      for (let i = 1; i < body.length; i++) {
        const [d, f] = toLine(x, y, body[i - 1].x, body[i - 1].y, body[i].x, body[i].y);
        out = Math.min(out, d - (body[i - 1].r + (body[i].r - body[i - 1].r) * f));
      }
      if (out <= 0) return 1;
      let near = Math.max(0, 1 - out / (GAP * 1.2));
      for (const fin of fins) near = Math.max(near, 0.66 * Math.max(0, 1 - toShape(x, y, fin) / (GAP * 0.9)));
      return near;
    }

    ctx.clearRect(0, 0, w, h);

    // rings spreading from each click: where each one is now and how strong
    ripples = ripples.filter((ripple) => now - ripple.born < LIFE + RINGS * 220);
    const rings = [];
    for (const { x, y, born } of ripples) {
      for (let ring = 0; ring < RINGS; ring++) {
        const age = (now - born - ring * 220) / LIFE;
        if (age <= 0 || age >= 1) continue;
        const radius = 6 + (1 - (1 - age) ** 2) * length * 0.55; // fast at first, then slower
        rings.push({ x, y, radius, power: (1 - age) * (1 - ring * 0.25) });
      }
    }
    /* how much the ripples lift the dot at (x, y): 0 none, 1 fully */
    const lift = (x, y) => rings.reduce((most, ring) => {
      const off = Math.abs(Math.hypot(x - ring.x, y - ring.y) - ring.radius);
      return Math.max(most, ring.power * Math.max(0, 1 - off / (GAP * 0.8)));
    }, 0);
    const cols = Math.floor(w / GAP), rows = Math.floor(h / GAP);
    const ox = (w - (cols - 1) * GAP) / 2, oy = (h - (rows - 1) * GAP) / 2;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const x = ox + i * GAP, y = oy + j * GAP;
        const fish = strength(x, y);
        // the ripples are made of the same dots; the koi's own boxes are left alone
        const wet = fish > 0.02 ? 0 : lift(x, y);
        const s = MIN + (MAX - MIN) * Math.pow(fish, 1.6) + 5.5 * wet;
        // same indigo → fuchsia → lime blend as the start screen
        const mix = (x / w + y / h) / 2 + 0.16 * Math.sin(x / 180 - t * 2) + 0.1 * Math.sin(y / 120 + t * 1.6);
        ctx.fillStyle = SHADES[Math.round(Math.max(0, Math.min(1, mix)) * 63)];
        ctx.fillRect(x - s / 2, y - s / 2, s, s);
      }
    }
  });

  return () => {
    stop();
    boxes.removeEventListener('pointermove', track);
    boxes.removeEventListener('pointerdown', track);
    boxes.removeEventListener('pointerleave', leave);
    boxes.removeEventListener('pointerdown', splash);
  };
}
