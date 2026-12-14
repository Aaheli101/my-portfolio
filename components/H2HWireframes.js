// The ten greyscale wireframes, drawn as elements on a 220 x 454 grid so everything lines up.
// Sizes are in "design pixels" (--p, see home2home.css). Only div and span, so page text styles stay out.
const Screen = ({ label, children }) => (
  <div className="wf" role="img" aria-label={`Wireframe: ${label}`}>
    <div className="wf-in" aria-hidden="true">
      <span className="wf-time">9:41</span>
      {children}
    </div>
  </div>
);
const Dot = ({ c = '' }) => <i className={`wf-dot ${c}`} />;
const Sq = ({ c = '' }) => <i className={`wf-sq ${c}`} />;
const Back = ({ title, sub, round }) => (
  <div className="wf-back">
    <span className={round ? 'wf-arrow round' : 'wf-arrow'}>←</span>
    {title && <div><b>{title}</b>{sub && <span>{sub}</span>}</div>}
  </div>
);
const Nav = ({ on }) => (
  <div className="wf-nav">
    {[['Home', Sq], ['Categories', Sq], ['Account', Dot]].map(([name, Mark], i) => (
      <div key={name} className={i === on ? 'on' : undefined}><Mark c="line" /><span>{name}</span></div>
    ))}
  </div>
);
const Btn = ({ children, c = '' }) => <span className={`wf-btn ${c}`}>{children}</span>;
const Chips = ({ items, on = 0 }) => (
  <div className="wf-chips">{items.map((item, i) => <span key={item} className={i === on ? 'on' : undefined}>{item}</span>)}</div>
);
const Line = ({ top, sub, right, c = '' }) => (
  <div className={`wf-card wf-line ${c}`}><div><b>{top}</b><span>{sub}</span></div>{right}</div>
);
const Kitchen = ({ name, food, far, stars }) => (
  <div className="wf-card wf-vendor">
    <div className="wf-vendor-top">
      <span className="wf-photo">photo</span>
      <div><b>{name} <Dot c="tiny" /></b><span>{food}</span><span>{far} · ★ {stars}</span></div>
    </div>
    <div className="wf-vendor-act"><span className="wf-ic"><Sq c="line" /></span><span className="wf-ic fill"><Sq /></span><Btn>➤ Enquire</Btn></div>
  </div>
);

