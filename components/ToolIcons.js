/* Tool icons: one-colour outlines; Procreate keeps the colour art inside its outline */
const letters = (text) => (
  <>
    <rect x="2" y="2" width="44" height="44" rx="10" fill="none" stroke="currentColor" strokeWidth="2.5" />
    <text x="24" y="32" textAnchor="middle" fontSize="21" fontWeight="700" fill="currentColor">{text}</text>
  </>
);

const TOOLS = [
  ['Figma', (
    <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M24 3h-7a7 7 0 0 0 0 14h7zM24 3h7a7 7 0 0 1 0 14h-7zM24 17h-7a7 7 0 0 0 0 14h7zM24 31h-7a7 7 0 1 0 7 7z" />
      <circle cx="31" cy="24" r="7" />
    </g>
  )],
  ['Photoshop', letters('Ps')],
  ['Illustrator', letters('Ai')],
  ['InDesign', letters('Id')],
  ['Procreate', (
    <>
      {/* only the brush stroke of the image shows: its dark tile is pushed to pure black */}
      <image href="/images/procreate.webp" x="4" y="4" width="40" height="40" style={{ filter: 'contrast(1.4)' }} />
      <rect x="2" y="2" width="44" height="44" rx="10" fill="none" stroke="currentColor" strokeWidth="2.5" />
    </>
  )],
];

export default function ToolIcons() {
  return (
    <ul className="tool-icons">
      {TOOLS.map(([name, drawing]) => (
        <li key={name}>
          <svg viewBox="0 0 48 48" aria-hidden="true">{drawing}</svg>
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}
