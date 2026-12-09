'use client';

import { useEffect, useState } from 'react';

const PLACE = 'Delhi, India';
const TIME_ZONE = 'Asia/Kolkata';

/* the place, then the time there (only filled in once the page is in the visitor's browser) */
export default function Clock() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', timeZone: TIME_ZONE }));
    tick();
    const timer = setInterval(tick, 10000);
    return () => clearInterval(timer);
  }, []);
  return <span id="clock">{PLACE}{time && ` · ${time}`}</span>;
}
