/* One place for all of the website's sound, so a single button can switch it off.
   Connect any new sound to `output` and the button will control it too. */
let context = null, output = null, muted = false;
const listeners = new Set();
const tell = () => listeners.forEach((listener) => listener());

export function audio() {
  if (!context) {
    context = new AudioContext();
    output = context.createGain();
    output.gain.value = muted ? 0 : 1;
    output.connect(context.destination);
    // browsers only allow sound after the visitor has clicked, tapped or pressed a key
    const unlock = () => { if (context.state === 'suspended') context.resume(); };
    for (const type of ['pointerdown', 'touchend', 'keydown']) addEventListener(type, unlock);
  }
  return { context, output };
}

export function setMuted(next) {
  muted = next;
  audio().output.gain.value = next ? 0 : 1;
  tell();
}

/* whether the visitor has the sound switched on (it is, until they switch it off) */
export const isSoundOn = () => !muted;

export const onSoundChange = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
