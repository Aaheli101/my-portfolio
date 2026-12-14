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
        {/* space for a photo: put it in public/images and swap this block for <img className="about-photo" src="/images/…" alt="Aaheli" /> */}
        <div className="about-photo">Image</div>
      </div>
    </main>
  );
}
