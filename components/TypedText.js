'use client';

import { useEffect, useState } from 'react';

/* a paragraph that types itself out. The not-yet-typed part is already there but invisible,
   so lines never jump about while it types. */
export default function TypedText({ text, duration = 2600 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setCount(text.length); return; }
    let frame = 0;
    let stopped = false;
    const start = () => {
      if (stopped) return;
      const began = performance.now();
      const tick = (now) => {
        const done = Math.min(1, Math.max(0, (now - began) / duration));
        setCount(Math.round(done * text.length));
        if (done < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    // begins together with the title above, which waits for its font in the same way
    Promise.race([document.fonts.load('40px fuuld'), new Promise((ready) => setTimeout(ready, 1200))]).then(start, start);
    return () => { stopped = true; cancelAnimationFrame(frame); };
  }, [text, duration]);

  return (
    <p>
      {/* screen readers get the whole sentence at once */}
      <span className="read-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, count)}
        {count > 0 && count < text.length && <span className="type-caret" />}
        <span style={{ visibility: 'hidden' }}>{text.slice(count)}</span>
      </span>
    </p>
  );
}
