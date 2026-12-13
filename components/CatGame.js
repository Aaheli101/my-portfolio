'use client';

import { useEffect, useRef } from 'react';

/* A little bitmap "dino jump" game: a cat runs along a line, jumps over knitting needles
   and reaches a ball of wool. Every sprite is built pixel by pixel and drawn on a small
   canvas that CSS scales up (image-rendering: pixelated). The START and JUMP buttons are
   styled as stepped, pixel-cornered buttons in the CSS. */

const W = 300;
const H = 88;
const GROUND = 76;        // y of the line
const CAT_X = 20;
const SPEED = 110;        // pixels per second
const GRAVITY = 760;
const JUMP = -260;

const COLORS = {
  '#': '#1d1d1d', g: '#8a8a8a', e: '#efefef', k: '#1d1d1d', p: '#555555',
  n: '#6b6b6b', N: '#c8c8c8', w: '#1d1d1d', o: '#9a9a9a', W: '#1d1d1d',
};

/* ---------- sprites ---------- */

/* the cat is built from rectangles and a few single pixels on a 28 x 17 grid */
const CAT_W = 28;
const CAT_H = 17;
const LEGS = {
  stand: [[6, 4], [9, 4], [15, 4], [18, 4]],
  runA: [[6, 4], [9, 2], [15, 2], [18, 4]],
  runB: [[6, 2], [9, 4], [15, 4], [18, 2]],
  air: [[4, 3], [7, 3], [16, 3], [19, 3]],
};
const TAILS = [
  [[4, 9], [3, 9], [2, 8], [2, 7], [2, 6], [3, 5]],
  [[4, 9], [3, 9], [2, 9], [1, 8], [1, 7], [1, 6]],
];
const catCache = {};
function cat(legs, tail, eyes) {
  const key = `${legs}|${tail}|${eyes}`;
  if (catCache[key]) return catCache[key];
  const g = Array.from({ length: CAT_H }, () => Array(CAT_W).fill('.'));
  const set = (c, r, ch) => { if (g[r] && c >= 0 && c < CAT_W) g[r][c] = ch; };
  const rect = (c0, r0, c1, r1, ch) => { for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) set(c, r, ch); };
  // tail
  TAILS[tail].forEach(([c, r], i) => set(c, r, i % 2 ? 'g' : '#'));
  // body, back stripes
  rect(5, 6, 19, 12, '#'); set(5, 6, '.'); set(5, 12, '.');
  [7, 10, 13, 16].forEach((c) => rect(c, 6, c, 8, 'g'));
  rect(6, 12, 18, 12, 'g'); rect(7, 12, 17, 12, '#');
  // legs
  LEGS[legs].forEach(([c, h]) => rect(c, 13, c + 1, 12 + h, '#'));
  // head and ears
  rect(18, 2, 25, 8, '#'); set(18, 8, '.'); set(25, 8, '.');
  set(18, 0, '#'); rect(18, 1, 20, 1, '#'); set(25, 0, '#'); rect(23, 1, 25, 1, '#');
  set(19, 1, 'p'); set(24, 1, 'p');
  set(21, 2, 'g'); set(22, 2, 'g'); set(21, 3, 'g'); set(22, 3, 'g');
  // eyes: open (lime with a pupil) or shut
  if (eyes === 'open') { set(20, 4, 'k'); set(21, 4, 'e'); set(23, 4, 'k'); set(24, 4, 'e'); set(20, 5, 'k'); set(21, 5, 'e'); set(23, 5, 'k'); set(24, 5, 'e'); }
  else { rect(20, 5, 21, 5, 'e'); rect(23, 5, 24, 5, 'e'); }
  // nose, mouth, whiskers
  set(21, 6, 'p'); set(22, 6, 'p'); set(21, 7, 'g'); set(22, 7, 'g');
  set(26, 5, 'g'); set(27, 4, 'g'); set(26, 6, 'g'); set(27, 7, 'g'); set(26, 7, 'g');
  return (catCache[key] = g.map((row) => row.join('')));
}

