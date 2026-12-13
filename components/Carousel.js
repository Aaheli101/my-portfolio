'use client';
import { useEffect, useRef } from 'react';

/* a looping banner like the strip on the About page: the images slide past on their own, endlessly.
   Hover pauses it, makes the image under the cursor a bit bigger and shows a red strip with the name.
   images: [{ src, alt, name, role }] (name and role are optional) */
const LINE = 0.835; // an image starts to focus when its front edge reaches 83.5% across the screen
const SHARP = 0.45; // fully sharp while its middle is within this many image-widths of the screen's middle
const LEAVE = 0.34; // fully blurred again once its back edge is this share across from the left (bigger = blurs faster)

export default function Carousel({ images, label, plain, bare }) {
  const root = useRef(null);

  // every slide gets --f (0 = sharp, 1 = blurred + grainy) from how far it is from the middle, so images
  // come into focus while they travel to the centre and soften again as they leave.
  // `plain` carousels (no blur, no grain) skip all of this.
  useEffect(() => {
    const el = root.current;
    if (!el || plain) return;
    const slides = [...el.querySelectorAll('.carousel-slide')];
    const shown = slides.map(() => 1); // what is on screen; eases towards the target so nothing ever jumps
    let raf = 0;
    let visible = true;
    const tick = () => {
      if (visible) {
        const box = el.getBoundingClientRect();
        const mid = box.left + box.width / 2;
        slides.forEach((s, i) => {
          const r = s.getBoundingClientRect();
          const d = Math.abs(r.left + r.width / 2 - mid) / r.width; // 0 at the centre, 1 = a whole slide away
          // coming in: the blur starts to clear when the front edge reaches LINE; going out (left of the middle): it is soft again once the back edge reaches LEAVE
          const leaving = r.left + r.width / 2 < mid;
          const edge = (box.width * (leaving ? 0.5 - LEAVE : LINE - 0.5) + r.width / 2) / r.width;
          const t = Math.min(1, Math.max(0, (d - SHARP) / (edge - SHARP)));
          const target = t * t * t * (t * (6 * t - 15) + 10); // smootherstep: eases in and out
          shown[i] += (target - shown[i]) * 0.3;
          s.style.setProperty('--f', shown[i].toFixed(3));
        });
      }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
    tick();
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [plain]);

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
    <div className={plain ? `carousel carousel-plain${bare ? ' carousel-bare' : ''}` : 'carousel'} role="region" aria-label={label} ref={root}>
      <div className="loop-track">{set(false)}{set(true)}</div>
    </div>
  );
}
