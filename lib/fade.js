/* a soft black edge that grows with scrolling, so nothing is dimmed at rest */
export function growFade(element, max) {
  const set = () => element.style.setProperty('--fade', `${Math.min(Math.max(scrollY, 0), max)}px`);
  addEventListener('scroll', set, { passive: true });
  set();
  return () => removeEventListener('scroll', set);
}
