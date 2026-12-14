'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

/* The book, opened inside its own mockup, with paper that bends as it turns.
   Every open-spread mockup has the book in exactly the same place, so one canvas draws the flat spread
   and then the turning sheet on top of it, cut into thin upright strips that each sit at their own angle.
   Files in <dir>/book: NN.webp the whole mockup, NN-l.webp and NN-r.webp the two pages with nothing around them. */

const W = 1600, H = 1200, SPINE = W / 2; // drawing units = the mockup picture
const PAGE = 660; // spine to the outer edge of a page
const TOP = 0.107 * H, BOTTOM = 0.905 * H; // the pages, top to bottom
const LEFT_EDGE = 112, RIGHT_EDGE = 1458; // and side to side
const STRIPS = 90;
const TURN_MS = 900;
const BEND = 1.15; // how far the outer edge trails behind the spine, in radians, at the middle of a turn
const EYE = 3800; // viewing distance: smaller means stronger perspective

const ease = (x) => 0.5 - Math.cos(Math.PI * x) / 2;

function drawSpread(ctx, left, right) {
  if (left === right) ctx.drawImage(left, 0, 0, W, H);
  else {
    ctx.drawImage(left, 0, 0, left.width / 2, left.height, 0, 0, SPINE, H);
    ctx.drawImage(right, right.width / 2, 0, right.width / 2, right.height, SPINE, 0, SPINE, H);
  }
}

/* One moment of a turn. p: 0 = the page lies on its own side, 1 = it lies on the other.
   way: 1 forwards (right page goes left), -1 backwards. front/back are the two sides of the sheet. */
function drawSheet(ctx, sheet, p, way, front, back) {
  const g = sheet.getContext('2d');
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, sheet.width, sheet.height);
  g.setTransform(sheet.width / W, 0, 0, sheet.height / H, 0, 0);

  const lift = Math.sin(Math.PI * p);
  const ds = SPINE / STRIPS;
  const angle = (s) => Math.min(Math.PI, Math.max(0, Math.PI * p - BEND * lift * (Math.min(s, PAGE) / PAGE - 0.35)));
  const strips = [];
  let x = 0, z = 0;
  for (let i = 0; i < STRIPS; i++) {
    const a = angle((i + 0.5) * ds);
    const x2 = x + Math.cos(a) * ds, z2 = z + Math.sin(a) * ds;
    strips.push({ i, a, x1: x, x2, z1: z, z2, z: (z + z2) / 2 });
    x = x2; z = z2;
  }
  // nearest strips last, so the curl covers itself the right way round
  strips.sort((m, n) => m.z - n.z);
  const px = sheet.width / W; // device pixels per drawing unit
  g.setTransform(1, 0, 0, sheet.height / H, 0, 0); // across, work in whole device pixels so strips meet exactly
  for (const { i, a, x1, x2, z1, z2 } of strips) {
    // each end is projected from its own depth, so neighbouring strips share an edge
    const from = Math.round((SPINE + way * x1 * (EYE / (EYE - z1))) * px);
    const to = Math.round((SPINE + way * x2 * (EYE / (EYE - z2))) * px);
    const left = Math.min(from, to), width = Math.abs(to - from);
    if (!width) continue;
    const scale = EYE / (EYE - (z1 + z2) / 2);
    const facing = Math.cos(a) >= 0;
    const img = facing ? front : back;
    // where this strip is on its page picture: distances run outwards from the spine
    const outwardsRight = facing === (way === 1);
    const sw = img.width / STRIPS;
    const sx = outwardsRight ? i * sw : img.width - (i + 1) * sw;
    g.drawImage(img, sx, 0, sw, img.height, left, (H - H * scale) / 2, width, H * scale);
    // light falls off as the paper stands up
    g.globalCompositeOperation = 'source-atop';
    g.fillStyle = `rgba(0,0,0,${(0.34 * Math.pow(Math.sin(a), 1.5)).toFixed(3)})`;
    g.fillRect(left, 0, width, H);
    g.globalCompositeOperation = 'source-over';
  }

  // the shadow the lifted page throws on the pages under it
  const edge = SPINE + way * x * (EYE / (EYE - z));
  const dir = way * (p < 0.5 ? 1 : -1);
  const shade = ctx.createLinearGradient(edge, 0, edge + dir * 140, 0);
  shade.addColorStop(0, `rgba(0,0,0,${(0.3 * lift).toFixed(3)})`);
  shade.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.beginPath();
  ctx.rect(LEFT_EDGE, TOP, RIGHT_EDGE - LEFT_EDGE, BOTTOM - TOP); // only on the book, never the backdrop
  ctx.clip();
  ctx.fillStyle = shade;
  ctx.fillRect(Math.min(edge, edge + dir * 140), TOP, 140, BOTTOM - TOP);
  ctx.restore();
  ctx.drawImage(sheet, 0, 0, W, H);
}

