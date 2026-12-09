import { audio } from './audio';

/* the sound for the hover tiles: quiet, fading out when the cursor moves on */
const VOLUME = 0.15; // 0 is silent, 1 is full
const PITCH = 0.7; // 1 is the recording as it is; lower is deeper (and a little slower)
const FADE_IN = 0.01, FADE_OUT = 0.25; // seconds: a click needs a quick start

// by default: the sound for project cards and tool icons, played a little deeper
export function createTileSound({ file = '/sounds/tile.mp3', pitch = PITCH, volume = VOLUME } = {}) {
  const { context, output } = audio();
  let buffer = null, current = null;

  fetch(file)
    .then((response) => response.arrayBuffer())
    .then((data) => context.decodeAudioData(data))
    .then((decoded) => { buffer = decoded; })
    .catch(() => {}); // without the file the tiles are simply silent

  function fadeOut(seconds = FADE_OUT) {
    if (!current) return;
    const { source, gain } = current;
    const now = context.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(0, now + seconds);
    source.stop(now + seconds);
    current = null;
  }

  function play() {
    fadeOut(0.08); // clear the previous click quickly so they don't pile up
    if (!buffer || context.state !== 'running') return;
    const source = context.createBufferSource();
    const gain = context.createGain();
    const now = context.currentTime;
    const length = buffer.duration / pitch; // a deeper sound plays for longer
    source.buffer = buffer;
    source.playbackRate.value = pitch;
    // swell in, hold, then die away over the end of the clip
    const rise = Math.min(FADE_IN, length * 0.1);
    const fall = Math.min(FADE_OUT, length * 0.55);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(volume, now + rise);
    gain.gain.setValueAtTime(volume, now + length - fall);
    gain.gain.linearRampToValueAtTime(0, now + length);
    source.connect(gain).connect(output);
    source.start(now);
    current = { source, gain };
  }

  return { play, fadeOut: () => fadeOut(), close: () => fadeOut() };
}
