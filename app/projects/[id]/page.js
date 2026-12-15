import Link from 'next/link';
import { notFound } from 'next/navigation';
import BeforeAfter from '@/components/BeforeAfter';
import BookViewer from '@/components/BookViewer';
import BrandRules from '@/components/BrandRules';
import ToneOfVoice from '@/components/ToneOfVoice';
import DilliStyle from '@/components/DilliStyle';
import MercyBoard from '@/components/MercyBoard';
import Home2Home from '@/components/Home2Home';
import Brand from '@/components/Brand';
import CaseEffects from '@/components/CaseEffects';
import Carousel from '@/components/Carousel';
import Menu from '@/components/Menu';
import Tags from '@/components/Tags';
import TextReveal from '@/components/TextReveal';
import { PROJECTS } from '@/lib/projects';
import stuckInTheHouse from '@/lib/stuckInTheHouse.json';

const SCRIPTS = { stuckInTheHouse }; // one entry per paragraph; scene headings start with SCENE

/* one template for every project: /projects/01 */
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(PROJECTS).map((id) => ({ id }));

export async function generateMetadata({ params }) {
  const { id } = await params;
  return { title: `${PROJECTS[id]?.title ?? 'Project'} — Aaheli` };
}

const SECTIONS = [
  ['brief', 'Brief'], ['background', 'Background'], ['problem', 'Problem'], ['process', 'Process'],
  ['final', 'Final product'], ['reflections', 'Reflections'],
];

