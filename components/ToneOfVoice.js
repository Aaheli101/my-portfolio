/* Dooby's Care tone of voice: what the brand is and is not, and where it sits between pairs of words. */

const WORDS = [
  ['is', 'It is', ['Reliable', 'Calm', 'Innocent', 'Fun', 'Subtle']],
  ['not', 'It is not', ['Loud', 'Energetic', 'Serious', 'Aggressive']],
];
// left word, right word, where the dot sits (0 = left, 100 = right)
const SPECTRUM = [
  ['Energetic', 'Calm', 92],
  ['Loud', 'Quiet', 67],
  ['Simple', 'Complex', 26],
  ['Laidback', 'Aggressive', 16],
  ['Basic', 'Expensive', 58],
];

export default function ToneOfVoice() {
  return (
    <section className="fr-labelled tone">
      <h2 className="label">Tone of voice</h2>
      <h3>Is or is not</h3>
      <div className="tone-words">
        {WORDS.map(([kind, title, words]) => (
          <div key={kind} className={`tone-${kind}`}>
            <h4>{title}</h4>
            <ul>{words.map((word) => <li key={word}>{word}</li>)}</ul>
          </div>
        ))}
      </div>
      <h3>Brand personality spectrum</h3>
      <ul className="tone-cards">
        {SPECTRUM.map(([left, right, at], i) => (
          <li key={left} className={`tone-card c${i + 1}`} aria-label={`Between ${left} and ${right}: nearer ${at > 50 ? right : left}`}>
            <span className="tone-num">{String(i + 1).padStart(2, '0')}</span>
            <img src="/images/dooby/logo-dog.png" alt="" />
            <div>
              <span className="tone-ends"><span>{left}</span><span>{right}</span></span>
              <span className="tone-line"><i style={{ left: `${at}%` }} /></span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
