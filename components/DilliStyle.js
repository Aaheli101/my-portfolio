/* Type and colour of the Dilli Personified book. The specimens are headings cut from the spreads
   (the fonts are licensed, so they are shown as pictures); the colours are the ones the spreads and cover use. */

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

export default function DilliStyle() {
  return (
    <div className="dp">
      <section className="dp-row">
        <h2 className="label">Typography</h2>
        <div className="dp-fonts">
          {FONTS.map(([file, name]) => (
            <figure key={file}>
              <span><img src={`/images/publication/type/${file}.webp`} alt={`Heading set in ${name}`} loading="lazy" /></span>
              <figcaption>{name}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="dp-row">
        <h2 className="label">Colour palette</h2>
        <div className="dp-swatches">
          {PALETTE.map((hex) => <span key={hex} style={{ background: hex, color: DARK_TEXT.includes(hex) ? '#1d1d1d' : '#efefef' }}>{hex}</span>)}
        </div>
      </section>
    </div>
  );
}
