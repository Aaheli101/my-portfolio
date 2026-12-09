import { audio } from './audio';

/* the echo that goes with a ripple, at a different pitch each time */
const FILE = '/sounds/ripple.mp3';
const VOLUME = 0.15; // 0 is silent, 1 is full
const PITCHES = [0.7, 0.8, 0.9, 1, 1.12, 1.26, 1.4]; // 1 is the recording as it is

export function createRippleSound() {
  const { context, output } = audio();
  let buffer = null, last = -1;

  fetch(FILE)
    .then((response) => response.arrayBuffer())
    .then((data) => context.decodeAudioData(data))
    .then((decoded) => { buffer = decoded; })
    .catch(() => {}); // without the file the ripples are simply silent

  return function play() {
    if (!buffer) return;
    context.resume(); // this runs on a click, so the very first one is heard too
    // pick any pitch except the one just played
    let pick = Math.floor(Math.random() * (PITCHES.length - (last < 0 ? 0 : 1)));
    if (last >= 0 && pick >= last) pick++;
    last = pick;

    const source = context.createBufferSource();
    const gain = context.createGain();
    const now = context.currentTime;
    const length = buffer.duration / PITCHES[pick];
    source.buffer = buffer;
    source.playbackRate.value = PITCHES[pick];
    gain.gain.setValueAtTime(VOLUME, now);
    gain.gain.setValueAtTime(VOLUME, now + length * 0.7);
    gain.gain.linearRampToValueAtTime(0, now + length); // let the tail die away
    source.connect(gain).connect(output);
    source.start(now);
  };
}
