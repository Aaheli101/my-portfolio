// The Home2Home case study, built as real page elements (text, cards, swatches, steps).
// Only the app screens, logo artwork and the user-flow chart are pictures (public/images/home2home),
// cut from home2home-case-study-pages.pdf.
import H2HWireframes from './H2HWireframes';
import './home2home.css';

const src = (name) => `/images/home2home/${name}.webp`;

const Phone = ({ name, alt, width = 654, height = 1412, className = '' }) => (
  <img className={`hh-phone ${className}`} src={src(name)} alt={alt} width={width} height={height} loading="lazy" />
);
const Icon = ({ className = '' }) => <img className={`hh-icon ${className}`} src={src('icon')} alt="" width="510" height="510" loading="lazy" />;
const Wordmark = ({ tone }) => <img className="hh-wordmark" src={src(`wordmark-${tone}`)} alt="Home 2 Home. From a home, to a home." width="1800" height="294" loading="lazy" />;

const TABS = [
  ['Home', <path key="p" fill="currentColor" d="M12 3 3.5 10.2V20a1 1 0 0 0 1 1H9v-6h6v6h4.5a1 1 0 0 0 1-1v-9.8Z" />],
  ['Categories', <g key="p" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="7" cy="7" r="3.2" /><circle cx="17" cy="7" r="3.2" /><circle cx="7" cy="17" r="3.2" /><circle cx="17" cy="17" r="3.2" /></g>],
  ['Account', <g key="p" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5c1-4 4-5.8 7.5-5.8s6.5 1.8 7.5 5.8" /></g>],
];
const STEPS = [
  ['Study', 'Looking at how food and tiffin apps work'],
  ['User flow', 'Mapping the customer and vendor journeys'],
  ['Wireframes', 'Greyscale screens for every step'],
  ['Prototype', 'A clickable Figma prototype'],
  ['Branding', 'Logo, colour and type'],
];
const PALETTE = [
  ['Amber Flame', '#FFB618', '#121212'], ['Ink', '#121212', '#FFFFFF'], ['Soft amber', '#FFF1CF', '#121212'],
  ['White', '#FFFFFF', '#121212'], ['Veg green', '#2E7D32', '#FFFFFF'], ['Non-veg red', '#A12622', '#FFFFFF'],
];
const FEATURES = [
  ['01', 'Find it.', 'Home chefs, tiffin services and caterers near you, with veg and non-veg clearly marked.', 'amber'],
  ['02', 'Subscribe. Pause.', 'Take a weekly or monthly plan, pause a meal when you are away, or cancel it yourself.', 'ink'],
  ['03', 'See it coming.', 'A delivery bar and a tracking screen show whether your meal is cooked, on the way or delivered.', 'off'],
];

export default function Home2Home() {
  return (
    <div className="hh">
      <section className="hh-sheet hh-cover ink">
        <div className="hh-cover-text">
          <Icon />
          <Wordmark tone="white" />
          <p>A food app for home chefs, tiffin services and caterers.</p>
          <p className="hh-kicker">UI/UX CASE STUDY</p>
        </div>
        <div className="hh-cover-phones">
          <Phone name="home" alt="Home2Home home screen" width={802} height={1732} />
          <Phone name="tracking" alt="Home2Home delivery tracking screen" width={696} height={1504} />
        </div>
      </section>

      <section className="hh-sheet hh-overview white">
        <p className="hh-label">What is this</p>
        <h2>Home-cooked food, made <br />easy to find, order and repeat.</h2>
        <div className="hh-cols">
          <div><p className="hh-label">Problem</p><p>People far from home want regular home-style meals. Small kitchens are hard to discover, and monthly tiffin arrangements are usually managed over calls and chats.</p></div>
          <div><p className="hh-label">Solution</p><p>Home2Home brings home chefs, tiffin services and caterers into one app, with meal plans you can pause or cancel yourself and a clear delivery status.</p></div>
          <div><p className="hh-label">Design goal</p><p>Keep it simple enough for someone who is not used to apps: big cards, plain words, few choices on each screen and large buttons.</p></div>
        </div>
      </section>

      <section className="hh-sheet hh-tiles white">
        <div className="hh-tile amber t-icon"><Icon /></div>
        <ul className="hh-tile off t-status" aria-label="Order status labels">
          <li className="soft">Cooked</li><li className="solid">On the way</li><li className="done">Delivered</li><li className="paused">Paused</li>
        </ul>
        <div className="hh-tile amber t-phone"><Phone name="home" alt="" width={802} height={1732} /></div>
        <div className="hh-tile ink t-word"><Wordmark tone="white" /></div>
        <ul className="hh-tile off t-nav" aria-label="Bottom navigation">
          {TABS.map(([name, path], i) => (
            <li key={name} className={i ? undefined : 'on'}><svg viewBox="0 0 24 24" aria-hidden="true">{path}</svg>{name}</li>
          ))}
        </ul>
      </section>

      <section className="hh-sheet hh-hero off">
        <div className="hh-hero-head">
          <h2>One home screen</h2>
          <p>Search, filter by veg or non-veg, see what is nearest and check today’s delivery.</p>
        </div>
        <div className="hh-hero-stage"><Phone name="home" alt="Home screen with search, veg and non-veg filters, offers, nearby kitchens and today’s delivery" width={802} height={1732} /></div>
      </section>

      <section className="hh-sheet hh-two white">
        <div className="hh-state amber">
          <h2>THIS ISN’T<br />JUST ANOTHER<br />FOOD APP.</h2>
          <Icon />
        </div>
        <div className="hh-state ink">
          <h2>COOKED AT A HOME.<br />EATEN AT A HOME.</h2>
          <Phone name="splash" alt="Home2Home opening screen" width={506} height={680} />
        </div>
      </section>

      <section className="hh-sheet hh-process white">
        <p className="hh-label">Design process</p>
        <ol>
          {STEPS.map(([name, text], i) => (
            <li key={name} style={{ '--i': i }}>
              <div><h3>{name}</h3><p>{text}</p></div>
              <i aria-hidden="true" />
              <b>Step {i + 1}</b>
            </li>
          ))}
        </ol>
      </section>

      <section className="hh-sheet hh-centred off">
        <p className="hh-label">Wireframes</p>
        <h2>Planned in greyscale first</h2>
        <p className="hh-sub">Layout and steps were worked out with simple shapes before any colour or photos.</p>
        <H2HWireframes />
      </section>

      <section className="hh-sheet hh-type white">
        <p className="hh-label">Typography and colours</p>
        <div className="hh-type-grid">
          <div className="hh-card amber">
            <p>Inter keeps text clear and easy to read, even at small sizes on a budget phone.</p>
            <span className="hh-aa" aria-hidden="true">Aa</span>
            <p className="hh-font-row"><b>Inter</b><span>Regular to Extra Bold</span></p>
          </div>
          <div className="hh-card off">
            <h3>Home2Home palette</h3>
            <ul>
              {PALETTE.map(([name, hex, ink]) => <li key={hex} style={{ background: hex, color: ink }}><span>{name}</span><span>{hex}</span></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="hh-sheet hh-centred white">
        <p className="hh-label">Features</p>
        <h2>Everything for a home meal, in one place</h2>
        <div className="hh-features">
          {FEATURES.map(([n, title, text, tone]) => (
            <article key={n} className={tone}>
              <span className="hh-num">{n}</span>
              <Icon />
              <div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="hh-sheet hh-centred off">
        <p className="hh-label">Meal plans</p>
        <h2>Your plan, your rules</h2>
        <p className="hh-sub">Pick lunch, dinner or both. Pause a meal and it moves to the end of the plan. No calls needed.</p>
        <div className="hh-trio">
          <Phone name="plan-1" alt="Choose your plan screen" />
          <Phone name="plan-2" alt="My plans screen" />
          <Phone name="plan-3" alt="My plan screen with pause and cancel" />
        </div>
      </section>

      <section className="hh-sheet hh-track white">
        <div className="hh-track-text">
          <p className="hh-label">Delivery tracking</p>
          <h2>From their kitchen <br />to your door.</h2>
          <p>A map, the arrival time, what is in the box and who is bringing it, all on one screen.</p>
          <div className="hh-arrival">
            <div>
              <span>Arriving by</span>
              <strong>1:00 PM</strong>
              <ol><li className="on">Cooked</li><li className="on now">On the way</li><li>Delivered</li></ol>
            </div>
          </div>
        </div>
        <div className="hh-track-phone off"><Phone name="tracking" alt="Delivery tracking screen with a map and arrival time" width={696} height={1504} /></div>
      </section>

      <section className="hh-sheet hh-centred ink">
        <p className="hh-label">For cooks and caterers</p>
        <h2>Become a vendor in the same app</h2>
        <p className="hh-sub">Choose a service, verify your phone, add your kitchen and menu, and go live after checks.</p>
        <div className="hh-trio">
          <Phone name="vendor-1" alt="Vendor sign-up: choose a service" />
          <Phone name="vendor-2" alt="Vendor sign-up: your kitchen" />
          <Phone name="vendor-3" alt="A kitchen’s page with menu and prices" />
        </div>
      </section>

      <section className="hh-sheet hh-centred white">
        <p className="hh-label">User flow</p>
        <h2>Two journeys, one app</h2>
        <a className="hh-flow" href={src('user-flow')} target="_blank" rel="noopener noreferrer" aria-label="Open the user flow chart at full size">
          <img src={src('user-flow')} alt="User flow and vendor workflow chart" width="3960" height="1278" loading="lazy" />
        </a>
      </section>

      <section className="hh-sheet hh-close amber">
        <Icon />
        <Wordmark tone="ink" />
        <p>Thank you</p>
      </section>
    </div>
  );
}