export default function BookViewer({ pages, dir, title }) {
  const [at, setAt] = useState(0); // what the caption shows; first and last are the closed book
  const box = useRef(null);
  const canvas = useRef(null);
  const sheet = useRef(null);
  const images = useRef(new Map()); // url -> decoded picture
  const loading = useRef(new Map());
  const rest = useRef(0); // the spread lying flat
  const wanted = useRef(0); // the latest page asked for, so quick clicks add up
  const turn = useRef(null); // { from, to, way, p, frame }
  const drag = useRef(null);
  const folder = `${dir}/book`;

  const files = useCallback((i) => {
    const id = pages[i].file.match(/\d+/)[0];
    const full = `${folder}/${id}.webp`;
    return pages[i].closed ? { full } : { full, l: `${folder}/${id}-l.webp`, r: `${folder}/${id}-r.webp` };
  }, [pages, folder]);

  // download and decode ahead of time, so nothing has to load while a page is moving
  const load = useCallback((url) => {
    if (!loading.current.has(url)) {
      const img = new Image();
      img.src = url;
      loading.current.set(url, img.decode().then(() => { images.current.set(url, img); }).catch(() => { loading.current.delete(url); }));
    }
    return loading.current.get(url);
  }, []);
  const loadPages = useCallback((...list) => Promise.all(list.filter((i) => pages[i]).flatMap((i) => Object.values(files(i))).map(load)), [pages, files, load]);
  const pic = useCallback((i, side = 'full') => images.current.get(files(i)[side]), [files]);

  const paint = useCallback(() => {
    const el = canvas.current;
    if (!el) return;
    const ctx = el.getContext('2d');
    ctx.setTransform(el.width / W, 0, 0, el.height / H, 0, 0);
    const t = turn.current;
    if (!t) {
      const img = pic(rest.current);
      if (img) ctx.drawImage(img, 0, 0, W, H);
      return;
    }
    const forwards = t.way === 1;
    const front = pic(t.from, forwards ? 'r' : 'l'), back = pic(t.to, forwards ? 'l' : 'r');
    if (!front || !back || !pic(t.from) || !pic(t.to)) return;
    drawSpread(ctx, pic(forwards ? t.from : t.to), pic(forwards ? t.to : t.from));
    drawSheet(ctx, sheet.current, t.p, t.way, front, back);
  }, [pic]);

  const settle = useCallback((i) => {
    if (turn.current) cancelAnimationFrame(turn.current.frame);
    turn.current = null;
    rest.current = i;
    paint();
  }, [paint]);

  // run the page from where it is to lying flat again (done = 1 turns it over, 0 lets it fall back)
  const run = useCallback((done) => {
    const t = turn.current;
    const start = performance.now(), p0 = t.p, span = Math.abs(done - p0);
    const tick = (now) => {
      if (turn.current !== t) return;
      const k = Math.min(1, (now - start) / Math.max(180, TURN_MS * span));
      t.p = p0 + (done - p0) * (p0 === 0 ? ease(k) : Math.sin((k * Math.PI) / 2));
      if (k < 1) { paint(); t.frame = requestAnimationFrame(tick); } else settle(done ? t.to : t.from);
    };
    t.frame = requestAnimationFrame(tick);
  }, [paint, settle]);

  const go = useCallback(async (to) => {
    if (to < 0 || to >= pages.length || to === wanted.current) return;
    const from = wanted.current;
    wanted.current = to;
    if (turn.current) settle(turn.current.to); // finish the page in the air at once
    setAt(to);
    await loadPages(from, to);
    if (wanted.current !== to || turn.current) return;
    const flat = pages[from].closed || pages[to].closed || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (flat) settle(to);
    else {
      turn.current = { from, to, way: to > from ? 1 : -1, p: 0 };
      run(1);
    }
    loadPages(to + 1, to - 1, to + 2);
  }, [pages, loadPages, settle, run]);
  const step = useCallback((by) => go(wanted.current + by), [go]);

  // size the canvas to its box, and draw the first picture
  useEffect(() => {
    sheet.current = document.createElement('canvas');
    const el = canvas.current;
    const size = () => {
      const width = Math.min(W, Math.round(el.clientWidth * Math.min(window.devicePixelRatio || 1, 2)));
      if (!width) return;
      el.width = width; el.height = Math.round((width * H) / W);
      sheet.current.width = el.width; sheet.current.height = el.height;
      paint();
    };
    const watch = new ResizeObserver(size);
    watch.observe(el);
    size();
    loadPages(rest.current).then(paint);
    loadPages(1, 2);
    return () => { watch.disconnect(); if (turn.current) cancelAnimationFrame(turn.current.frame); turn.current = null; };
  }, [paint, loadPages]);

  // arrow keys turn the pages while the book is on screen
  useEffect(() => {
    const key = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
      const r = box.current.getBoundingClientRect();
      if (r.bottom < 120 || r.top > window.innerHeight - 120) return;
      e.preventDefault();
      step(e.key === 'ArrowRight' ? 1 : -1);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [step]);

  // pull a page across with the mouse or a finger; a plain click turns it on its own
  const down = (e) => {
    if (e.button !== 0) return;
    const r = e.currentTarget.getBoundingClientRect();
    drag.current = { x: e.clientX, width: r.width, way: e.clientX - r.left > r.width / 2 ? 1 : -1, moved: false };
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch {}
  };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    const pulled = (d.x - e.clientX) * d.way;
    if (!d.moved) {
      if (Math.abs(d.x - e.clientX) < 6) return;
      d.moved = true;
      const from = wanted.current, to = from + d.way;
      if (turn.current) settle(turn.current.to);
      if (pulled > 0 && pages[to] && !pages[to].closed && !pages[from].closed && pic(to) && pic(to, 'l') && pic(from, 'r')) {
        turn.current = { from, to, way: d.way, p: 0 };
        d.sheet = turn.current;
      }
    }
    if (d.sheet && turn.current === d.sheet) { d.sheet.p = Math.min(0.999, Math.max(0.001, pulled / (d.width * 0.75))); paint(); }
  };
  const up = (e) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (d.sheet && turn.current === d.sheet) {
      const over = d.sheet.p > 0.3 && e.type !== 'pointercancel';
      if (over) { wanted.current = d.sheet.to; setAt(d.sheet.to); loadPages(d.sheet.to + 1, d.sheet.to - 1); }
      run(over ? 1 : 0);
    } else if (e.type !== 'pointercancel') {
      const now = wanted.current;
      if (pages[now].closed) step(now === 0 ? 1 : -1);
      else if (!d.moved) step(d.way);
      else if ((d.x - e.clientX) * d.way > 40) step(d.way); // swipes that could not be dragged, e.g. onto a cover
    }
  };

  const shown = pages[at];

  return (
    <section className="book" ref={box} aria-roledescription="book" aria-label={`${title}: page through the book`}>
      <canvas ref={canvas} className="book-stage" role="img" aria-label={`${shown.title}, ${shown.where}`}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />

      <div className="book-bar">
        <button type="button" onClick={() => step(-1)} disabled={at === 0} aria-label="Previous page">←</button>
        <div className="book-caption" aria-live="polite">
          <strong>{shown.title}</strong>
          <span>{shown.where}</span>
        </div>
        <button type="button" onClick={() => step(1)} disabled={at === pages.length - 1} aria-label="Next page">→</button>
      </div>
      <div className="book-marks">
        {pages.map((p, i) => (
          <button key={p.file} type="button" className={`${i === at ? 'on' : ''}${p.first ? ' first' : ''}`}
            onClick={() => go(i)} aria-label={`${p.title}, ${p.where}`} aria-current={i === at ? 'true' : undefined} />
        ))}
      </div>
      <p className="book-hint">{shown.closed && at === 0 ? 'Click the book to open it' : 'Drag or click a page, or use ← →'}</p>
    </section>
  );
}
