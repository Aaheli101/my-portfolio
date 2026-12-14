import { Courier_Prime } from 'next/font/google';

/* Character art for Mercy in Her Wounds, set in the game's own look: its font, colours,
   backgrounds, dialogue box, speech bubble and choice panel (from the game elements file in Figma).
   One section a character: a small collage of the early art, then a detailed one of what the game uses now. */

const courier = Courier_Prime({ subsets: ['latin'], weight: ['400', '700'] });
const GAME = '/images/mercy-game';
const CHARS = '/images/mercy-chars';
const NAME_COLOURS = { arman: '#8aaca6', samir: '#aeb8c6', red: '#c9bfb0' };
// from the colour palette page of the Figma file, each colour once
const PALETTE = [
  '#141013', '#2b2327', '#e3d8c3', '#a39a94', '#b3322a',
  '#8aaca6', '#aeb8c6', '#cd8d7e', '#c9bfb0', '#af979f',
  '#0b0c13', '#12121a', '#1b1920', '#222028', '#2f2225',
  '#362a2f', '#473434', '#604138', '#985a39', '#d79255',
];
const BACKGROUNDS = [
  ['cabin', 'Main menu: a cabin in the woods, a woman’s silhouette in the lit window'],
  ['room', 'The interrogation room'],
  ['bedroom', 'The bedroom'],
  ['alley', 'The first alley'],
  ['courtyard', 'The courtyard'],
];
// light swatches take dark lettering
const isLight = (hex) => [1, 3, 5].reduce((sum, i, n) => sum + parseInt(hex.slice(i, i + 2), 16) * [0.3, 0.59, 0.11][n], 0) > 130;

function Early({ person }) {
  const { key, name, note, variations } = person;
  return (
    <div className="mb-early">
      <div className="mb-early-main">
        <img src={`${CHARS}/${key}.webp`} alt={name} loading="lazy" />
        <span className="mb-tag">{name}</span>
      </div>
      {variations.slice(0, 6).map((v) => <img key={v} src={`${CHARS}/${key}-${v}.webp`} alt={`${name}, ${v}`} title={v} loading="lazy" />)}
      {variations.length < 6 && <span className="mb-early-note">{note}</span>}
    </div>
  );
}

function Sheet({ person }) {
  const { key, name, note, variations } = person;
  return (
    <div className="mb-card mb-sheet" style={{ '--who': NAME_COLOURS[key] }}>
      <span className="mb-name">{name}</span>
      <span className="mb-note">{note}</span>
      <div className="mb-grid">
        {variations.map((v) => (
          <figure key={v}><img src={`${CHARS}/${key}-${v}.webp`} alt={`${name}, ${v}`} loading="lazy" /><figcaption>{v}</figcaption></figure>
        ))}
      </div>
    </div>
  );
}

export default function MercyBoard({ stages }) {
  const [before, after] = stages.map(([, people]) => people);
  const by = (list, key) => list.find((p) => p.key === key);
  const witch = by(after, 'red');

  return (
    <div className={`mb ${courier.className}`}>
      <div className="char-stage-name">Samir</div>
      <div className="mb-board">
        <div className="mb-earlier">
          <span className="mb-label">Before</span>
          <Early person={by(before, 'young')} />
          <Early person={by(before, 'hat')} />
        </div>
        <div className="mb-now">
          <span className="mb-label">After</span>
          <Sheet person={by(after, 'samir')} />
        </div>
      </div>

      <div className="char-stage-name">Witch</div>
      <div className="mb-board">
        <div className="mb-earlier">
          <span className="mb-label">Before</span>
          <Early person={by(before, 'girl')} />
        </div>
        <div className="mb-now">
          <span className="mb-label">After</span>
          <div className="mb-card mb-woman" style={{ '--who': NAME_COLOURS.red }}>
            <span className="mb-name">{witch.name}</span>
            <span className="mb-note">{witch.note}</span>
            <div className="mb-woman-row">
              <img className="mb-woman-main" src={`${GAME}/woman.webp`} alt={witch.name} loading="lazy" />
              <div className="mb-grid">
                {witch.variations.map((v) => (
                  <figure key={v}><img src={`${CHARS}/red-${v}.webp`} alt={`${witch.name}, ${v}`} loading="lazy" /><figcaption>{v}</figcaption></figure>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mb-scene mb-court">
          <img className="mb-bg" src={`${GAME}/courtyard.webp`} alt="The courtyard at night, the witch standing in the archway" loading="lazy" />
          <img className="mb-figure" src={`${GAME}/figure-far.webp`} alt="" loading="lazy" />
          <div className="mb-box mb-mono"><span className="mb-line">I go back.</span><i className="mb-next" /></div>
        </div>
      </div>

      <div className="char-stage-name">Arman</div>
      <div className="mb-board">
        <div className="mb-earlier">
          <img className="mb-portrait" src={`${CHARS}/arman.webp`} alt="Arman" loading="lazy" />
        </div>
        <div className="mb-now">
          <Sheet person={by(after, 'arman')} />
        </div>
      </div>

      <div className="char-stage-name">Cut from the game</div>
      <div className="mb-board mb-cut"><Early person={by(before, 'doctor')} /></div>

      <div className="char-stage-name">Game elements</div>
      <div className="mb-board">
        <div className="mb-card mb-elements">
          <span className="mb-label">Choice panel</span>
          <div className="mb-box mb-choices">
            <span className="mb-choice"><b>1</b> Y-yes, sir. That’s right.</span>
            <span className="mb-choice hover"><b>2</b> Say nothing.</span>
          </div>
          <span className="mb-label">Speech bubble</span>
          <div className="mb-box mb-bubble">
            <i className="mb-pointer" />
            <span className="mb-speaker" style={{ color: NAME_COLOURS.samir }}>Samir</span>
            <span className="mb-line">The girl who cured your fever. Don’t make me ask again.</span>
            <i className="mb-next" />
          </div>
        </div>
      </div>

      <section className="mb-row">
        <h2 className="label">Typography</h2>
        <div className="mb-type">
          <span className="mb-aa">Aa</span>
          <div>
            <span className="mb-face">Courier Prime</span>
            <span>ABCDEFGHIJKLMNOPQRSTUVWXYZ</span>
            <span>abcdefghijklmnopqrstuvwxyz 0123456789</span>
            <b>ABCDEFGHIJKLMNOPQRSTUVWXYZ</b>
            <b>abcdefghijklmnopqrstuvwxyz 0123456789</b>
          </div>
        </div>
      </section>

      <section className="mb-row">
        <h2 className="label">Colour palette</h2>
        <div className="mb-swatches">
          {PALETTE.map((hex) => <span key={hex} className={isLight(hex) ? 'light' : undefined} style={{ background: hex }}>{hex}</span>)}
        </div>
      </section>

      <section className="mb-row">
        <h2 className="label">Backgrounds</h2>
        <div className="mb-places">
          {BACKGROUNDS.map(([file, what]) => (
            <figure key={file} className={`mb-place mb-${file}`}>
              <img className="mb-bg" src={`${GAME}/${file}.webp`} alt={what} loading="lazy" />
              {file === 'cabin' && <img className="mb-window" src={`${GAME}/window.webp`} alt="" loading="lazy" />}
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
