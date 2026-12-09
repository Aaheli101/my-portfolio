'use client';

import { useEffect, useState } from 'react';
import { prefersCalm } from '@/lib/canvas';

const FIRST = 'Hello! I am ';
const NAME = 'Aaheli.';
const SPEED = 95; // milliseconds per letter

// after typing, the name changes face: [step, milliseconds before it happens]
const SWAP = [
  ['selecting', 600], // the name is selected, still in Fuuld
  ['swapped', 800],   // the font changes while it is selected
  ['done', 700],      // the selection is released
];

// stays true until the page is opened again or refreshed, so the change happens once
let played = false;

/* The greeting types itself out, the name changes font, and the cursor keeps blinking */
export default function Greeting() {
  const [typed, setTyped] = useState(0);
  const [step, setStep] = useState(() => (played ? 'done' : 'fuuld'));

  useEffect(() => {
    const total = FIRST.length + NAME.length;
    let timer;
    const finish = () => { played = true; setStep('done'); };
    const change = (i) => {
      if (i >= SWAP.length) return;
      const [next, wait] = SWAP[i];
      timer = setTimeout(() => {
        if (next === 'done') finish();
        else setStep(next);
        change(i + 1);
      }, wait);
    };
    const type = (count) => {
      setTyped(count);
      if (count < total) timer = setTimeout(type, SPEED, count + 1);
      else if (!played) change(0);
    };
    // fetch the second face early, so the change is instant
    document.fonts.load('700 80px "Big Shoulders Display"');
    // visitors who ask for less motion see the finished line at once
    timer = prefersCalm()
      ? setTimeout(() => { setTyped(total); finish(); })
      : setTimeout(type, 600, 1);
    return () => clearTimeout(timer);
  }, []);

  /* the letters still to come are there but invisible, so nothing shifts while typing */
  const part = (text, count) => {
    const shown = Math.max(0, Math.min(text.length, count));
    return { done: text.slice(0, shown), rest: text.slice(shown) };
  };
  const first = part(FIRST, typed);
  const name = part(NAME, typed - FIRST.length);
  const inName = typed > FIRST.length;
  const selected = step === 'selecting' || step === 'swapped';
  const caret = <span className="caret" />;
  const nameClass = ['name', (step === 'fuuld' || step === 'selecting') && 'old', selected && 'selected']
    .filter(Boolean).join(' ');

  return (
    <h1 className="hello" aria-label={FIRST + NAME}>
      <span aria-hidden="true">
        {first.done}{!inName && caret}<span className="untyped">{first.rest}</span>
        <span className={nameClass}>{name.done}{inName && !selected && caret}<span className="untyped">{name.rest}</span></span>
      </span>
    </h1>
  );
}
