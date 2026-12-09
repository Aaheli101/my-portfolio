export const prefersCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Size a canvas to its element (sharp on high-DPI screens) */
function fit(canvas) {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const { width, height } = canvas.getBoundingClientRect();
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w: width, h: height };
}

/* Run draw() each frame, only while the canvas is on screen. Returns a stop function. */
export function animate(canvas, draw) {
  let view = fit(canvas), visible = true, frameId = 0;
  const resize = new ResizeObserver(() => { view = fit(canvas); draw(view, performance.now()); });
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  resize.observe(canvas);
  seen.observe(canvas);
  (function frame(t) {
    if (visible) draw(view, t);
    frameId = requestAnimationFrame(frame);
  })(0);
  return () => { cancelAnimationFrame(frameId); resize.disconnect(); seen.disconnect(); };
}
