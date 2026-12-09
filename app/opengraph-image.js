import { cardAlt, cardSize, renderCard } from '@/lib/ogCard';

/* Next.js turns this file into the <meta property="og:image"> tags (with width, height and alt) */
export const alt = cardAlt;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderCard();
}
