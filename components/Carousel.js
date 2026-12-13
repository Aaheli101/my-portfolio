'use client';
import { useRef, useState } from 'react';

/* a swipeable row of images: scroll-snap + prev/next buttons. images: [{ src, alt }] */
export default function Carousel({ images, label }) {
  const track = useRef(null);
  const [index, setIndex] = useState(0);

  const go = (to) => {
    const el = track.current;
    if (!el) return;
    const i = Math.max(0, Math.min(images.length - 1, to));
    el.children[i].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    setIndex(i);
  };
  // keep the dots in step when the visitor swipes or scrolls
  const onScroll = () => {
    const el = track.current;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    [...el.children].forEach((c, i) => {
      if (Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid) < Math.abs(el.children[best].offsetLeft + el.children[best].offsetWidth / 2 - mid)) best = i;
    });
    setIndex(best);
  };

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="carousel-track" ref={track} onScroll={onScroll} tabIndex={0}>
        {images.map((img, i) => (
          <figure key={img.src} className="carousel-slide" aria-label={`${i + 1} of ${images.length}`}>
            <img src={img.src} alt={img.alt} loading={i < 2 ? 'eager' : 'lazy'} draggable="false" />
          </figure>
        ))}
      </div>
      <div className="carousel-bar">
        <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous image">←</button>
        <span className="carousel-dots" aria-hidden="true">
          {images.map((img, i) => <i key={img.src} className={i === index ? 'on' : undefined} />)}
        </span>
        <button type="button" onClick={() => go(index + 1)} disabled={index === images.length - 1} aria-label="Next image">→</button>
      </div>
    </div>
  );
}
