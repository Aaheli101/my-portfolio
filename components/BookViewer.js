'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

/* The book, opened inside its own mockup. Every open-spread mockup has the book in exactly the same place,
   so a page turn is one page (pre-cut to its outline) rotating about the spine over the flat picture.
   Files in <dir>/book: NN.webp the whole mockup, NN-l.webp and NN-r.webp the two pages with nothing around them. */

const TURN_MS = 750;

export default function BookViewer({ pages, dir, title }) {
  const [at, setAt] = useState(0); // position in pages; the first and last are the closed book
  const [turn, setTurn] = useState(null); // { from, to, way } while a page is in the air
  const box = useRef(null);
  const touch = useRef(null);
  const ready = useRef(new Map()); // pictures already downloaded and decoded
  const wanted = useRef(0); // the latest page asked for, so quick clicks add up
  const folder = `${dir}/book`;
  const id = (i) => pages[i].file.match(/\d+/)[0];
  const full = (i) => `${folder}/${id(i)}.webp`;
  const half = (i, side) => `${folder}/${id(i)}-${side}.webp`;

  // download and decode ahead of time, so nothing has to load while a page is moving
  const load = useCallback((url) => {
    if (!ready.current.has(url)) {
      const img = new Image();
      img.src = url;
      ready.current.set(url, img.decode().catch(() => {}).then(() => img));
    }
    return ready.current.get(url);
  }, []);
  const filesFor = useCallback((i) => (pages[i].closed ? [full(i)] : [full(i), half(i, 'l'), half(i, 'r')]), [pages, folder]);

  useEffect(() => {
    [at, at + 1, at - 1, at + 2].forEach((i) => { if (pages[i]) filesFor(i).forEach(load); });
  }, [at, pages, filesFor, load]);

  const go = useCallback(async (to) => {
    if (to < 0 || to >= pages.length || to === wanted.current) return;
    const from = wanted.current;
    wanted.current = to;
    await Promise.all([...filesFor(from), ...filesFor(to)].map(load));
    if (wanted.current !== to) return; // another click came in meanwhile
    const flat = pages[from].closed || pages[to].closed || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setAt(to);
    setTurn(flat ? null : { from, to, way: to > from ? 'next' : 'prev' });
  }, [pages, filesFor, load]);
  const step = useCallback((by) => go(wanted.current + by), [go]);

  // never leave a page hanging if the browser skips the end of the animation (for example in a hidden tab)
  useEffect(() => {
    if (!turn) return undefined;
    const t = setTimeout(() => setTurn(null), TURN_MS + 120);
    return () => clearTimeout(t);
  }, [turn]);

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

  const closed = pages[at].closed;
  // what lies flat under the turning page
  const flatLeft = turn?.way === 'next' ? turn.from : at;
  const flatRight = turn?.way === 'prev' ? turn.from : at;
  const shown = pages[at];
  // the neighbours stay mounted (invisible) so swapping to them is instant
  const mounted = [at - 1, at, at + 1, turn?.from].filter((i, n, all) => i !== undefined && pages[i] && !pages[i].closed && all.indexOf(i) === n);

  return (
    <section className="book" ref={box} aria-roledescription="book" aria-label={`${title}: page through the book`}>
      <div
        className="book-stage"
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          if (closed) step(at === 0 ? 1 : -1);
          else step(e.clientX - r.left > r.width / 2 ? 1 : -1);
        }}
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const moved = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(moved) > 40) { e.preventDefault(); step(moved < 0 ? 1 : -1); }
        }}
      >
        {closed && <img key={at} className="book-closed" src={full(at)} alt={pages[at].title} />}
        {mounted.map((i) => {
          const role = closed ? 'away' : i === flatLeft && i === flatRight ? '' : i === flatLeft ? 'left' : i === flatRight ? 'right' : 'away';
          return <img key={i} className={`book-flat ${role}`} src={full(i)} alt={role === 'away' ? '' : `${pages[i].title}, ${pages[i].where}`} aria-hidden={role === 'away' || undefined} />;
        })}
        {turn && !closed && (
          <div key={`${turn.from}-${turn.to}`} className={`book-leaf turn-${turn.way}`}
            onAnimationEnd={(e) => { if (e.target === e.currentTarget) setTurn(null); }}>
            <div className="face front">
              <img src={half(turn.from, turn.way === 'next' ? 'r' : 'l')} alt="" />
            </div>
            <div className="face back">
              <img src={half(turn.to, turn.way === 'next' ? 'l' : 'r')} alt="" />
            </div>
          </div>
        )}
      </div>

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
      <p className="book-hint">{closed && at === 0 ? 'Click the book to open it' : 'Click a page or use ← → to turn'}</p>
    </section>
  );
}
