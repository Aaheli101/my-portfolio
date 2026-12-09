'use client';

import { useEffect, useRef, useState } from 'react';
import { createTileSound } from '@/lib/tileSound';

const STRIPS = [
  ['watching', 'explore what i like watching'],
  ['playing', 'explore what i enjoy playing'],
];
const PICTURES = 14;                    // empty boxes in the "playing" row until it has images

/* the "watching" row: [name, English poster in public/images/watching].
   The images belong to their studios (sources: TMDB for those in en/, Wikipedia for the rest):
   check rights before publishing. */
const SHOWS = [
  ['Arcane', 'en/arcane.jpg'],
  ['Ron Kamonohashi', 'en/ron-kamonohashi.jpg'],
  ['Taxi Driver', 'en/taxi-driver.jpg'],
  ['Cyberpunk: Edgerunners', 'cyberpunk-edgerunners.jpg'],
  ['Dark', 'en/dark.jpg'],
  ['Alice in Borderland', 'en/alice-in-borderland.jpg'],
  ['The Frog', 'en/the-frog.jpg'],
  ['Bloodhounds', 'en/bloodhounds.jpg'],
  ['My Name', 'en/my-name.jpg'],
  ["The Queen's Gambit", 'queens-gambit.png'],
  ['The Girl from Nowhere', 'girl-from-nowhere.jpg'],
  ['The Art of Sarah', 'en/art-of-sarah.jpg'],
  ['Fight Club', 'fight-club.jpg'],
  ['Copycat Killer', 'en/copycat-killer.jpg'],
  ['Bullet Train', 'bullet-train.jpg'],
  ['Elfen Lied', 'added/elfen-lied.jpg'],
];

const showCards = SHOWS.map(([name, file]) => (
  <figure key={name} className="show poster">
    <img src={`/images/watching/${file}`} alt={name} />
  </figure>
));
const TICKER = 'know more about me';    // sample text for the news-style band
const COPIES = 12;

/* a row that slides across for ever: the same set twice, moved by exactly one set, then again */
function Loop({ className, children }) {
  return (
    <div className={className}>
      <div className="loop-track">
        <div className="loop-set">{children}</div>
        <div className="loop-set" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}

/* the green news-style band at the top of the About me page */
export function Ticker() {
  return (
    <Loop className="ticker">
      {Array.from({ length: COPIES }, (_, i) => <span key={i}>{TICKER}</span>)}
    </Loop>
  );
}

/* the two toggles on the About me page, and their sliding pictures */
export default function AboutExtras() {
  const [open, setOpen] = useState('');   // only one row at a time
  const sound = useRef(null);             // the same sound as hovering a project card, on each click
  useEffect(() => {
    sound.current = createTileSound();
    return () => sound.current.close();
  }, []);

  return (
    <>
      <div className="about-toggles">
        {STRIPS.map(([key, label]) => (
          <button
            key={key} type="button" className="chip caps about-toggle"
            aria-pressed={open === key} aria-controls={`strip-${key}`}
            onClick={() => { sound.current.play(); setOpen((now) => (now === key ? '' : key)); }}
          >{label}</button>
        ))}
      </div>

      {STRIPS.map(([key, label]) => (
        <div key={key} id={`strip-${key}`} role="group" aria-label={label} hidden={open !== key}>
          <Loop className="strip">
            {key === 'watching' ? showCards : Array.from({ length: PICTURES }, (_, i) => <div key={i} className="strip-empty">+</div>)}
          </Loop>
        </div>
      ))}

    </>
  );
}
