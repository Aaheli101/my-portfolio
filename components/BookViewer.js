'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

/* The book, opened inside its own mockup, with paper that bends as it turns.
   Every open-spread mockup has the book in exactly the same place, so one canvas draws the flat spread
   and then the turning sheet on top of it, cut into thin upright strips that each sit at their own angle.
   Files in <dir>/book: NN.webp the whole mockup, NN-l.webp and NN-r.webp the two pages with nothing around them. */

const W = 1600, H = 1200, SPINE = W / 2; // drawing units = the mockup picture
const PAGE = 660; // spine to the outer edge of a sheet of paper
// the part of the picture that is shown: the backdrop is trimmed so the book appears larger
const VIEW = { x: 80, y: 85, w: 1440, h: 1050 };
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
  g.imageSmoothingQuality = 'high';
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

  ctx.drawImage(sheet, 0, 0, W, H);
}

export default function BookViewer({ pages, dir, title }) {
  const [at, setAt] = useState(0); // the spread the caption shows; 0 is the contents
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
    return { full: `${folder}/${id}.webp`, l: `${folder}/${id}-l.webp`, r: `${folder}/${id}-r.webp` };
  }, [pages, folder]);

  // download and unpack ahead of time into bitmaps, so nothing has to be decoded while a page is moving
  const load = useCallback((url) => {
    if (!loading.current.has(url)) {
      const job = fetch(url)
        .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(url))))
        .then(createImageBitmap)
        .then((bitmap) => {
          if (loading.current.get(url) === job) images.current.set(url, bitmap);
          else bitmap.close(); // let go of while it was loading
        })
        .catch(() => { loading.current.delete(url); });
      loading.current.set(url, job);
    }
    return loading.current.get(url);
  }, []);
  const loadPages = useCallback((...list) => Promise.all(list.filter((i) => pages[i]).flatMap((i) => Object.values(files(i))).map(load)), [pages, files, load]);
  const pic = useCallback((i, side = 'full') => images.current.get(files(i)[side]), [files]);

  const paint = useCallback(() => {
    const el = canvas.current;
    if (!el) return;
    const ctx = el.getContext('2d');
    const k = el.width / VIEW.w;
    ctx.setTransform(k, 0, 0, k, -VIEW.x * k, -VIEW.y * k);
    ctx.imageSmoothingQuality = 'high';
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

  // past the last spread, the next page is the contents again
  const after = useCallback((i, by) => (by > 0 && i === pages.length - 1 ? 0 : i + by), [pages]);
  // way: which side the sheet comes from (1 forwards, -1 backwards)
  const go = useCallback(async (to, way = to > wanted.current ? 1 : -1) => {
    if (to < 0 || to >= pages.length || to === wanted.current) return;
    const from = wanted.current;
    wanted.current = to;
    if (turn.current) settle(turn.current.to); // finish the page in the air at once
    setAt(to);
    await loadPages(from, to);
    if (wanted.current !== to || turn.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) settle(to);
    else {
      turn.current = { from, to, way, p: 0 };
      run(1);
    }
    // these pictures are large, so let go of the ones far from where the reader is
    const near = new Set([from, to - 1, to, after(to, 1), to + 2].filter((i) => pages[i]).flatMap((i) => Object.values(files(i))));
    for (const url of loading.current.keys()) if (!near.has(url)) { loading.current.delete(url); images.current.get(url)?.close(); images.current.delete(url); }
    loadPages(after(to, 1), to - 1, to + 2);
  }, [pages, files, loadPages, settle, run, after]);
  const step = useCallback((by) => go(after(wanted.current, by), by), [go, after]);

  // size the canvas to its box, and draw the first picture
  useEffect(() => {
    sheet.current = document.createElement('canvas');
    const el = canvas.current;
    const size = () => {
      // one canvas pixel per screen pixel, up to what the pictures hold (1.5 per drawing unit)
      const width = Math.min(VIEW.w * 1.5, Math.round(el.clientWidth * Math.min(window.devicePixelRatio || 1, 2)));
      if (!width) return;
      el.width = width; el.height = Math.round((width * VIEW.h) / VIEW.w);
      sheet.current.width = Math.round((W * width) / VIEW.w); sheet.current.height = Math.round((H * width) / VIEW.w);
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
      const from = wanted.current, to = after(from, d.way);
      if (turn.current) settle(turn.current.to);
      if (pulled > 0 && pages[to] && pic(to) && pic(to, 'l') && pic(to, 'r') && pic(from, 'l') && pic(from, 'r')) {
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
      if (!d.moved) step(d.way);
      else if ((d.x - e.clientX) * d.way > 40) step(d.way); // a swipe made before the pictures were ready
    }
  };

  const shown = pages[at];

  return (
    <section className="book" ref={box} aria-roledescription="book" aria-label={`${title}: page through the book`}>
      <canvas ref={canvas} className="book-stage" role="img" aria-label={`${shown.title}, ${shown.where}`}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />

      <div className="book-bar">
        <button type="button" onClick={() => step(-1)} disabled={at === 0} aria-label="Previous page">&lt;</button>
        <div className="book-caption" aria-live="polite">
          <span>{shown.where}</span>
        </div>
        <button type="button" onClick={() => step(1)} aria-label={at === pages.length - 1 ? 'Back to the contents' : 'Next page'}>&gt;</button>
      </div>
      <div className="book-marks">
        {pages.map((p, i) => (
          <button key={p.file} type="button" className={`${i === at ? 'on' : ''}${p.first ? ' first' : ''}`}
            onClick={() => go(i)} aria-label={`${p.title}, ${p.where}`} aria-current={i === at ? 'true' : undefined} />
        ))}
      </div>
      <p className="book-hint">Drag or click a page, or use ← →</p>
    </section>
  );
}
