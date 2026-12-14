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

// the app's own tab icons, copied as vectors from the case study PDF
const TABS = [
  ['Home', '619.57 978.76 19.29 19.29', [['currentColor', 'M637.47 984.80L631.35 979.91C630.15 978.96 628.29 978.95 627.10 979.90L620.98 984.80C620.11 985.50 619.57 986.90 619.76 988.01L620.94 995.05C621.21 996.63 622.67 997.87 624.27 997.87L634.17 997.87C635.75 997.87 637.24 996.60 637.51 995.04L638.69 988.00C638.86 986.90 638.33 985.50 637.47 984.80M629.92 994.13C629.92 994.52 629.60 994.83 629.22 994.83C628.84 994.83 628.52 994.52 628.52 994.13L628.52 991.33C628.52 990.95 628.84 990.63 629.22 990.63C629.60 990.63 629.92 990.95 629.92 991.33L629.92 994.13Z']]],
  ['Categories', '721.06 979.03 19.00 19.00', [['currentColor', 'M736.74 987.42L734.97 987.42C732.84 987.42 731.66 986.25 731.66 984.11L731.66 982.34C731.66 980.20 732.84 979.03 734.97 979.03L736.74 979.03C738.88 979.03 740.06 980.20 740.06 982.34L740.06 984.11C740.06 986.25 738.88 987.42 736.74 987.42M734.97 980.35C733.58 980.35 732.99 980.95 732.99 982.34L732.99 984.11C732.99 985.51 733.58 986.10 734.97 986.10L736.74 986.10C738.14 986.10 738.73 985.51 738.73 984.11L738.73 982.34C738.73 980.95 738.14 980.35 736.74 980.35L734.97 980.35Z'], ['currentColor', 'M726.14 998.03L724.37 998.03C722.23 998.03 721.06 996.85 721.06 994.71L721.06 992.95C721.06 990.81 722.23 989.63 724.37 989.63L726.14 989.63C728.28 989.63 729.45 990.81 729.45 992.95L729.45 994.71C729.45 996.85 728.28 998.03 726.14 998.03M724.37 990.96C722.97 990.96 722.38 991.55 722.38 992.95L722.38 994.71C722.38 996.11 722.97 996.70 724.37 996.70L726.14 996.70C727.53 996.70 728.13 996.11 728.13 994.71L728.13 992.95C728.13 991.55 727.53 990.96 726.14 990.96L724.37 990.96Z'], ['currentColor', 'M725.25 987.42C722.94 987.42 721.06 985.54 721.06 983.23C721.06 980.91 722.94 979.03 725.25 979.03C727.57 979.03 729.45 980.91 729.45 983.23C729.45 985.54 727.57 987.42 725.25 987.42M725.25 980.35C723.67 980.35 722.38 981.64 722.38 983.23C722.38 984.81 723.67 986.10 725.25 986.10C726.84 986.10 728.13 984.81 728.13 983.23C728.13 981.64 726.84 980.35 725.25 980.35Z'], ['currentColor', 'M735.86 998.03C733.54 998.03 731.66 996.15 731.66 993.83C731.66 991.51 733.54 989.63 735.86 989.63C738.17 989.63 740.06 991.51 740.06 993.83C740.06 996.15 738.17 998.03 735.86 998.03M735.86 990.96C734.28 990.96 732.99 992.25 732.99 993.83C732.99 995.41 734.28 996.70 735.86 996.70C737.44 996.70 738.73 995.41 738.73 993.83C738.73 992.25 737.44 990.96 735.86 990.96Z']]],
  ['Account', '822.39 979.03 19.00 19.00', [['currentColor', 'M835.64 984.11C835.64 982.03 833.96 980.35 831.89 980.35C829.81 980.35 828.13 982.03 828.13 984.11C828.13 986.18 829.81 987.86 831.89 987.86C833.96 987.86 835.64 986.18 835.64 984.11M836.97 984.11C836.97 986.92 834.70 989.19 831.89 989.19C829.08 989.19 826.81 986.92 826.81 984.11C826.81 981.30 829.08 979.03 831.89 979.03C834.70 979.03 836.97 981.30 836.97 984.11Z'], ['currentColor', 'M838.82 997.36C838.82 994.43 835.85 991.84 831.89 991.84C827.93 991.84 824.96 994.43 824.96 997.36C824.96 997.73 824.66 998.03 824.30 998.03C823.93 998.03 823.64 997.73 823.64 997.36C823.64 993.46 827.47 990.52 831.89 990.52C836.31 990.52 840.14 993.46 840.14 997.36C840.14 997.73 839.85 998.03 839.48 998.03C839.11 998.03 838.82 997.73 838.82 997.36Z']]],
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
const WEIGHTS = [['Regular', 400], ['Medium', 500], ['Semi Bold', 600], ['Bold', 700], ['Extra Bold', 800]];
const FEATURES = [
  ['01', 'Find it.', 'Home chefs, tiffin services and caterers near you, with veg and non-veg clearly marked.', 'amber'],
  ['02', 'Subscribe. Pause.', 'Take a weekly or monthly plan, pause a meal when you are away, or cancel it yourself.', 'ink'],
  ['03', 'See it coming.', 'A delivery bar and a tracking screen show whether your meal is cooked, on the way or delivered.', 'off'],
];

export default function Home2Home() {
  return (
    <div className="hh">
      <section className="hh-sheet hh-cover">
        <div className="hh-cover-text">
          <Icon />
          <Wordmark tone="ink" />
          <p>A food app for home chefs, tiffin services and caterers.</p>
          <p className="hh-kicker">UI/UX CASE STUDY</p>
        </div>
        <div className="hh-cover-phones">
          <Phone name="home" alt="Home2Home home screen" width={802} height={1732} />
          <Phone name="tracking" alt="Home2Home delivery tracking screen" width={696} height={1504} />
        </div>
      </section>

      <section className="hh-sheet hh-overview">
        <p className="hh-label">What is this</p>
        <h2>Home-cooked food, made <br />easy to find, order and repeat.</h2>
        <div className="hh-cols">
          <div><p className="hh-label">Problem</p><p>People far from home want regular home-style meals. Small kitchens are hard to discover, and monthly tiffin arrangements are usually managed over calls and chats.</p></div>
          <div><p className="hh-label">Solution</p><p>Home2Home brings home chefs, tiffin services and caterers into one app, with meal plans you can pause or cancel yourself and a clear delivery status.</p></div>
          <div><p className="hh-label">Design goal</p><p>Keep it simple enough for someone who is not used to apps: big cards, plain words, few choices on each screen and large buttons.</p></div>
        </div>
      </section>

      <section className="hh-sheet hh-tiles">
        <div className="hh-tile amber t-icon"><Icon /></div>
        <ul className="hh-tile off t-status" aria-label="Order status labels">
          <li className="soft">Cooked</li><li className="solid">On the way</li><li className="done">Delivered</li><li className="paused">Paused</li>
        </ul>
        <div className="hh-tile amber t-phone"><Phone name="home" alt="" width={802} height={1732} /></div>
        <div className="hh-tile ink t-word"><Wordmark tone="white" /></div>
        <ul className="hh-tile off t-nav" aria-label="Bottom navigation">
          {TABS.map(([name, view, shapes], i) => (
            <li key={name} className={i ? undefined : 'on'}>
              <svg viewBox={view} aria-hidden="true">{shapes.map(([fill, d], n) => <path key={n} fill={fill} fillRule="evenodd" d={d} />)}</svg>
              {name}
            </li>
          ))}
        </ul>
      </section>

      <section className="hh-sheet hh-hero">
        <div className="hh-hero-head">
          <h2>One home screen</h2>
          <p>Search, filter by veg or non-veg, see what is nearest and check today’s delivery.</p>
        </div>
        <div className="hh-hero-stage"><Phone name="home" alt="Home screen with search, veg and non-veg filters, offers, nearby kitchens and today’s delivery" width={802} height={1732} /></div>
      </section>

      <section className="hh-sheet hh-two">
        <div className="hh-state amber">
          <h2>THIS ISN’T<br />JUST ANOTHER<br />FOOD APP.</h2>
          <Icon />
        </div>
        <div className="hh-state ink">
          <h2>COOKED AT A HOME.<br />EATEN AT A HOME.</h2>
          <Phone name="splash" alt="Home2Home opening screen" width={506} height={680} />
        </div>
      </section>

      <section className="hh-sheet hh-process">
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

      <section className="hh-sheet hh-centred">
        <p className="hh-label">Wireframes</p>
        <h2>Planned in greyscale first</h2>
        <p className="hh-sub">Layout and steps were worked out with simple shapes before any colour or photos.</p>
        <H2HWireframes />
      </section>

      <section className="hh-sheet hh-type">
        <p className="hh-label">Typography and colours</p>
        <div className="hh-type-grid">
          <div className="hh-specimen">
            <h3>Inter</h3>
            <p>Inter keeps text clear and easy to read, even at small sizes on a budget phone.</p>
            <span className="hh-aa" aria-hidden="true">Aa</span>
            <p className="hh-glyphs">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789 ₹ @ # % &amp; * ( ) ! ?</p>
            <ul className="hh-weights">
              {WEIGHTS.map(([name, weight]) => <li key={weight} style={{ fontWeight: weight }}>{name}</li>)}
            </ul>
          </div>
          <div>
            <h3>Home2Home palette</h3>
            <ul className="hh-swatches">
              {PALETTE.map(([name, hex, ink]) => <li key={hex} style={{ background: hex, color: ink }}><span>{name}</span><span>{hex}</span></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="hh-sheet hh-centred">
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

      <section className="hh-sheet hh-centred">
        <p className="hh-label">Meal plans</p>
        <h2>Your plan, your rules</h2>
        <p className="hh-sub">Pick lunch, dinner or both. Pause a meal and it moves to the end of the plan. No calls needed.</p>
        <div className="hh-trio">
          <Phone name="plan-1" alt="Choose your plan screen" />
          <Phone name="plan-2" alt="My plans screen" />
          <Phone name="plan-3" alt="My plan screen with pause and cancel" />
        </div>
      </section>

      <section className="hh-sheet hh-track">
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

      <section className="hh-sheet hh-centred">
        <p className="hh-label">For cooks and caterers</p>
        <h2>Become a vendor in the same app</h2>
        <p className="hh-sub">Choose a service, verify your phone, add your kitchen and menu, and go live after checks.</p>
        <div className="hh-trio">
          <Phone name="vendor-1" alt="Vendor sign-up: choose a service" />
          <Phone name="vendor-2" alt="Vendor sign-up: your kitchen" />
          <Phone name="vendor-3" alt="A kitchen’s page with menu and prices" />
        </div>
      </section>

      <section className="hh-sheet hh-centred">
        <p className="hh-label">User flow</p>
        <h2>Two journeys, one app</h2>
        <a className="hh-flow" href={src('user-flow')} target="_blank" rel="noopener noreferrer" aria-label="Open the user flow chart at full size">
          <img src={src('user-flow')} alt="User flow and vendor workflow chart" width="3960" height="1278" loading="lazy" />
        </a>
      </section>

      <section className="hh-sheet hh-close">
        <Icon />
        <Wordmark tone="ink" />
        <p>Thank you</p>
      </section>
    </div>
  );
}
