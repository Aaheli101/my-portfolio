'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

/* The book, opened inside its own mockup. Every open-spread mockup has the book in exactly the same place,
   so a page turn is one half of the picture (cut to the page outline) rotating about the spine. */

// outline of the open book in the 2200x1650 mockup, clockwise from top left
const OUTLINE = [[154,179],[187,177],[355,173],[520,170],[700,168],[850,167],[965,169],[1040,172],[1067,175],[1090,178],[1101,181],
  [1118,176],[1160,173],[1220,170],[1400,167],[1550,168],[1754,172],[1983,177],[2005,179],
  [2005,1482],[1970,1485],[1766,1492],[1550,1494],[1400,1494],[1157,1490],[1101,1485],[1060,1489],[1004,1491],[800,1493],
  [700,1492],[520,1490],[316,1488],[184,1485],[154,1482]];
const clip = (side) => `polygon(${OUTLINE
  .filter(([x]) => (side === 'left' ? x <= 1101 : x >= 1101))
  .map(([x, y]) => `${(((side === 'left' ? x : x - 1100) / 1100) * 100).toFixed(2)}% ${((y / 1650) * 100).toFixed(2)}%`)
  .join(', ')})`;
const CLIP = { left: clip('left'), right: clip('right') };

export default function BookViewer({ pages, dir: folder, title }) {
  const [at, setAt] = useState(0); // position in pages; the first and last are the closed book
  const [turn, setTurn] = useState(null); // { to, way } while a page is in the air
  const box = useRef(null);
  const touch = useRef(null);
  const src = (i) => `${folder}/${pages[i].file}`;

  const go = useCallback((to) => {
    if (turn || to === at || to < 0 || to >= pages.length) return;
    const flat = pages[at].closed || pages[to].closed || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (flat) setAt(to);
    else setTurn({ to, way: to > at ? 'next' : 'prev' });
  }, [at, turn, pages]);

  // arrow keys turn the pages while the book is on screen
  useEffect(() => {
    const key = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
      const r = box.current.getBoundingClientRect();
      if (r.bottom < 120 || r.top > window.innerHeight - 120) return;
      e.preventDefault();
      go(at + (e.key === 'ArrowRight' ? 1 : -1));
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [at, go]);

  // have the neighbouring pictures ready before they are needed
  useEffect(() => {
    [at - 1, at + 1, at + 2].forEach((i) => { if (pages[i]) new Image().src = `${folder}/${pages[i].file}`; });
  }, [at, pages, folder]);

  const closed = pages[at].closed;
  const to = turn?.to ?? at;
  // what lies flat under the turning page
  const flatLeft = turn?.way === 'prev' ? to : at;
  const flatRight = turn?.way === 'next' ? to : at;
  const shown = pages[to];

  return (
    <section className="book" ref={box} aria-roledescription="book" aria-label={`${title}: page through the book`}>
      <div
        className="book-stage"
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          if (closed) go(at === 0 ? 1 : at - 1);
          else go(at + (e.clientX - r.left > r.width / 2 ? 1 : -1));
        }}
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const moved = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(moved) > 40) { e.preventDefault(); go(at + (moved < 0 ? 1 : -1)); }
        }}
      >
        {closed
          ? <img key={at} className="book-closed" src={src(at)} alt={pages[at].title} />
          : <>
              <img className="book-flat left" src={src(flatLeft)} alt={`${pages[flatLeft].title}, ${pages[flatLeft].where}`} />
              <img className="book-flat right" src={src(flatRight)} alt="" />
              {turn && (
                <div className={`book-leaf turn-${turn.way}`} onAnimationEnd={() => { setAt(turn.to); setTurn(null); }}>
                  <div className="face front" style={{ clipPath: CLIP[turn.way === 'next' ? 'right' : 'left'] }}>
                    <img className={turn.way === 'next' ? 'show-right' : 'show-left'} src={src(at)} alt="" />
                  </div>
                  <div className="face back" style={{ clipPath: CLIP[turn.way === 'next' ? 'left' : 'right'] }}>
                    <img className={turn.way === 'next' ? 'show-left' : 'show-right'} src={src(to)} alt="" />
                  </div>
                </div>
              )}
            </>}
      </div>

      <div className="book-bar">
        <button type="button" onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous page">←</button>
        <div className="book-caption" aria-live="polite">
          <strong>{shown.title}</strong>
          <span>{shown.where}</span>
        </div>
        <button type="button" onClick={() => go(at + 1)} disabled={at === pages.length - 1} aria-label="Next page">→</button>
      </div>
      <div className="book-marks">
        {pages.map((p, i) => (
          <button key={p.file} type="button" className={`${i === to ? 'on' : ''}${p.first ? ' first' : ''}`}
            onClick={() => go(i)} aria-label={`${p.title}, ${p.where}`} aria-current={i === to ? 'true' : undefined} />
        ))}
      </div>
      <p className="book-hint">{closed && at === 0 ? 'Click the book to open it' : 'Click a page or use ← → to turn'}</p>
    </section>
  );
}
