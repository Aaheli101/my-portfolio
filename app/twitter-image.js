import { cardAlt, renderCard } from '@/lib/ogCard';

/* the same card for the <meta name="twitter:image"> tag */
export const alt = cardAlt;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderCard();
}
