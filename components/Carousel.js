'use client';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

/* a looping carousel that also advances by itself: the current slide sits in the middle, the ends wrap round.
   Works with the arrow buttons, the arrow keys and by dragging/swiping. images: [{ src, alt }] */
export default function Carousel({ images, label }) {
  const n = images.length;
  const items = [...images, ...images, ...images]; // three copies so there is always something on both sides
  const view = useRef(null);
  const [pos, setPos] = useState(n); // index in `items`; the middle copy is the real one
  const [anim, setAnim] = useState(true);
  const [size, setSize] = useState(null); // { view, slide, step }
  const [drag, setDrag] = useState(0);
  const start = useRef(null);
  const [hold, setHold] = useState(false); // true while hovered or focused: autoplay waits

  const measure = useCallback(() => {
    const v = view.current;
    const first = v?.querySelector('.carousel-slide');
    if (!first) return;
    const gap = parseFloat(getComputedStyle(first.parentElement).columnGap) || 0;
    setSize({ view: v.clientWidth, slide: first.offsetWidth, step: first.offsetWidth + gap });
  }, []);
  useLayoutEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);
  useEffect(() => { if (!anim) { const t = requestAnimationFrame(() => setAnim(true)); return () => cancelAnimationFrame(t); } }, [anim]);

  // moves on its own every 3s; waits while the cursor or keyboard focus is on it, while dragging, and for visitors who ask for less motion
  useEffect(() => {
    if (hold || drag || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => { if (!document.hidden) { setAnim(true); setPos((p) => p + 1); } }, 3000);
    return () => clearInterval(t);
  }, [hold, drag]);

  const move = (d) => { setAnim(true); setPos((p) => p + d); };
  // after sliding into a copy, jump (without animating) back to the same slide in the middle copy
  const settle = () => { if (pos < n || pos >= 2 * n) { setAnim(false); setPos(((pos % n) + n) % n + n); } };

  const down = (e) => { start.current = e.clientX; e.currentTarget.setPointerCapture?.(e.pointerId); };
  const dragMove = (e) => { if (start.current !== null) setDrag(e.clientX - start.current); };
  const up = () => {
    if (start.current === null) return;
    const d = drag;
    start.current = null; setDrag(0);
    if (size && Math.abs(d) > size.step * 0.2) move(d < 0 ? 1 : -1);
  };
  const key = (e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); };

  const x = size ? size.view / 2 - size.slide / 2 - pos * size.step + drag : 0;
  const current = ((pos % n) + n) % n;

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label={label} tabIndex={0} onKeyDown={key}
      onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div
        className="carousel-view" ref={view}
        onPointerDown={down} onPointerMove={dragMove} onPointerUp={up} onPointerCancel={up}
        style={{ cursor: drag ? 'grabbing' : 'grab' }}
      >
        <div
          className="carousel-track" onTransitionEnd={settle}
          style={{ transform: `translateX(${x}px)`, transition: anim && !drag ? 'transform .6s cubic-bezier(.22,.8,.3,1)' : 'none', visibility: size ? 'visible' : 'hidden' }}
        >
          {items.map((img, i) => {
            const real = i >= n && i < 2 * n;
            return (
              <figure key={i} className="carousel-slide" aria-hidden={real ? undefined : true}>
                <img src={img.src} alt={real ? img.alt : ''} loading={i < 2 * n ? 'eager' : 'lazy'} draggable="false" />
              </figure>
            );
          })}
        </div>
      </div>
      <div className="carousel-bar">
        <button type="button" onClick={() => move(-1)} aria-label="Previous image">←</button>
        <span className="carousel-dots" aria-hidden="true">
          {images.map((img, i) => <i key={img.src} className={i === current ? 'on' : undefined} />)}
        </span>
        <button type="button" onClick={() => move(1)} aria-label="Next image">→</button>
      </div>
    </div>
  );
}