export default function H2HWireframes() {
  return (
    <div className="hh-wires">
      <Screen label="opening screen">
        <div className="wf-mid"><b className="wf-big">Home 2 Home</b><span>Home food, tiffin and catering</span></div>
        <span className="wf-foot">✓ FSSAI-registered vendors</span>
      </Screen>

      <Screen label="home screen">
        <div className="wf-top"><span className="wf-logo">H2H</span><div><b>Home</b><span>204, Lake View Resid…</span></div><Dot c="line" /></div>
        <div className="wf-search"><Dot c="line" /><span>Search food or vendor</span><Dot c="line" /></div>
        <div className="wf-filters">{['Veg only', 'Non-veg only', 'Nearest'].map((f) => <div key={f}><Dot /><span>{f}</span></div>)}</div>
        <div className="wf-ad"><div><b>10% off party orders</b><span>Green Leaf Events</span><span>View offer ›</span></div><i /></div>
        <div className="wf-h"><Dot c="tiny" /><b>Near you</b></div>
        <div className="wf-pair">
          {[['Asha’s Kitchen', 'Home chef'], ['Daily Dabba', 'Tiffin']].map(([n, t]) => <div key={n}><span className="wf-photo">photo</span><b>{n}</b><span>{t}</span></div>)}
        </div>
        <div className="wf-toast wf-push"><Sq c="white" /><div><b>Lunch is out for delivery</b><span>Arrives by 1:00 PM. Tap to see</span></div><span>›</span></div>
        <Nav on={0} />
      </Screen>

      <Screen label="catering list">
        <Back title="Catering" sub="Near Indiranagar" />
        <div className="wf-row"><span className="wf-tag">Filter</span><span className="wf-tag">4.0+ ★</span></div>
        <Kitchen name="Spice Route" food="North and South Indian" far="2.4 km" stars="4.4" />
        <Kitchen name="Utsav Catering" food="North Indian, Mughlai" far="2.8 km" stars="4.4" />
        <Kitchen name="Green Leaf" food="Gujarati, Rajasthani" far="3.4 km" stars="4.6" />
        <Nav on={1} />
      </Screen>

      <Screen label="filters">
        <div className="wf-dim"><Back title="Catering" sub="Near Indiranagar" /></div>
        <div className="wf-sheet">
          <i className="wf-grab" />
          <div className="wf-between"><b className="wf-big">Filters</b><span>Clear all</span></div>
          {[['Diet', ['All', 'Veg', 'Non-veg']], ['Areas', ['Near me', 'Indiranagar', 'Domlur']], ['Services', ['Catering', 'Tiffin']], ['Rating', ['4.0+', '3.0+', 'Any']], ['Sort by', ['Distance', 'Rating']]].map(([name, items]) => (
            <div key={name} className="wf-group"><b>{name}</b><Chips items={items} /></div>
          ))}
          <Btn c="wide wf-push">Show results</Btn>
        </div>
      </Screen>

      <Screen label="kitchen page">
        <div className="wf-cover"><span className="wf-arrow round">←</span><span>photo</span><span className="wf-rate"><Dot c="tiny light" /> 4.5 (12)</span></div>
        <div className="wf-title"><b className="wf-big">Asha’s Kitchen</b><span>Kannada, South Indian</span><span>9 AM to 9 PM · Serves up to 5 km</span></div>
        <div className="wf-tabs"><span className="on">Menu</span><span>Reviews</span><span>Services</span><span>About us</span></div>
        <Line top="Veg thali" sub="Starting price per person" right={<b>₹150</b>} c="soft" />
        <Line top="Non-veg thali" sub="Starting price per person" right={<b>₹220</b>} c="soft" />
        <div className="wf-between wf-item"><span>Veg items</span><Dot /></div>
        <div className="wf-between wf-item"><span>Non-veg items</span><Dot /></div>
        <div className="wf-actions wf-push"><span className="wf-ic"><Sq c="line" /></span><span className="wf-ic fill"><Dot c="line" /></span><Btn c="out">Enquire</Btn><Btn c="dark">Subscribe</Btn></div>
      </Screen>

      <Screen label="choose your plan">
        <Back round />
        <div className="wf-title"><b className="wf-big">Choose your plan</b><span>Asha’s Kitchen</span></div>
        <b className="wf-label">1. Which meal?</b>
        <div className="wf-three">
          {[['Lunch', 'by 1 PM'], ['Dinner', 'by 8 PM'], ['Both', '2 a day']].map(([a, b], i) => <div key={a} className={i === 2 ? 'on' : undefined}><b>{a}</b><span>{b}</span></div>)}
        </div>
        <b className="wf-label">2. For how long?</b>
        <Line top="1 week" sub="Mon to Sat" right={<b>₹1,800</b>} />
        <Line top="1 month" sub="4 weeks, Mon to Sat" right={<b>₹6,800</b>} c="soft" />
        <div className="wf-card soft"><b>Good to know</b><span>No money is taken from your bank. We only send a reminder to pay. Cancel any time.</span></div>
        <Btn c="dark wide wf-push">Start plan</Btn>
      </Screen>

      <Screen label="my plan">
        <Back round />
        <div className="wf-title"><b className="wf-big">My plan</b></div>
        <div className="wf-card"><div className="wf-between"><b>Asha’s Kitchen</b><b>₹6,800</b></div><span>Lunch + Dinner</span><span>1 month, Mon to Sat</span><span>Meals until Sat 9 Jan</span></div>
        <b className="wf-label">Today, Mon 14 Dec</b>
        <Line top="Lunch" sub="Pause before 10 AM" right={<Btn c="dark small">Pause</Btn>} />
        <Line top="Dinner" sub="Pause before 5 PM" right={<Btn c="dark small">Pause</Btn>} />
        <span className="wf-note">A paused meal is added to the end of your plan. You do not need to call.</span>
        <div className="wf-card"><b>Payment reminder</b><span>We remind you to pay on Thu 7 Jan</span><Btn c="out wide">Cancel plan</Btn></div>
      </Screen>

      <Screen label="delivery tracking">
        <Back round />
        <div className="wf-map"><span>Kitchen</span><span>Ravi K.</span><span>Home</span></div>
        <div className="wf-title"><b className="wf-big">On the way</b></div>
        <div className="wf-card"><span>Arriving by</span><b className="wf-big">1:00 PM</b><div className="wf-steps"><span className="on">Cooked</span><span className="on now">On the way</span><span>Delivered</span></div></div>
        <b className="wf-label">What’s arriving</b>
        <div className="wf-card wf-media"><i className="wf-thumb" /><div><b>Veg thali</b><span>Rice, dal, 2 chapati, sabzi</span><span>Lunch, 1 box</span></div></div>
        <b className="wf-label">Who’s delivering</b>
        <div className="wf-card wf-media"><Dot c="light big" /><div><b>Ravi K.</b><span>Delivery partner</span></div><span className="wf-ic dark"><Sq c="white" /></span></div>
        <b className="wf-label">From</b>
        <Line top="Asha’s Kitchen" sub="Home chef, weekly lunch plan" right={<span>›</span>} />
      </Screen>

      <Screen label="choose service">
        <Back title="Choose service" />
        <span className="wf-step">Step 1 of 3</span>
        {[['Catering Services', 'Party and bulk orders'], ['Tiffin Services', 'Weekly and monthly meals'], ['Home Chefs', 'Customised home food']].map(([a, b]) => (
          <div key={a} className="wf-card wf-media wf-choice"><span className="wf-ic fill"><Sq c="line" /></span><div><b>{a}</b><span>{b}</span></div><Sq c="line" /></div>
        ))}
        <Btn c="pale wide wf-push">Continue</Btn>
      </Screen>

      <Screen label="your kitchen">
        <Back title="Your kitchen" />
        <span className="wf-step">Step 3 of 3</span>
        <Line top="Kitchen name" sub="Name shown to customers" />
        <Line top="Address and service area" sub="Area, X km" right={<Dot />} />
        <Line top="Open hours" sub="From - to" right={<Dot c="line" />} />
        <Line top="Menu and price per person" sub="Add dishes" right={<span>›</span>} />
        <div className="wf-drop"><Dot c="line" /><span>Add kitchen photos</span></div>
        <div className="wf-drop"><Dot c="line" /><span>Photograph FSSAI document</span></div>
        <Btn c="wide wf-push">Submit for review</Btn>
      </Screen>
    </div>
  );
}
