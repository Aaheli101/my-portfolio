import Link from 'next/link';
import CatGame from '@/components/CatGame';
import Clock from '@/components/Clock';
import Greeting from '@/components/Greeting';
import HomeEffects from '@/components/HomeEffects';
import Menu from '@/components/Menu';
import SocialIcons from '@/components/SocialIcons';
import SoundButton from '@/components/SoundButton';
import Tags from '@/components/Tags';
import TextReveal from '@/components/TextReveal';
import ToolIcons from '@/components/ToolIcons';
import { PROJECTS, SIDE_QUESTS } from '@/lib/projects';

const SERVICES = [
  ['UI/UX Design', 'Thoughtful experiences, shaped around the people who use them.'],
  ['Brand Identity Design', 'Visually communicating and storytelling about a brand to the audience.'],
  ['Product Design', 'Tools I usually use', true], // true: wide card with the tool icons
];

export default function Home() {
  return (
    <>
      {/* the name in the corner; clicking it opens the menu */}
      <Menu />
      {/* stays in the top-right corner of the home page while scrolling */}
      <SoundButton />
      {/* the intro text slides in as you scroll to it */}
      <TextReveal selector=".about p" />

      {/* ============ START SCREEN ============ */}
      <section className="intro" id="intro">
        <div className="tiles-bg" aria-hidden="true" />

        <div className="intro-left">
          <header className="intro-top" />

          <div>
            <Greeting />
            <p className="tagline">Designing experiences. Shaping stories</p>
            <a className="pill" href="#contact"><span>Contact me</span></a>
          </div>

          <footer className="intro-bottom">
            <a className="scroll-cue" href="#home">
              Scroll <svg viewBox="0 0 18 17" aria-hidden="true"><path d="M1 1.5 9 8.5l8-7M1 8.5l8 7 8-7" /></svg>
            </a>
          </footer>
        </div>

        <p className="home-credit start-credit">© 2026 Aaheli Banerjee</p>

        <div className="intro-art" aria-hidden="true">
          <canvas id="halftone" />
          {/* shown only if the 3D bunny cannot be drawn */}
          <svg className="art-star" viewBox="0 0 24 24">
            <path fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" d="M12 2.5v6M12 15.5v6M2.5 12h6M15.5 12h6M5.3 5.3l4.2 4.2M14.5 14.5l4.2 4.2M18.7 5.3l-4.2 4.2M9.5 14.5l-4.2 4.2" />
          </svg>
        </div>
      </section>

      {/* ============ PORTFOLIO ============ */}
      <main className="portfolio" id="home">
        {/* the section links sit in a column beside the big title (below it on phones) */}
        <header className="portfolio-head">
          <nav className="topbar" aria-label="Sections">
            {[['Intro', '#about'], ['Works', '#works'], ['Skills', '#skills'], ['Sides', '#archive']].map(([name, href]) => (
              <a key={name} className="chip caps" href={href}>{name}</a>
            ))}
          </nav>

          <h2 className="display">MY PORTFOLIO</h2>
        </header>

        <div className="boxes"><canvas id="boxes" aria-hidden="true" /></div>
        <p className="fish-hint"><span className="hint-wide">click near the fish with sound on.</span><span className="hint-touch">drag the fish or click near it with sound on</span></p>

        <section className="about" id="about">
          {/* opens the About me page (app/about) */}
          <Link className="chip caps" id="know-me" href="/about">Know more about me</Link>
          <p>Currently a Communication Design student, learning to design digital experiences and to bring brand stories to life.</p>
          <div className="socials">
            {/* links are set in lib/socials.js */}
            <SocialIcons className="socials-row" names={['Resume', 'LinkedIn', 'Email']} />
          </div>
        </section>

        <section className="works" id="works">
          <h3 className="heading">SELECTED WORKS</h3>
          <div className="grid-3">
            {Object.entries(PROJECTS).map(([id, project]) => (
              <Link key={id} className={`project p-${id}`} href={`/projects/${id}`}>
                <h4 className={`t-${id}`}>{project.title}</h4>
                <Tags tags={project.tags} />
                <div className={`thumb thumb-${id}`}><span className="thumb-bar"><b>{project.title}</b><i>( {project.tags.slice(0, 2).join(', ')} )</i></span></div>
              </Link>
            ))}
          </div>
        </section>

        <section className="split services" id="skills">
          <div className="side">
            <h3 className="heading">SKILLS</h3>
            <a className="chip caps" href="#contact">Contact me</a>
          </div>
          <div className="cards">
            {SERVICES.map(([title, text, tools], i) => (
              <article key={title} className={tools ? 'card card-wide' : 'card'}>
                <span>{`[0${i + 1}]`}</span>
                {/* the tools card has no title: icons first, then the description */}
                {tools ? <ToolIcons /> : <h4>{title}</h4>}
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="split archive" id="archive">
          <div className="side sticky">
            <h3 className="heading">SIDE<br />QUESTS</h3>
            <a className="chip caps" href="#home">Back to top</a>
            <p>Other projects / personal projects I worked on</p>
          </div>
          <div className="tiles">
            {/* a quest with pages opens its own page; the rest are still empty places */}
            {SIDE_QUESTS.map((quest) => {
              const Tile = quest.slug ? Link : 'div';
              return (
                <Tile key={quest.title} className="empty" {...(quest.slug && { href: `/side-quests/${quest.slug}`, 'aria-label': quest.title, style: { backgroundImage: `url(${quest.image})`, backgroundSize: 'cover', backgroundPosition: 'center' } })}>
                  <span className="thumb-bar"><b>{quest.title}</b><i>( {quest.tags.join(', ')} )</i></span>
                </Tile>
              );
            })}
          </div>
        </section>

        <section className="split reach" id="reach">
          <div className="side">
            <h3 className="heading">REACH ME</h3>
          </div>
          <div className="reach-body">
            <SocialIcons className="reach-icons" names={['LinkedIn', 'Phone', 'Email']} />
            <CatGame />
          </div>
        </section>

        <footer className="site-footer" id="contact">
          {/* background of tiny ASCII flowers that bloom on a loop (lib/garden.js) */}
          <canvas id="garden" aria-hidden="true" />
          <div className="foot-me">
            <SocialIcons className="foot-icons" names={['Resume']} />
          </div>
          <Clock />
          <p className="home-credit foot-credit">© 2026 Aaheli Banerjee</p>
        </footer>
      </main>

      <HomeEffects />
    </>
  );
}
