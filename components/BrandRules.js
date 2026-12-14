/* Dooby's Care brand guideline: the clear space around the logo, then the things not to do with it.
   The logo in the examples is one mask (logo-mask.png) coloured by CSS, so each mistake is easy to see. */

const AVOID = [
  ['stretch', 'Don’t stretch or squash it'],
  ['tilt', 'Don’t tilt it'],
  ['recolour', 'Don’t change its colours'],
  ['effects', 'Don’t add shadows or effects'],
  ['swap', 'Don’t rearrange its parts'],
  ['busy', 'Don’t place it on a busy photo'],
];

export default function BrandRules() {
  return (
    <section className="fr-labelled brand-rules">
      <h2 className="label">Brand guideline</h2>
      <h3>Clear space</h3>
      <figure>
        <div className="shot still image">
          <img src="/images/dooby/clear-space.jpg" width="1230" height="642" alt="The Dooby’s Care logo with a margin the size of the capital D on every side" loading="lazy" />
        </div>
        <figcaption>Keep a space the size of the capital D clear on every side of the logo.</figcaption>
      </figure>
      <h3>Things to avoid</h3>
      <ul>
        {AVOID.map(([kind, text]) => (
          <li key={kind}>
            <figure>
              <div className={`avoid avoid-${kind}`} aria-hidden="true">
                {kind === 'swap'
                  ? <span className="parts"><i className="word" style={{ aspectRatio: '978 / 481', flex: 978 }} /><i className="dog" style={{ aspectRatio: '546 / 481', flex: 546 }} /></span>
                  : <span><i style={{ aspectRatio: '1586 / 481' }} /></span>}
                <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0L100 100M100 0L0 100" /></svg>
              </div>
              <figcaption>{text}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