export default async function Project({ params }) {
  const { id } = await params;
  if (!Object.hasOwn(PROJECTS, id)) notFound();
  const project = PROJECTS[id];
  const brief = project.brief ?? 'One sentence on what this project is and who it is for.';

  // the case-study sections from Background down (shared by both layouts)
  const backgroundBlock = (anchor) => (
    <section id={anchor}>
      {!project.hideBackgroundLabel && <h2 className="label">{project.backgroundLabel ?? 'Background'}</h2>}
      <p>{project.backgroundText ?? 'Describe the situation before the project began and why you were brought in.'}</p>
    </section>
  );
  const backgroundSection = backgroundBlock('background');
  const reflectionsSection = project.reflections && (
    <section id="reflections">
      <h2 className="label">{project.reflectionsTitle ?? 'Reflections'}</h2>
      {project.reflections.map((text) => <p key={text}>{text}</p>)}
    </section>
  );
  // Film Making: the script sits right under the cast carousel instead of in the text sections
  const scriptUnderCarousel = !!project.script && !project.legacyLayout;
  const problemSection = (
    <section id="problem">
        <h2 className="label">{project.problemsLabel ?? 'Problem'}</h2>
        {(project.problemsIntro ?? 'Explain how you found the problems.') && <p>{project.problemsIntro ?? 'Explain how you found the problems.'}</p>}
        {project.script && (
          <>
            <h4>{project.script.title}</h4>
            {project.script.pdf && <a className="video-link script-link" href={project.script.pdf} target="_blank" rel="noopener noreferrer">View script (PDF) ↗</a>}
            {/* pages of the PDF on the left, the full text on the right */}
            <div className="script-wrap">
              {project.script.previews?.map((src, i) => (
                <div key={src} className="script-page">
                  <img src={src} alt={`Page ${i + 1} of the ${project.script.title} script`} loading="lazy" />
                </div>
              ))}
              {/* long, so it scrolls inside its own box */}
              <div className="script" tabIndex={0} role="region" aria-label={`Script of ${project.script.title}`}>
                {SCRIPTS[project.script.text].map((line, i) => (
                  <div key={i} className={line.startsWith('SCENE ') ? 'scene' : 'line'}>{line}</div>
                ))}
              </div>
            </div>
          </>
        )}
        {project.problems?.length !== 0 && (
          <div className="problems">
            {(project.problems ?? ['First', 'Second', 'Third', 'Fourth'].map((n) => ({ title: `${n} ${project.problemsNoun ?? 'problem'}` }))).map((p, i) => (
              <article key={i}><b>{i + 1}</b><h4>{p.title}</h4><p>{p.text ?? 'What it was and why it mattered.'}</p></article>
            ))}
          </div>
        )}
    </section>
  );
  const restBody = (
    <>
      {!scriptUnderCarousel && problemSection}

      {project.inspirations && <section id="inspirations">
        <h2 className="label">Inspirations</h2>
        {project.inspirations.map(([title, shots]) => (
          <div key={title}>
            <h5 className="explore-title">{title}</h5>
            <div className="inspo-shots">
              {shots.map(([file, width, height, caption]) => (
                <figure key={file}>
                  <a href={`/images/mercy-inspo/${file}.webp`} target="_blank" rel="noopener noreferrer">
                    <img src={`/images/mercy-inspo/${file}.webp`} alt={`${title}: ${caption}`} width={width} height={height} loading="lazy" />
                  </a>
                  <figcaption>{caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </section>}

      {!project.hideProcess && <section id="process">
        <h2 className="label">Process</h2>
        {!project.emptyProcess && <>
        {!project.hideResearch && <div className="step"><b>01</b><div><h4>Research</h4><p>{project.researchText ?? 'What you looked at and what you learned.'}</p>{!project.researchText && <div className="shot sample-wire">Image</div>}</div></div>}
        {/* top-to-bottom charts, between Research and Exploration; a click opens one at full size */}
        {project.flows?.map(([name, file, width, height]) => {
          const src = `/images/mercy-flow/${file}.webp`;
          return (
            <div key={file} className="flow">
              <h5 className="explore-title">{name}</h5>
              <a className="flow-chart" href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${name.toLowerCase()} chart at full size`}>
                <img src={src} width={width} height={height} alt={`${project.title} ${name.toLowerCase()} chart`} loading="lazy" />
              </a>
            </div>
          );
        })}
        <div className="step"><b>{project.hideResearch ? '01' : '02'}</b><div><h4>Exploration</h4>
          {project.characters ? <h5 className="explore-title">Interface explorations</h5> : <p>The directions you tried.</p>}
          {project.uiScreens
            ? <div className="version-shots ui-shots">
                {project.wireframe && (
                  <a className="wire-shot" href={project.wireframe} target="_blank" rel="noopener noreferrer" aria-label="Open the wireframe at full size">
                    <img src={project.wireframe} alt={`${project.title} wireframe: a character, a speech box and a progress bar`} width="1396" height="928" loading="lazy" />
                  </a>
                )}
                {project.uiScreens.map((what, i) => (
                  <a key={what} href={`/images/mercy-ui/ui-${i + 1}.jpg`} target="_blank" rel="noopener noreferrer">
                    <img src={`/images/mercy-ui/ui-${i + 1}.jpg`} alt={`In-game UI: ${what}`} width="1600" height="900" loading="lazy" />
                  </a>
                ))}
              </div>
            : <div className="shot sample-system">Image</div>}
          {project.versions && (
            <ol className="versions version-grid">
              {project.versions.map(([n, name, shots]) => (
                <li key={n} className={shots.length > 1 ? 'two' : undefined}>
                  <p className="version-name"><b>{n}</b> {name}</p>
                  <div className="version-shots">
                    {shots.map(([kind, what]) => (
                      <a key={kind} href={`/images/mercy-versions/${n}-${kind}.jpg`} target="_blank" rel="noopener noreferrer">
                        <img src={`/images/mercy-versions/${n}-${kind}.jpg`} alt={`${name}: ${what}`} width="960" height="540" loading="lazy" />
                      </a>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          )}
          {project.storyboard && <>
            <h5 className="explore-title">Storyboarding</h5>
            <div className="version-shots ui-shots">
              {project.storyboard.map((what, i) => (
                <a key={what} href={`/images/mercy-story/story-${i + 1}.webp`} target="_blank" rel="noopener noreferrer">
                  <img src={`/images/mercy-story/story-${i + 1}.webp`} alt={`Storyboard: ${what}`} width="960" height="540" loading="lazy" />
                </a>
              ))}
            </div>
          </>}
          {project.wireframes && <>
            <h5 className="explore-title">Wireframes</h5>
            <div className="version-shots ui-shots wire-grid">
              {project.wireframes.map((name, i) => {
                const src = `/images/mercy-wire/wire-${String(i + 1).padStart(2, '0')}.webp`;
                return (
                  <figure key={name}>
                    <a href={src} target="_blank" rel="noopener noreferrer">
                      <img src={src} alt={`Wireframe: ${name}`} width="600" height="338" loading="lazy" />
                    </a>
                    <figcaption><b>{String(i + 1).padStart(2, '0')}</b> {name}</figcaption>
                  </figure>
                );
              })}
            </div>
          </>}
          {project.characters && <>
            <h5 className="explore-title">Character explorations</h5>
            <MercyBoard stages={project.characters} />
          </>}</div></div>
        {!project.shortProcess && <>
        <div className="step"><b>03</b><div><h4>Design</h4><p>The decision you made and why.</p>
          {!project.versions && <div className="shot thumb-01">Image</div>}</div></div>
        <div className="step"><b>04</b><div><h4>Testing</h4>
          {!project.testingEmpty && <>
          <p>Who tried it and what you changed.</p>
          <blockquote>“A quote from a user or teammate goes here.”<cite>— Who said it</cite></blockquote>
          </>}
        </div></div>
        </>}
        </>}
      </section>}

      {!project.hideFinal && <section id="final">
        <h2 className="label">Final product</h2>
        <p>{project.finalText ?? 'Summarise the biggest change.'}</p>
        {project.download && <a className="video-link download-link" href={project.download} download>Click to download ↓</a>}
        {project.noFinalMedia ? null : project.playthrough
          ? <div className="shot still video-file">
              <video src={project.playthrough} controls playsInline preload="metadata" aria-label={`${project.title} playthrough`} />
            </div>
          : project.noBeforeAfter ? <div className="shot still">{project.finalPlaceholder ?? 'Final film'}</div> : <BeforeAfter />}
      </section>}

      {reflectionsSection}
    </>
  );
  const overview = (
    <section id="overview">
      <h2 className="label">{project.overviewLabel ?? 'Project overview'}</h2>
      {[project.overviewText ?? 'Describe what the game is, who it is for and what you set out to make.'].flat().map((text) => <p key={text}>{text}</p>)}
    </section>
  );
  const body = <>{!project.noOverview && backgroundSection}{restBody}</>;
  // a short description under one of the videos (Film Making has one per film)
  const about = (text) => text && (
    <div className="wide-body fr-body fr-inline fr-about">
      <section><h2 className="label">About the film</h2><p>{text}</p></section>
    </div>
  );

  // a 16:9 slot that plays a YouTube video, or shows a placeholder until a link is added
  const slot = (videoId, placeholder, asCard) => videoId && asCard
    ? <a className="shot still video-card" href={`https://youtu.be/${videoId}`} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${project.title} video on YouTube`}>
        {/* YouTube's own thumbnail; plays on YouTube because this video can't be embedded */}
        <img src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`} alt="" loading="lazy" />
        <span className="play" aria-hidden="true" />
        <span className="watch">Watch on YouTube ↗</span>
      </a>
    : videoId
    ? <><div className="shot still video">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}`}
          title={`${project.title} (video)`}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      {/* always works, even if YouTube won't play the video inside the page */}
      <a className="video-link" href={`https://youtu.be/${videoId}`} target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
      </>
    : <div className="shot still">{placeholder}</div>;

  // the original "Up next" cards, shared by every layout
  const upNext = (
    <section className="next">
      <h2 className="label">Up next</h2>
      <div id="up-next">
        {Object.entries(PROJECTS).filter(([other]) => other !== id).map(([other, next]) => (
          <Link key={other} className={`project p-${other}`} href={`/projects/${other}`}>
            <div className={`thumb thumb-${other}`}><span className="thumb-bar"><b>{next.title}</b><i>( {next.tags.slice(0, 2).join(', ')} )</i></span></div>
            <h4>{next.title}</h4>
            <Tags tags={next.tags} />
          </Link>
        ))}
      </div>
    </section>
  );

  /* layout 'framer' (every project): big title, brief + details row, full-width media, two half-width media,
     another full-width media, the sections, then the original "Up next" cards. Add legacyLayout: true to a project to use the old formats. */
  if (!project.legacyLayout) {
    const media = (src, alt) => src.endsWith('.mp4')
      ? <div className="shot still image"><video src={src} autoPlay muted loop playsInline preload="auto" aria-label={alt} /></div>
      : <div className="shot still image"><img src={src} alt={alt} /></div>;
    const first = project.video ? slot(project.video, 'Film still')
      : project.firstImage ? media(project.firstImage, `${project.title} (main menu)`)
      : <div className="shot still">{project.stillLabel ?? 'Image'}</div>;
    const third = project.video2 ? slot(project.video2, 'Add a link', true)
      : project.showcase ? <div className="shot still video-file"><video src={project.showcase} autoPlay muted loop controls playsInline preload="auto" aria-label={`${project.title} showcase`} /></div>
      : <div className="shot still">{project.stillLabel ?? 'Image'}</div>;
    return (
      <div className={`case fr case-${id}`} key={id} data-accent={project.accent ? '' : undefined} style={project.accent ? { '--accent': project.accent } : undefined}>
        <Menu />
        <Link className="back back-float" href="/#works">‹ Back</Link>
        <TextReveal />

        <header className="fr-head">
          <h1 className={`title t-${id}`}>{project.title}</h1>
          <div className="fr-intro">
            <p className="fr-brief">{brief}</p>
            <dl className="fr-meta">
              <div><dt>Client</dt><dd>{project.client ?? 'Client or context'}</dd></div>
              <div><dt>{project.yearLabel ?? 'Year'}</dt><dd>{project.year ?? 'Year'}</dd></div>
              <div><dt>Tools</dt><dd>{project.tools ?? 'What you used'}</dd></div>
              <div><dt>{project.roleLabel ?? 'Role'}</dt><dd>{project.role ?? 'Your role'}</dd></div>
              {project.team && <div><dt>Team</dt><dd>{project.team}</dd></div>}
            </dl>
          </div>
        </header>

        {project.caseStudy ? <Home2Home /> : project.rows ? (
          <div className="fr-media fr-rows">
            {project.rows.map((entry, r) => {
              if (entry.overview) return <div key={r} className="wide-body fr-body fr-inline">{overview}</div>;
              if (entry.credits) {
                return (
                  <div key="credits" className="wide-body fr-body fr-inline image-credits">
                    <section><h3>Image credits</h3><p>{entry.credits}</p></section>
                  </div>
                );
              }
              if (entry.reflection) {
                return (
                  <div key={r} className="wide-body fr-body fr-inline">
                    <section id="reflection">
                      <h2 className="label">Reflection</h2>
                      {project.reflection.map((text) => <p key={text}>{text}</p>)}
                    </section>
                  </div>
                );
              }
              if (entry.style) return <DilliStyle key={r} note={project.typeNote} paletteNotes={project.paletteNotes} />;
              if (entry.book) {
                return (
                  <section key={r} className="fr-book">
                    {entry.heading && <h2 className="label">{entry.heading}</h2>}
                    <BookViewer pages={entry.book} dir={project.imageDir} title={project.title} />
                  </section>
                );
              }
              if (entry.video) {
                return (
                  <div key={r} className="fr-one">
                    <div className="shot still image"><video src={entry.video} autoPlay muted loop playsInline preload="metadata" aria-label={`${project.title} showreel`} /></div>
                  </div>
                );
              }
              if (entry.collage) {
                return (
                  <div key={r} className="fr-collage">
                    {entry.collage.map((file) => {
                      const n = Number(file.match(/\d+/)[0]);
                      const src = `${project.imageDir}/${file}`;
                      return (
                        <a key={file} href={src} target="_blank" rel="noopener noreferrer">
                          <img src={src} alt={`${project.title}, spread ${n}`} loading="lazy" />
                        </a>
                      );
                    })}
                  </div>
                );
              }
              if (entry.carousel) {
                return (
                  <section key={r} className="fr-carousel">
                    {entry.heading && <h2 className="label">{entry.heading}</h2>}
                    <Carousel plain label={entry.label} images={entry.carousel.map((file) => ({ src: `/images/dooby/${file}`, alt: `${project.title}: ${entry.label}` }))} />
                  </section>
                );
              }
              if (entry.rules) return <BrandRules key={r} />;
              if (entry.tone) return <ToneOfVoice key={r} />;
              if (entry.swatches) {
                const block = (c) => (
                  <div key={c.hex} className="swatch" style={{ background: c.hex, color: c.fg }}>
                    {c.role && <em>{c.role}</em>}
                    <strong>{c.name}</strong>
                    <span>{c.hex}</span>
                  </div>
                );
                return (
                  <section key={r} className="fr-labelled">
                    <h2 className="label">{entry.label}</h2>
                    {entry.text && <p className="why">{entry.text}</p>}
                    <div className="swatches">
                      {entry.swatches.map((c, i) => Array.isArray(c) ? <div key={i} className="swatch-stack">{c.map(block)}</div> : block(c))}
                    </div>
                  </section>
                );
              }
              if (entry.label && entry.files) {
                return (
                  <section key={r} className="fr-labelled">
                    <h2 className="label">{entry.label}</h2>
                    {entry.text && <p className="why">{entry.text}</p>}
                    {(() => {
                      const shots = entry.files.map((file) => (
                        <div key={file} className="shot still image">
                          <img src={`/images/dooby/${file}`} alt={`${project.title}: ${entry.label}`} loading="lazy" />
                        </div>
                      ));
                      return entry.grid ? <div className="fr-pair">{shots}</div> : shots;
                    })()}
                  </section>
                );
              }
              const row = Array.isArray(entry) ? entry : entry.files;
              return (
                <div key={r} className={`${row.length > 1 ? 'fr-pair fr-pair-auto' : 'fr-one'}${entry.join === true ? ' fr-join' : ''}`}>
                  {row.map((file) => (
                    <div key={file} className="shot still image">
                      <img src={`${project.imageDir ?? '/images/dooby'}/${file}`} alt={project.imageDir ? `${project.title}, ${file.replace(/\.\w+$/, '').replace('-', ' ')}` : `${project.title} brand identity`} loading={r < 2 ? 'eager' : 'lazy'} />
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        ) : (
        <div className="fr-media">
          {project.videoHeading && <h2 className="label video-head">{project.videoHeading}</h2>}
          {first}
          {about(project.aboutFilm)}
          {project.overviewAfterFirst && <div className="wide-body fr-body fr-inline">{overview}{project.backgroundText && backgroundSection}</div>}
          {project.carousel && (
            <section className="fr-carousel">
              <h2 className="label">{project.carousel.heading}</h2>
              <Carousel images={project.carousel.images} label={project.carousel.label} />
            </section>
          )}
          {scriptUnderCarousel && problemSection}
          {!project.noStills && (
            <div className="fr-pair">
              <div className="shot still">{project.stillLabel ?? 'Image'}</div>
              <div className="shot still">{project.stillLabel ?? 'Image'}</div>
            </div>
          )}
          {project.video2Heading && <h2 className="label video-head">{project.video2Heading}</h2>}
          {third}
          {about(project.aboutFilm2)}
          {project.stills && (
            <section className="fr-carousel fr-stills">
              <h2 className="label">{project.stills.heading}</h2>
              <Carousel plain bare images={project.stills.images} label={project.stills.label} />
            </section>
          )}
        </div>
        )}

        {!project.noText && <main className="wide-body fr-body">{project.overviewAfterFirst ? restBody : <>{!project.noOverview && overview}{body}</>}</main>}

        <div className="thank-you">Thank you</div>
        <div className="case-next">{upNext}</div><p className="credit">© 2026 Aaheli Banerjee</p>
      </div>
    );
  }

  /* layout 'wide' (trial, like the Gaston reference): big title, brief + details side by side, wide images.
     Set layout: 'split' (or remove it) in lib/projects.js to go back to the pinned side panel. */
  if (project.noRail && project.layout === 'wide') {
    return (
      <div className={`case case-${id}`} key={id}>
        <Menu />
        <Link className="back back-float" href="/#works">‹ Back</Link>

        <TextReveal />
        <header className="wide-head">
          <p className="client">{project.client ?? 'Client or context'}</p>
          <h1 className={`title t-${id}`}>{project.title}</h1>
          <Tags tags={project.tags} />
          <div className="wide-intro">
            <div>
              <h2 className="label">Brief</h2>
              <p className="lead">{brief}</p>
            </div>
            <dl className="meta">
              <div><dt>Category</dt><dd>{project.tags[0]}</dd></div>
              <div><dt>My role</dt><dd>{project.role ?? 'Your role'}</dd></div>
              <div><dt>Timeline</dt><dd>Start – end</dd></div>
              <div><dt>Team</dt><dd>{project.team ?? 'Who you worked with'}</dd></div>
              <div><dt>Tools</dt><dd>{project.tools ?? 'What you used'}</dd></div>
            </dl>
          </div>
        </header>

        <div className="wide-stills">
          {slot(project.video, 'Film still')}
        </div>

        <main className="wide-body">{backgroundSection}</main>

        {/* a second slot of the same size, to attach a link to (set video2 in lib/projects.js) */}
        <div className="wide-stills">
          {slot(project.video2, 'Add a link', true)}
        </div>

        {/* after the second block: another Background, then Reflections (the other sections are left out of this page) */}
        <main className="wide-body">{backgroundBlock('background-2')}{reflectionsSection}</main>

        <div className="case-next">{upNext}</div><p className="credit">© 2026 Aaheli Banerjee</p>
      </div>
    );
  }

  /* noRail projects: info panel stays on the left while the work scrolls on the right */
  if (project.noRail) {
    return (
      <div className={`case case-${id}`} key={id}>
        <Menu />
        <Link className="back back-float" href="/#works">‹ Back</Link>

        <TextReveal />
        <div className="case-split">
          <aside className="info">
            <p className="client">{project.client ?? 'Client or context'}</p>
            <h1 className={`title t-${id}`}>{project.title}</h1>
            <Tags tags={project.tags} />

            <dl className="meta">
              <div><dt>Category</dt><dd>{project.tags[0]}</dd></div>
              <div><dt>My role</dt><dd>{project.role ?? 'Your role'}</dd></div>
              <div><dt>Timeline</dt><dd>Start – end</dd></div>
              <div><dt>Team</dt><dd>{project.team ?? 'Who you worked with'}</dd></div>
              <div><dt>Tools</dt><dd>{project.tools ?? 'What you used'}</dd></div>
            </dl>

            <h2 className="label">Brief</h2>
            <p className="lead">{brief}</p>
          </aside>

          <main className="stack">
            {project.overviewFirst && overview}
            {project.videoHeading && <h2 className="label video-head">{project.videoHeading}</h2>}
            {project.video ? slot(project.video, 'Film still') : project.firstImage
              ? <div className="shot still image">
                  {project.firstImage.endsWith('.mp4')
                    ? <video src={project.firstImage} autoPlay muted loop playsInline preload="auto" aria-label={`${project.title} main menu`} />
                    : <img src={project.firstImage} alt={`${project.title} (main menu)`} />}
                </div>
              : <div className="shot still">{project.stillLabel ?? 'Film still'}</div>}
            {!project.overviewFirst && overview}
            {project.video2Heading && <h2 className="label video-head">{project.video2Heading}</h2>}
            {project.video2 ? slot(project.video2, 'Add a link', true) : project.showcase
              ? <div className="shot still video-file">
                  <video src={project.showcase} autoPlay muted loop controls playsInline preload="auto" aria-label={`${project.title} showcase`} />
                </div>
              : <div className="shot still">{project.stillLabel ?? 'Film still'}</div>}
            {body}
          </main>
        </div>
        <div className="case-next">{upNext}</div><p className="credit">© 2026 Aaheli Banerjee</p>
      </div>
    );
  }

  const facts = (
    <dl className="facts">
      <div><dt>My role</dt><dd>{project.role ?? 'Your role'}</dd></div>
      <div><dt>Timeline</dt><dd>Start – end</dd></div>
      <div><dt>Team</dt><dd>{project.team ?? 'Who you worked with'}</dd></div>
      <div><dt>Tools</dt><dd>{project.tools ?? 'What you used'}</dd></div>
    </dl>
  );

  return (
    <div className={`case case-${id}`} key={id}>
      <Brand href="/" />

      <div className={`shot hero-bar thumb-${id}`}>Hero image</div>

      <div className="layout">
        <aside className="rail">
          <div className="rail-body">
            <Link className="back" href="/#works">‹ Back</Link>
            <nav>
              {SECTIONS.map(([anchor, label]) => <a key={anchor} href={`#${anchor}`}>{label}</a>)}
            </nav>
          </div>
        </aside>

        <main className="column">
          <p className="client">{project.client ?? 'Client or context'}</p>
          <h1 className={`title t-${id}`}>{project.title}</h1>
          <Tags tags={project.tags} />

          <section id="brief">
            <h2 className="label">Brief</h2>
            <p className="lead">{brief}</p>
            {!project.brief && <p>Two or three sentences on what you did, what changed, and the result.</p>}
            {facts}
          </section>

          {body}

          <section className="next">
            <h2 className="label">Up next</h2>
            <div id="up-next">
              {Object.entries(PROJECTS).filter(([other]) => other !== id).map(([other, next]) => (
                <Link key={other} className={`project p-${other}`} href={`/projects/${other}`}>
                  <div className={`thumb thumb-${other}`}><span className="thumb-bar"><b>{next.title}</b><i>( {next.tags.slice(0, 2).join(', ')} )</i></span></div>
                  <h4>{next.title}</h4>
                  <Tags tags={next.tags} />
                </Link>
              ))}
            </div>
          </section>
        </main>
      </div>

      <CaseEffects />
      <TextReveal />
    </div>
  );
}
