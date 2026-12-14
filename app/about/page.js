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
      <Link className="chip caps no-arrow" href="/#about">‹ Back</Link>
      {/* title and text on the left, the image beside them */}
      <div className="about-body">
        <div>
          <PixelTitle className="heading about-title">ABOUT ME</PixelTitle>
          <TypedText text="I am Aaheli Banerjee, a 3rd year communication student at IIAD (now UDIT). Completed my school education till 12th in MBSV. Right now, I am an aspiring designer who wants to design digital experiences and shape brands for people to connect with them :)" />
        </div>
        {/* the photo drawn in text characters; hovering (or tapping) fades to the photo itself */}
        <div className="about-portrait" tabIndex={0}>
          <img className="about-ascii" src="/images/about-ascii.webp" alt="Aaheli, drawn in text characters" width="1000" height="1250" />
          <img className="about-real" src="/images/about-photo.webp" alt="Photo of Aaheli" width="1000" height="1250" />
        </div>
      </div>
      <p className="credit">© 2026 Aaheli Banerjee</p>
    </main>
  );
}
