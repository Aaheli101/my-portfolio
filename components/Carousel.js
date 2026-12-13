'use client';
import { useEffect, useRef } from 'react';

/* a looping banner like the strip on the About page: the images slide past on their own, endlessly.
   Hover pauses it, makes the image under the cursor a bit bigger and shows a red strip with the name.
   images: [{ src, alt, name, role }] (name and role are optional) */
const LINE = 0.835; // an image starts to focus when its front edge reaches 83.5% across the screen

const LEAVE = 0.3; // an image is fully blurred again when its back edge is 30% from the left (a bigger number = blurs faster)

export default function Carousel({ images, label }) {
  const root = useRef(null);

  // every slide gets --f (0 = sharp, 1 = blurred + grainy) from how far it is from the middle, so images
  // slowly come into focus while they travel to the centre and slowly soften again as they leave
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const slides = [...el.querySelectorAll('.carousel-slide')];
    let raf = 0;
    let visible = true;
    const tick = () => {
      if (visible) {
        const box = el.getBoundingClientRect();
        const mid = box.left + box.width / 2;
        for (const s of slides) {
          const r = s.getBoundingClientRect();
          const d = Math.abs(r.left + r.width / 2 - mid) / r.width; // 0 at the centre, 1 = a whole slide away
          // focusing starts when an image has come in as far as the marked line (LINE = share of the screen width,
          // measured from the side it comes from) and is sharp by the middle; it mirrors on the way out
          // on the way out (image left of the middle) it blurs over a shorter stretch: fully soft once its back edge is LEAVE across
          const leaving = r.left + r.width / 2 < mid;
          const edge = (box.width * ((leaving ? 0.5 - LEAVE : LINE - 0.5)) + r.width / 2) / r.width;
          const t = Math.min(1, Math.max(0, (d - 0.15) / (edge - 0.15)));
          s.style.setProperty('--f', (t * t * (3 - 2 * t)).toFixed(3)); // smoothstep
        }
      }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
    tick();
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  const set = (copy) => (
    <div className="loop-set" aria-hidden={copy ? true : undefined}>
      {images.map((img) => (
        <figure key={img.src} className="carousel-slide">
          <img src={img.src} alt={copy ? '' : img.alt} loading="eager" draggable="false" />
          {img.name && (
            <figcaption className="carousel-name" aria-hidden={copy ? true : undefined}>
              <b>{img.name}</b>{img.role && <i>( {img.role} )</i>}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
  return (
    <div className="carousel" role="region" aria-label={label} ref={root}>
      <div className="loop-track">{set(false)}{set(true)}</div>
    </div>
  );
}