/* the ball of wool, drawn as a disc with diagonal strands */
const WOOL_R = 7;
const WOOL = Array.from({ length: WOOL_R * 2 + 1 }, (_, y) => {
  let row = '';
  for (let x = 0; x <= WOOL_R * 2; x++) {
    const d = Math.hypot(x - WOOL_R, y - WOOL_R);
    if (d > WOOL_R + 0.3) row += '.';
    else if (d > WOOL_R - 1) row += 'W';
    else row += (x + y) % 4 === 0 || (x - y + 40) % 5 === 0 ? 'o' : 'w';
  }
  return row;
});

/* a knitting needle stuck in a bit of wool: bright tip, violet shaft, wool at the foot */
const needle = (h) => ['..N..', ...Array(h - 3).fill('..n..'), '.www.', 'wowow'];

const HEART = ['.w.w.', 'wwwww', 'wwwww', '.www.', '..w..'];

/* ---------- the level ---------- */

/* [position along the way, needle height, how many side by side] */
const NEEDLES = [
  [120, 13, 1], [215, 15, 1], [310, 14, 2], [490, 16, 1], [580, 13, 1], [760, 15, 2],
  [850, 16, 1], [1030, 14, 1], [1210, 15, 2], [1300, 16, 1], [1480, 14, 1],
];
/* bats fly at head height between the needles: stay low and run under them, a jump runs into them */
const BATS = [400, 670, 940, 1120, 1390];
const BAT_TOP = GROUND - 27;
const BAT_W = 11;
const WOOL_AT = 1600;

const BAT = [
  ['n...n.n...n', 'nn..nnn..nn', 'nnnnnnnnnnn', '..nnpnpnn..', '...nnnnn...', '....n.n....'],
  ['....n.n....', '...nnnnn...', '..nnpnpnn..', 'nnnnnnnnnnn', 'nn.nnnnn.nn', 'n.........n'],
];
/* every bat comes with a second, higher one so there is no way over: the only way past is to stay on the ground */
const BAT_HEIGHTS = [0, 23];
const batY = (at, clock, lane) => BAT_TOP - BAT_HEIGHTS[lane] + Math.round(Math.sin(clock * 5 + at + lane * 2) * 2);
const STARS = Array.from({ length: 32 }, (_, i) => [(i * 97 + 31) % W, 14 + ((i * 53) % 44), i % 5 === 0 ? 2 : 1]);

function draw(ctx, rows, x, y) {
  const x0 = Math.round(x), y0 = Math.round(y);
  rows.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) {
      const c = row[i];
      if (c === '.') continue;
      ctx.fillStyle = COLORS[c];
      ctx.fillRect(x0 + i, y0 + j, 1, 1);
    }
  });
}

const HINT = 'Press START. JUMP over the needles with the button, space or ↑, but stay low when a bat flies by!';

