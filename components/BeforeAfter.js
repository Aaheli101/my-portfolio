'use client';

import { useState } from 'react';

export default function BeforeAfter() {
  const [view, setView] = useState('after');
  return (
    <>
      <div className="toggle">
        <button type="button" aria-pressed={view === 'after'} onClick={() => setView('after')}>After</button>
        <button type="button" aria-pressed={view === 'before'} onClick={() => setView('before')}>Before</button>
      </div>
      <div className="shot thumb-02" hidden={view !== 'after'}>After image</div>
      <div className="shot sample-wire" hidden={view !== 'before'}>Before image</div>
    </>
  );
}
