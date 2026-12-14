/* Dooby's Care tone of voice: what the brand is and is not, and where it sits between pairs of words. */

const WORDS = [
  ['is', 'It is', ['Reliable', 'Calm', 'Innocent', 'Fun', 'Subtle']],
  ['not', 'It is not', ['Loud', 'Energetic', 'Serious', 'Aggressive']],
];
// what the brand leans towards, pair by pair
const LEANS = ['Calm', 'Quiet', 'Simple', 'Laidback', 'Expensive'];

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
        {LEANS.map((word, i) => (
          <li key={word} className={`tone-card c${i + 1}`}>
            <span className="tone-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="tone-word">{word}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