export default function CatGame() {
  const canvasRef = useRef(null);
  const noteRef = useRef(null);
  const startRef = useRef(null);
  const api = useRef({});

  useEffect(() => {
    const canvas = canvasRef.current;
    const note = noteRef.current;
    const startLabel = startRef.current;
    const ctx = canvas.getContext('2d');

    let state = 'idle';            // idle | run | lost | won
    let scroll = 0;                // how far the world has moved
    let y = 0;                     // height above the line
    let vy = 0;
    let clock = 0;                 // real time, for blinking and tail wagging
    let steps = 0;
    let puffTimer = 0;
    let heartTimer = 0;
    let puffs = [];
    let hearts = [];
    let last = 0;
    let visible = true;
    let frame = 0;

    const say = (text) => { note.textContent = text; };
    const reset = () => { scroll = 0; y = 0; vy = 0; steps = 0; puffs = []; hearts = []; };
    const run = () => { reset(); state = 'run'; startLabel.textContent = 'RESTART'; say('Go, cat, go!'); };

    const jump = () => {
      if (state === 'idle' || state === 'lost' || state === 'won') run();
      if (y === 0) vy = JUMP;
    };
    api.current = { jump, start: run };

    const hits = () => {
      const catLeft = CAT_X + 7, catRight = CAT_X + 24, feet = GROUND - y, head = feet - CAT_H;
      const needle = NEEDLES.some(([at, h, n]) => {
        const left = at - scroll + CAT_X + 1;
        const right = left + n * 6 - 3;
        return catRight - 2 > left && catLeft < right && feet > GROUND - h + 1;
      });
      if (needle) return 'needle';
      const bat = BATS.some((at) => {
        const left = at - scroll + CAT_X + 1;
        return catRight > left && catLeft < left + BAT_W + 2
          && BAT_HEIGHTS.some((_, lane) => head < batY(at, clock, lane) + 6 && feet > batY(at, clock, lane));
      });
      return bat ? 'bat' : null;
    };

    const update = (dt) => {
      clock += dt;
      puffs.forEach((p) => { p.age += dt; p.x -= (state === 'run' ? SPEED : 0) * dt; });
      puffs = puffs.filter((p) => p.age < 0.4);
      hearts.forEach((h) => { h.age += dt; h.y -= 18 * dt; });
      hearts = hearts.filter((h) => h.age < 1.4);
      if (state === 'won') {
        heartTimer -= dt;
        if (heartTimer <= 0) { heartTimer = 0.22; hearts.push({ x: CAT_X + 8 + Math.random() * 16, y: GROUND - 30, age: 0 }); }
      }
      if (state !== 'run') return;
      scroll += SPEED * dt;
      steps += dt * 11;
      if (y > 0 || vy < 0) {
        vy += GRAVITY * dt;
        y = Math.max(0, y - vy * dt);
        if (y === 0) vy = 0;
      } else {
        puffTimer -= dt;
        if (puffTimer <= 0) { puffTimer = 0.1; puffs.push({ x: CAT_X + 6, y: GROUND - 2, age: 0 }); }
      }
      const hit = hits();
      if (hit) { state = 'lost'; say(hit === 'bat' ? 'A bat got you! Stay low when one flies by. Press RESTART' : 'Oops! The needle got you. Press RESTART to try again'); }
      else if (WOOL_AT - scroll <= 24) { state = 'won'; y = 0; heartTimer = 0; say('You got the wool! Press RESTART to play again :]'); }
    };

    const render = () => {
      ctx.clearRect(0, 0, W, H);

      // night sky: slow twinkling stars and a moon
      STARS.forEach(([sx, sy, s], i) => {
        const x = (((sx - scroll * 0.12) % W) + W) % W;
        ctx.fillStyle = (Math.floor(clock * 2 + i) % 4 === 0) ? '#555' : '#9a9a9a';
        ctx.fillRect(Math.round(x), sy, s, s);
      });
      ctx.fillStyle = '#1d1d1d';
      for (let r = -4; r <= 4; r++) { const half = Math.round(Math.sqrt(25 - r * r)); ctx.fillRect(W - 40 - half, 24 + r, half * 2, 1); }
      ctx.fillStyle = '#9a9a9a'; ctx.fillRect(W - 42, 22, 2, 2); ctx.fillRect(W - 37, 26, 2, 1);

      // progress bar: a dotted track, a lime trail, the cat's head and the wool
      const track0 = 12, track1 = W - 16;
      const done = Math.min(1, scroll / (WOOL_AT - 24));
      for (let x = track0; x < track1; x += 3) { ctx.fillStyle = x < track0 + (track1 - track0) * done ? '#1d1d1d' : '#cfcfcf'; ctx.fillRect(x, 5, 2, 1); }
      const px = track0 + (track1 - track0) * done;
      ctx.fillStyle = '#1d1d1d'; ctx.fillRect(Math.round(px) - 1, 2, 4, 4);
      ctx.fillStyle = '#efefef'; ctx.fillRect(Math.round(px) + 1, 3, 1, 1);
      draw(ctx, ['.ww.', 'wwww', 'wwww', '.ww.'], track1 + 3, 2);

      // the line, with grass above it and little dashes below, all moving with the world
      ctx.fillStyle = '#1d1d1d';
      ctx.fillRect(0, GROUND, W, 1);
      for (let i = 0; i < 60; i++) {
        const x = ((i * 47 + 9 - scroll) % 480 + 480) % 480 - 60;
        if (x < 0 || x > W) continue;
        if (i % 3 === 0) { ctx.fillStyle = '#1d1d1d'; ctx.fillRect(Math.round(x), GROUND - 2, 1, 2); ctx.fillRect(Math.round(x) + 2, GROUND - 3, 1, 3); ctx.fillRect(Math.round(x) + 4, GROUND - 1, 1, 1); }
        else if (i % 7 === 1) { ctx.fillStyle = '#555555'; ctx.fillRect(Math.round(x), GROUND - 4, 2, 2); ctx.fillStyle = '#1d1d1d'; ctx.fillRect(Math.round(x), GROUND - 2, 1, 2); }
      }

      // needles
      NEEDLES.forEach(([at, h, n]) => {
        const x = at - scroll + CAT_X;
        if (x < -30 || x > W) return;
        for (let k = 0; k < n; k++) draw(ctx, needle(h - k), x + k * 6, GROUND - (h - k));
      });

      // bats, flapping and bobbing
      BATS.forEach((at) => {
        const x = at - scroll + CAT_X;
        if (x < -20 || x > W) return;
        BAT_HEIGHTS.forEach((_, lane) => draw(ctx, BAT[Math.floor(clock * 6 + at + lane) % 2], x + lane * 4, batY(at, clock, lane)));
      });

      // wool with its loose thread
      const wx = WOOL_AT - scroll + CAT_X;
      if (wx < W + 40) {
        draw(ctx, WOOL, wx, GROUND - WOOL.length);
        ctx.fillStyle = '#555555';
        for (let i = 1; i < 26; i++) ctx.fillRect(Math.round(wx - i), GROUND - 1 - (Math.sin(i / 2.2) > 0.4 ? 1 : 0), 1, 1);
      }

      // dust puffs
      puffs.forEach((p) => { ctx.fillStyle = p.age < 0.2 ? '#9a9a9a' : '#555'; const s = p.age < 0.2 ? 2 : 1; ctx.fillRect(Math.round(p.x), Math.round(p.y - p.age * 8), s, s); });

      // the cat
      const eyes = state === 'lost' || (state === 'idle' || state === 'won' ? false : false) || (clock % 3.2 < 0.14) ? 'shut' : 'open';
      const legs = y > 0 || (state === 'run' && vy !== 0) ? 'air' : state === 'run' ? (Math.floor(steps) % 2 ? 'runA' : 'runB') : 'stand';
      const tail = Math.floor(clock * (state === 'run' ? 6 : 2.5)) % 2;
      draw(ctx, cat(legs, tail, eyes), CAT_X, GROUND - CAT_H - y);

      // hearts when she wins
      hearts.forEach((h) => { if (h.age < 1.1 || Math.floor(h.age * 12) % 2) draw(ctx, HEART, h.x, h.y); });
    };

    const loop = (now) => {
      frame = requestAnimationFrame(loop);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!visible) return;
      update(dt);
      render();
    };
    frame = requestAnimationFrame((now) => { last = now; loop(now); });

    const onKey = (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') { e.preventDefault(); if (!e.repeat) jump(); }
    };
    const onPointer = (e) => { e.preventDefault(); canvas.focus({ preventScroll: true }); jump(); };
    canvas.addEventListener('keydown', onKey);
    canvas.addEventListener('pointerdown', onPointer);

    // no need to keep running while it is off screen
    const watcher = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    watcher.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      canvas.removeEventListener('keydown', onKey);
      canvas.removeEventListener('pointerdown', onPointer);
    };
  }, []);

  return (
    <div className="cat-game">
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        tabIndex={0}
        aria-label="Cat game: help the cat jump over the knitting needles to reach the ball of wool. Press space or the up arrow to jump."
      />
      <div className="cat-bar">
        <button
          type="button"
          className="px-btn px-start"
          ref={startRef}
          onClick={() => { api.current.start(); canvasRef.current.focus({ preventScroll: true }); }}
        >START</button>
        <button
          type="button"
          className="px-btn px-jump"
          tabIndex={-1}
          onPointerDown={(e) => { e.preventDefault(); api.current.jump(); }}
        >JUMP ▲</button>
        <p ref={noteRef} className="cat-note">{HINT}</p>
      </div>
    </div>
  );
}

