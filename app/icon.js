import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';

/* browser-tab favicon: a white pixel "A" on black */
export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

export default async function Icon() {
  const pixel = await readFile(path.join(process.cwd(), 'assets', 'fonts', 'Silkscreen-Bold.ttf'));
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000', color: '#efefef', fontFamily: 'Silkscreen', fontSize: 46, borderRadius: 14 }}>A</div>
    ),
    { ...size, fonts: [{ name: 'Silkscreen', data: pixel, weight: 700, style: 'normal' }] },
  );
}
