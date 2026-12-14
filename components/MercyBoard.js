import { Courier_Prime } from 'next/font/google';

/* Character art for Mercy in Her Wounds, set in the game's own look: its font, colours,
   backgrounds, dialogue box, speech bubble and choice panel (from the game elements file in Figma).
   One section a character: a small collage of the early art, then a detailed one of what the game uses now. */

const courier = Courier_Prime({ subsets: ['latin'], weight: ['400', '700'] });
const GAME = '/images/mercy-game';
const CHARS = '/images/mercy-chars';
const NAME_COLOURS = { arman: '#8aaca6', samir: '#aeb8c6', red: '#c9bfb0' };
// as listed on the colour palette page of the Figma file
const PALETTE = [
  ['Core', [['#141013', 'App background'], ['#2b2327', 'Boxes, panels'], ['#e3d8c3', 'Main text'], ['#a39a94', 'Borders, quiet text'], ['#aeb8c6', 'Selection'], ['#b3322a', 'The one red']]],
  ['Speaker names', [['#8aaca6', 'Arman'], ['#aeb8c6', 'Samir'], ['#cd8d7e', 'Representative'], ['#c9bfb0', 'The girl'], ['#af979f', 'Rehan']]],
  ['Text bubbles', [['rgba(43, 35, 39, .68)', 'Box fill', '#2b2327 68%'], ['rgba(163, 154, 148, .55)', 'Box border', '#a39a94 55%'], ['#261f22', 'Pointer fill'], ['#a39a94', 'Pointer edge'], ['#b3322a', 'Corners, triangle'], ['rgba(0, 0, 0, .5)', 'Shadow', '#000000 50%']]],
  ['Backgrounds', [['#0b0c13', 'night ink'], ['#12121a', 'midnight'], ['#1b1920', 'violet charcoal'], ['#222028', 'dusk slate'], ['#2f2225', 'wine shadow'], ['#362a2f', 'dusty plum'], ['#473434', 'old brick'], ['#604138', 'wet clay'], ['#985a39', 'rust amber'], ['#d79255', 'lamp amber']]],
];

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
        <div className="mb-card mb-type">
          <span className="mb-label">Typography</span>
          <span className="mb-aa">Aa</span>
          <span className="mb-face">Courier Prime</span>
          <span>ABCDEFGHIJKLM NOPQRSTUVWXYZ</span>
          <b>abcdefghijklm nopqrstuvwxyz 0123456789</b>
        </div>
        <div className="mb-card mb-palette">
          <span className="mb-label">Colour palette</span>
          {PALETTE.map(([group, colours]) => (
            <div key={group}>
              <span className="mb-note">{group}</span>
              <div className="mb-swatches">
                {colours.map(([css, use, label]) => <span key={use} style={{ '--c': css }}><i />{use}<small>{label ?? css}</small></span>)}
              </div>
            </div>
          ))}
        </div>

        <figure className="mb-place">
          <img className="mb-bg" src={`${GAME}/cabin.webp`} alt="Main menu: a cabin in the woods" loading="lazy" />
          <img className="mb-window" src={`${GAME}/window.webp`} alt="A woman's silhouette in the lit window" loading="lazy" />
          <figcaption>Main menu</figcaption>
        </figure>
        <figure className="mb-place"><img className="mb-bg" src={`${GAME}/bedroom.webp`} alt="The bedroom" loading="lazy" /><figcaption>Bedroom</figcaption></figure>
        <figure className="mb-place"><img className="mb-bg" src={`${GAME}/alley.webp`} alt="The first alley" loading="lazy" /><figcaption>First alley</figcaption></figure>
      </div>
    </div>
  );
}
