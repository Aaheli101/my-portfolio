/* Type and colour of the Dilli Personified book. The specimens are pictures drawn from the fonts
   (they are licensed, so the site can't load them); the colours are the ones the spreads and cover use. */

const FONTS = [
  ['trajan', 'Trajan Pro 3'],
  ['avantgarde', 'ITC Avant Garde Gothic Pro'],
  ['azo', 'Azo Sans'],
  ['helvetica', 'Helvetica LT Pro'],
];
const PALETTE = [
  '#fbd506', '#e1aa39', '#bd4530', '#913931', '#6b2318',
  '#5d4a42', '#757138', '#231f20', '#a8a29e', '#ffffff',
];
const DARK_TEXT = ['#fbd506', '#e1aa39', '#a8a29e', '#ffffff'];

const textOn = (hex) => DARK_TEXT.includes(hex) ? '#1d1d1d' : '#efefef';

// every colour code in a sentence is marked with that colour
const highlight = (text) => text.split(/(#[0-9a-f]{6})/i).map((part, i) => i % 2
  ? <mark key={i} className="dp-code" style={{ background: part, color: textOn(part.toLowerCase()) }}>{part}</mark>
  : part);

export default function DilliStyle({ note, paletteNotes }) {
  return (
    <div className="dp">
      <section className="dp-row dp-stack">
        <h2 className="label">Typography</h2>
        {note && <p className="dp-note">{note}</p>}
        <div className="dp-fonts">
          {FONTS.map(([file, name]) => (
            <img key={file} src={`/images/publication/type/${file}.webp`} width="900" height="900" alt={`${name}: Aa, upper and lower case letters and numbers`} loading="lazy" />
          ))}
        </div>
      </section>
      <section className="dp-row dp-palette">
        <h2 className="label">Colour palette</h2>
        <div className="dp-swatches">
          {PALETTE.map((hex) => <span key={hex} style={{ background: hex, color: DARK_TEXT.includes(hex) ? '#1d1d1d' : '#efefef' }}>{hex}</span>)}
        </div>
        <div className="dp-reasons">
          {paletteNotes?.map((text) => <p key={text} className="dp-note">{highlight(text)}</p>)}
        </div>
      </section>
    </div>
  );
}
