import Link from 'next/link';
// the two hover lists (watching / playing) are switched off for now: add <AboutExtras /> back to bring them back
import { Ticker } from '@/components/AboutExtras';
import Brand from '@/components/Brand';
import PixelTitle from '@/components/PixelTitle';
import TypedText from '@/components/TypedText';

export const metadata = { title: 'About me — Aaheli' };

/* the "about me" page, opened by "Know more about me" and by ABOUT ME in the menu */
export default function AboutPage() {
  return (
    <main className="about-page">
      {/* the glowing grid behind the page is switched off: add <GlowGrid /> back to bring it back */}
      <Ticker />
      <Brand href="/" />
      <Link className="chip caps" href="/#about">‹ Back</Link>
      <PixelTitle className="heading about-title">ABOUT ME</PixelTitle>
      <TypedText text="Currently a Communication Design student, learning how to build digital products aligning with users, making their experiences more immersive and creating brands to portray their identity!" />
    </main>
  );
}
