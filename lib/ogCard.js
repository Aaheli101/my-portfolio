import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';

/* The link-preview card (1200 x 630) shown when the site is shared on Discord, WhatsApp, iMessage, LinkedIn, X ...
   Same look as the start screen: black, neon pink name, a field of halftone dots, lime accent. */
export const cardSize = { width: 1200, height: 630 };
export const cardAlt = 'Aaheli: designing experiences. Telling stories (work in progress!)';

const PINK = '#ff2e9a', LIME = '#cfff04', PAPER = '#f9f9f9';

const font = (file) => readFile(path.join(process.cwd(), 'assets', 'fonts', file));

// a soft field of square dots, pink -> violet -> lime, fading out towards its edges (like the start screen)
function dots() {
  const cols = 11, rows = 14, step = 34, out = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c / (cols - 1), y = r / (rows - 1);
      const fade = Math.max(0, 1 - Math.hypot((x - 0.5) * 1.5, (y - 0.5) * 1.5));      // brighter in the middle
      const size = 4 + 15 * Math.pow(fade, 1.1);
      if (size < 5) continue;
      const mixLime = Math.min(1, Math.max(0, (y - 0.35) * 1.6 + (x - 0.4) * 0.6));     // lime drifts to the lower right
      const colour = mixLime > 0.55 ? LIME : mixLime > 0.25 ? '#b5469f' : PINK;
      out.push(
        <div key={`${r}-${c}`} style={{
          position: 'absolute', left: c * step + (step - size) / 2, top: r * step + (step - size) / 2,
          width: size, height: size, background: colour, opacity: 0.35 + 0.65 * fade,
        }} />,
      );
    }
  }
  return out;
}

export async function renderCard() {
  const [pixel, mono] = await Promise.all([font('Silkscreen-Bold.ttf'), font('AzeretMono-Medium.ttf')]);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#000', position: 'relative', fontFamily: 'Azeret Mono' }}>
        {/* the dot field, kept inside the right half so a centre crop never cuts the name */}
        <div style={{ position: 'absolute', right: 74, top: 77, width: 11 * 34, height: 14 * 34, display: 'flex' }}>{dots()}</div>

        {/* everything important sits at least 80px from every edge */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'absolute', left: 80, top: 80, bottom: 80, width: 640 }}>
          <div style={{ display: 'flex', color: LIME, fontSize: 26, letterSpacing: 3, textTransform: 'uppercase' }}>Hello! I am</div>
          <div style={{ display: 'flex', color: PINK, fontFamily: 'Silkscreen', fontSize: 128, lineHeight: 1, marginTop: 18 }}>AAHELI</div>
          <div style={{ display: 'flex', color: PAPER, fontSize: 28, lineHeight: 1.35, marginTop: 38, textTransform: 'uppercase', letterSpacing: 1 }}>
            Designing experiences. Telling stories (work in progress!)
          </div>
          <div style={{ display: 'flex', color: '#9a9a9a', fontSize: 22, marginTop: 52, letterSpacing: 1 }}>aaheli-portfolio.vercel.app</div>
        </div>
      </div>
    ),
    {
      ...cardSize,
      fonts: [
        { name: 'Silkscreen', data: pixel, weight: 700, style: 'normal' },
        { name: 'Azeret Mono', data: mono, weight: 500, style: 'normal' },
      ],
    },
  );
}

