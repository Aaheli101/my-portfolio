import { Courier_Prime } from 'next/font/google';

/* Character art for Mercy in Her Wounds, set in the game's own look: its font, colours,
   backgrounds, dialogue box, speech bubble and choice panel (from the game elements file in Figma).
   "Before" is a small collage of the early art, "After" a detailed one of what the game uses now. */

const courier = Courier_Prime({ subsets: ['latin'], weight: ['400', '700'] });
const GAME = '/images/mercy-game';
const CHARS = '/images/mercy-chars';
const NAME_COLOURS = { arman: '#8aaca6', samir: '#aeb8c6', red: '#c9bfb0' };
const PALETTE = [
  ['#141013', 'soil'], ['#2b2327', 'panel'], ['#e3d8c3', 'bone'], ['#a39a94', 'lichen'],
  ['#b3322a', 'rust'], ['#8aaca6', 'Arman'], ['#aeb8c6', 'Samir'], ['#d79255', 'lamp'],
];

function Early({ person, area }) {
  const { key, name, note, variations } = person;
  return (
    <div className={`mb-early mb-${area}`}>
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
  const woman = by(after, 'red');

  return (
    <div className={`mb ${courier.className}`}>
      <div className="char-stage-name">Before</div>
      <div className="mb-board mb-before">
        {[['young', 'a'], ['girl', 'b'], ['doctor', 'c'], ['hat', 'd']].map(([key, area]) => <Early key={key} person={by(before, key)} area={area} />)}
      </div>

      <div className="char-stage-name">After</div>
      <div className="mb-board mb-after">
        {/* a gameplay screen put together from the real layers */}
        <div className="mb-scene mb-wide">
          <img className="mb-bg" src={`${GAME}/room.webp`} alt="The interrogation room, with Arman on the left and Samir on the right" loading="lazy" />
          <img className="mb-sprite left" src={`${GAME}/arman.webp`} alt="" loading="lazy" />
          <img className="mb-sprite right" src={`${GAME}/samir.webp`} alt="" loading="lazy" />
          <div className="mb-box mb-dialogue">
            <span className="mb-speaker" style={{ color: NAME_COLOURS.arman }}>Arman</span>
            <span className="mb-line">Rehan. Twenty-three. Engineering degree, this year. Seven point one. No job. Did I miss anything?</span>
            <i className="mb-next" />
          </div>
        </div>

        <Sheet person={by(after, 'arman')} />
        <Sheet person={by(after, 'samir')} />

        <div className="mb-scene mb-court">
          <img className="mb-bg" src={`${GAME}/courtyard.webp`} alt="The courtyard at night, a figure standing in the archway" loading="lazy" />
          <img className="mb-figure" src={`${GAME}/figure-far.webp`} alt="" loading="lazy" />
          <div className="mb-box mb-mono"><span className="mb-line">I go back.</span><i className="mb-next" /></div>
        </div>
        <div className="mb-card mb-woman" style={{ '--who': NAME_COLOURS.red }}>
          <span className="mb-name">{woman.name}</span>
          <span className="mb-note">{woman.note}</span>
          <img className="mb-woman-main" src={`${GAME}/woman.webp`} alt={woman.name} loading="lazy" />
          <div className="mb-grid">
            {woman.variations.map((v) => (
              <figure key={v}><img src={`${CHARS}/red-${v}.webp`} alt={`${woman.name}, ${v}`} loading="lazy" /><figcaption>{v}</figcaption></figure>
            ))}
          </div>
        </div>

        <div className="mb-card mb-elements">
          <span className="mb-label">Choice panel</span>
          <div className="mb-box mb-choices">
            <span className="mb-choice"><b>1</b> Y-yes, sir. That’s right.</span>
            <span className="mb-choice hover"><b>2</b> Say nothing.</span>
          </div>
          <span className="mb-label">Speech bubble</span>
          <div className="mb-box mb-bubble">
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
          <div className="mb-swatches">
            {PALETTE.map(([hex, use]) => <span key={hex} style={{ '--c': hex }}><i />{use}<small>{hex}</small></span>)}
          </div>
        </div>

        <figure className="mb-place mb-cabin">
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
