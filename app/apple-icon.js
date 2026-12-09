import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';

/* the icon iPhones and iPads use when the site is added to the home screen */
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default async function AppleIcon() {
  const pixel = await readFile(path.join(process.cwd(), 'assets', 'fonts', 'Silkscreen-Bold.ttf'));
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000', color: '#ff2e9a', fontFamily: 'Silkscreen', fontSize: 130 }}>A</div>
    ),
    { ...size, fonts: [{ name: 'Silkscreen', data: pixel, weight: 700, style: 'normal' }] },
  );
}
