// Arvin Auto & Tire Co. — mobile-first landing page
// Designed at 390px width to live inside an iPhone frame.
// Hand-off ready: single component, clearly named sections, semantic copy.

const SHOP = {
  name: 'Arvin Auto & Tire Co.',
  short: 'Arvin Auto',
  tagline: 'Honest auto repair in the Valley since 2008.',
  phone: '(661) 555-0184',
  phoneHref: 'tel:+16615550184',
  address1: '1284 Bear Mountain Blvd',
  address2: 'Arvin, CA 93203',
  hours: [
    ['Mon – Fri', '7:30am – 6:00pm'],
    ['Saturday', '8:00am – 2:00pm'],
    ['Sunday', 'Closed'],
  ],
};

// ─────────────────────────────────────────────────────────
// Tokens
// ─────────────────────────────────────────────────────────
const T = {
  bg: '#F1ECDF',       // warm cream
  card: '#FFFFFF',
  ink: '#151311',
  ink2: '#3A3530',
  muted: '#7A726A',
  line: 'rgba(21,19,17,0.10)',
  lineSoft: 'rgba(21,19,17,0.06)',
  brand: '#D03F1E',    // confident red-orange
  brandDark: '#A6310F',
  navy: '#0E2440',     // trust accent
  cream2: '#E8E1CE',
  yellow: '#F2C744',
  display: '"Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif',
  body: '"Geist", ui-sans-serif, system-ui, sans-serif',
  mono: '"Geist Mono", ui-monospace, monospace',
};

// ─────────────────────────────────────────────────────────
// Tiny SVG icons (line, 1.75 stroke)
// ─────────────────────────────────────────────────────────
const Ic = ({ d, s = 22, sw = 1.75, fill = 'none' }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill={fill} stroke="currentColor"
       strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">{d}</svg>
);
const icons = {
  oil:    <Ic d={<><path d="M12 3l4 5a5 5 0 11-8 0l4-5z"/><path d="M9 14a3 3 0 003 3"/></>}/>,
  brake:  <Ic d={<><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 4v3M12 17v3M4 12h3M17 12h3"/></>}/>,
  ac:     <Ic d={<><path d="M12 3v18M5 7l14 10M5 17L19 7"/></>}/>,
  tire:   <Ic d={<><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M12 4v4M12 16v4M4 12h4M16 12h4"/></>}/>,
  diag:   <Ic d={<><path d="M3 13h4l2-5 3 10 2-7 2 4h5"/></>}/>,
  battery:<Ic d={<><rect x="3" y="8" width="16" height="11" rx="2"/><path d="M7 5v3M15 5v3M21 12v3M9 13h4M11 11v4"/></>}/>,
  trans:  <Ic d={<><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M6 8.5v7a2.5 2.5 0 002.5 2.5h7M18 15.5v-7a2.5 2.5 0 00-2.5-2.5h-7"/></>}/>,
  susp:   <Ic d={<><path d="M5 5v14M19 5v14"/><path d="M5 8l4 2-4 2 4 2-4 2M19 8l-4 2 4 2-4 2 4 2"/></>}/>,
  phone:  <Ic d={<><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/></>}/>,
  pin:    <Ic d={<><path d="M12 22s7-7.5 7-13a7 7 0 10-14 0c0 5.5 7 13 7 13z"/><circle cx="12" cy="9" r="2.5"/></>}/>,
  clock:  <Ic d={<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>}/>,
  check:  <Ic d={<path d="M4 12.5l5 5L20 6"/>}/>,
  shield: <Ic d={<><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M9 12.5l2 2 4-4"/></>}/>,
  family: <Ic d={<><circle cx="8" cy="8" r="2.5"/><circle cx="16" cy="8" r="2.5"/><path d="M3 19c0-3 2.5-5 5-5s5 2 5 5M11 19c0-3 2.5-5 5-5s5 2 5 5"/></>}/>,
  van:    <Ic d={<><path d="M3 16V8h11l4 4h3v4"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M9 17h6"/></>}/>,
  star:   <Ic fill="currentColor" sw={0} d={<path d="M12 2.5l2.9 6.1 6.6.7-4.9 4.6 1.4 6.6L12 17l-6 3.5 1.4-6.6L2.5 9.3l6.6-.7L12 2.5z"/>}/>,
  arrow:  <Ic d={<path d="M5 12h14M13 6l6 6-6 6"/>}/>,
  plus:   <Ic d={<><path d="M12 5v14M5 12h14"/></>} sw={2}/>,
  minus:  <Ic d={<path d="M5 12h14"/>} sw={2}/>,
  mail:   <Ic d={<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></>}/>,
  wrench: <Ic d={<><path d="M14.5 3a5 5 0 015 6.5L21 11l-2 2-1.5-1.5A5 5 0 0111 6.5L13 8.5l2-2L13 4.5 14.5 3z"/><path d="M13 11l-8 8-3-3 8-8"/></>}/>,
};

// ─────────────────────────────────────────────────────────
// Reusable bits
// ─────────────────────────────────────────────────────────
const SectionLabel = ({ children, tone = 'brand' }) => (
  <div style={{
    display: 'inline-flex', alignItems: 'center', gap: 8,
    fontFamily: T.mono, fontSize: 11, letterSpacing: '0.14em',
    textTransform: 'uppercase', fontWeight: 500,
    color: tone === 'brand' ? T.brand : T.ink2,
  }}>
    <span style={{ width: 18, height: 1.5, background: 'currentColor', borderRadius: 1 }}/>
    {children}
  </div>
);

const H2 = ({ children, style = {} }) => (
  <h2 style={{
    fontFamily: T.display, fontWeight: 600, fontSize: 32, lineHeight: 1.05,
    letterSpacing: '-0.025em', color: T.ink, margin: '14px 0 0', textWrap: 'balance',
    ...style,
  }}>{children}</h2>
);

const Sub = ({ children }) => (
  <p style={{
    fontFamily: T.body, fontSize: 15.5, lineHeight: 1.5, color: T.ink2,
    margin: '12px 0 0', textWrap: 'pretty',
  }}>{children}</p>
);

const Btn = ({ children, primary, icon, ...rest }) => (
  <button {...rest} style={{
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    gap: 8, padding: '14px 18px', borderRadius: 12, border: 'none',
    fontFamily: T.body, fontSize: 15.5, fontWeight: 600,
    background: primary ? T.brand : T.ink,
    color: '#FFF', cursor: 'pointer',
    boxShadow: primary
      ? '0 1px 0 rgba(0,0,0,0.1) inset, 0 6px 16px rgba(208,63,30,0.25)'
      : '0 1px 0 rgba(255,255,255,0.08) inset',
    ...rest.style,
  }}>{children}{icon}</button>
);

// Striped placeholder image — author-provided art comes later
const ImgPlaceholder = ({ height = 220, label = 'shop photo', tone = 'navy' }) => {
  const bg = tone === 'navy' ? T.navy : tone === 'brand' ? T.brand : '#241F1A';
  return (
    <div style={{
      width: '100%', height, borderRadius: 18, overflow: 'hidden',
      background: bg, position: 'relative',
      backgroundImage: `repeating-linear-gradient(135deg, rgba(255,255,255,0.04) 0 12px, rgba(255,255,255,0) 12px 24px)`,
    }}>
      <div style={{
        position: 'absolute', inset: 0, display: 'flex',
        alignItems: 'flex-end', padding: 14,
      }}>
        <span style={{
          fontFamily: T.mono, fontSize: 10.5, letterSpacing: '0.12em',
          textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)',
          background: 'rgba(0,0,0,0.25)', padding: '4px 8px', borderRadius: 6,
          backdropFilter: 'blur(6px)',
        }}>{label}</span>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────
// Sections
// ─────────────────────────────────────────────────────────
function TopBar() {
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 20,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 20px', background: 'rgba(241,236,223,0.85)',
      backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
      borderBottom: `1px solid ${T.lineSoft}`,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 9, background: T.ink,
          color: T.bg, display: 'grid', placeItems: 'center',
          fontFamily: T.display, fontWeight: 700, fontSize: 17,
          letterSpacing: '-0.04em',
        }}>A</div>
        <div style={{ lineHeight: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span style={{ fontFamily: T.display, fontWeight: 600, fontSize: 15, color: T.ink, letterSpacing: '-0.02em' }}>
            Arvin Auto & Tire
          </span>
          <span style={{ fontFamily: T.mono, fontSize: 9.5, color: T.muted, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Est. 2008 · Arvin, CA
          </span>
        </div>
      </div>
      <button aria-label="Menu" style={{
        width: 38, height: 38, borderRadius: 10, border: `1px solid ${T.line}`,
        background: 'transparent', display: 'grid', placeItems: 'center', cursor: 'pointer',
        color: T.ink,
      }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M4 7h16M4 12h16M4 17h16"/>
        </svg>
      </button>
    </div>
  );
}

function Hero() {
  return (
    <section style={{ padding: '20px 20px 28px', position: 'relative' }}>
      {/* small "open today" status */}
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        padding: '6px 10px 6px 8px', borderRadius: 999,
        background: '#FFF', border: `1px solid ${T.line}`,
        fontFamily: T.mono, fontSize: 11, color: T.ink2, fontWeight: 500,
      }}>
        <span style={{
          width: 7, height: 7, borderRadius: 999, background: '#1F9D55',
          boxShadow: '0 0 0 3px rgba(31,157,85,0.18)',
        }}/>
        Open today · 7:30 AM – 6:00 PM
      </div>

      <h1 style={{
        fontFamily: T.display, fontWeight: 600, fontSize: 44, lineHeight: 0.98,
        letterSpacing: '-0.035em', color: T.ink, margin: '18px 0 0',
        textWrap: 'balance',
      }}>
        Your car,<br/>
        fixed right —<br/>
        <span style={{ color: T.brand, fontStyle: 'italic', fontWeight: 500 }}>by neighbors</span><br/>
        you can trust.
      </h1>

      <p style={{
        fontFamily: T.body, fontSize: 16, lineHeight: 1.45, color: T.ink2,
        margin: '18px 0 0', textWrap: 'pretty', maxWidth: 320,
      }}>
        Family-owned auto repair serving Arvin, Lamont, and South Bakersfield.
        Honest estimates, fair prices, and a phone call back the same day.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 22 }}>
        <Btn primary icon={icons.arrow} style={{ padding: '16px 18px', fontSize: 16 }}>
          Get a free estimate
        </Btn>
        <a href={SHOP.phoneHref} style={{
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          gap: 10, padding: '15px 18px', borderRadius: 12,
          border: `1.5px solid ${T.ink}`, background: 'transparent',
          fontFamily: T.body, fontSize: 16, fontWeight: 600, color: T.ink,
          textDecoration: 'none',
        }}>
          {icons.phone} Call {SHOP.phone}
        </a>
      </div>

      {/* trust strip */}
      <div style={{
        marginTop: 26, padding: '14px 16px', borderRadius: 14,
        background: T.cream2, border: `1px solid ${T.line}`,
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10,
      }}>
        {[
          ['18+', 'Years\nin Arvin'],
          ['ASE', 'Certified\nmechanics'],
          ['12mo', 'Repair\nwarranty'],
        ].map(([n, l], i) => (
          <div key={i} style={{
            textAlign: 'center',
            borderLeft: i ? `1px solid ${T.line}` : 'none', paddingLeft: i ? 8 : 0,
          }}>
            <div style={{ fontFamily: T.display, fontWeight: 600, fontSize: 22, color: T.ink, letterSpacing: '-0.02em', lineHeight: 1 }}>{n}</div>
            <div style={{ fontFamily: T.mono, fontSize: 10, color: T.muted, marginTop: 6, lineHeight: 1.25, textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'pre-line' }}>{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  const items = [
    ['Oil & fluids',       'Full-service oil change',          icons.oil],
    ['Brakes',             'Pads, rotors & inspection',        icons.brake],
    ['A/C & cooling',      'Stay cool through Valley summers', icons.ac],
    ['Tires & alignment',  'New tires, rotation, balancing',   icons.tire],
    ['Check engine',       'Computer diagnostics',             icons.diag],
    ['Batteries & electric', 'Starters, alternators, wiring',  icons.battery],
    ['Transmission',       'Service, repair & fluid flush',    icons.trans],
    ['Suspension & steering', 'Struts, shocks, ball joints',   icons.susp],
  ];
  return (
    <section style={{ padding: '32px 20px', background: T.bg }}>
      <SectionLabel>What we fix</SectionLabel>
      <H2>Repairs done right<br/>the first time.</H2>
      <Sub>From a quick oil change to major engine work — we handle it all in one shop.</Sub>

      <div style={{
        marginTop: 22, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10,
      }}>
        {items.map(([title, desc, icon], i) => (
          <div key={i} style={{
            background: T.card, borderRadius: 16, padding: '16px 14px',
            border: `1px solid ${T.line}`,
            display: 'flex', flexDirection: 'column', gap: 12, minHeight: 132,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: '#FBE9E2', color: T.brand,
              display: 'grid', placeItems: 'center',
            }}>{icon}</div>
            <div>
              <div style={{ fontFamily: T.display, fontWeight: 600, fontSize: 15.5, color: T.ink, letterSpacing: '-0.015em' }}>{title}</div>
              <div style={{ fontFamily: T.body, fontSize: 12.5, color: T.muted, marginTop: 3, lineHeight: 1.35 }}>{desc}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: 16, padding: '14px 16px', background: T.ink, color: '#FFF',
        borderRadius: 14, display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: T.display, fontWeight: 600, fontSize: 15 }}>Not sure what's wrong?</div>
          <div style={{ fontFamily: T.body, fontSize: 12.5, color: 'rgba(255,255,255,0.65)', marginTop: 2 }}>
            Tell us what you're hearing — we'll figure it out.
          </div>
        </div>
        <a href="#quote" style={{
          background: T.brand, color: '#FFF', textDecoration: 'none',
          padding: '9px 12px', borderRadius: 9, fontFamily: T.body, fontWeight: 600,
          fontSize: 13, whiteSpace: 'nowrap',
        }}>Ask us →</a>
      </div>
    </section>
  );
}

function Why() {
  const items = [
    [icons.shield, 'Honest estimates, upfront',  "We walk you through every line. No surprises when you pick up."],
    [icons.family, 'Family-owned since 2008',    "Same family, same shop, same neighbors. We're not going anywhere."],
    [icons.check,  'ASE-certified mechanics',    "Real training, real experience — on the cars Valley families actually drive."],
    [icons.van,    'Free local shuttle',         "We'll drop you off anywhere in Arvin or south Bakersfield while we work."],
    [icons.wrench, '12-mo / 12k-mi warranty',    "Every repair backed in writing. If something's not right, we make it right."],
  ];
  return (
    <section style={{ padding: '36px 20px', background: T.ink, color: '#FFF' }}>
      <SectionLabel tone="muted">
        <span style={{ color: '#F2C744' }}>Why folks come back</span>
      </SectionLabel>
      <H2 style={{ color: '#FFF' }}>
        We treat your car<br/>
        like it's our own.
      </H2>

      <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 0 }}>
        {items.map(([icon, title, desc], i) => (
          <div key={i} style={{
            display: 'flex', gap: 14, padding: '18px 0',
            borderTop: i ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(255,255,255,0.1)',
            ...(i === items.length - 1 ? { borderBottom: '1px solid rgba(255,255,255,0.1)' } : {}),
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10, flexShrink: 0,
              background: 'rgba(242,199,68,0.14)', color: '#F2C744',
              display: 'grid', placeItems: 'center',
            }}>{icon}</div>
            <div>
              <div style={{ fontFamily: T.display, fontWeight: 600, fontSize: 16, letterSpacing: '-0.015em', color: '#FFF' }}>{title}</div>
              <div style={{ fontFamily: T.body, fontSize: 13.5, color: 'rgba(255,255,255,0.65)', marginTop: 4, lineHeight: 1.45 }}>{desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function How() {
  const steps = [
    ['Tell us what\'s up',  "Send a quick note, a photo, or even a video of the noise. Most of our customers do it from the parking lot."],
    ['Get a clear quote',   "We'll call you back the same day with a plain-English estimate. No mystery fees."],
    ['Drive away fixed',    "Most jobs are done same-day or next-day. We text you when it's ready and walk you through what we did."],
  ];
  return (
    <section style={{ padding: '36px 20px' }}>
      <SectionLabel>How it works</SectionLabel>
      <H2>Three steps, no run-around.</H2>

      <ol style={{
        listStyle: 'none', padding: 0, margin: '24px 0 0',
        display: 'flex', flexDirection: 'column', gap: 12,
      }}>
        {steps.map(([title, desc], i) => (
          <li key={i} style={{
            background: T.card, borderRadius: 18, padding: '18px 18px',
            border: `1px solid ${T.line}`,
            display: 'flex', gap: 16, alignItems: 'flex-start',
          }}>
            <div style={{
              flexShrink: 0, width: 44, height: 44, borderRadius: 12,
              background: T.cream2, color: T.ink,
              display: 'grid', placeItems: 'center',
              fontFamily: T.display, fontWeight: 600, fontSize: 20,
              letterSpacing: '-0.02em',
            }}>0{i + 1}</div>
            <div style={{ flex: 1, paddingTop: 2 }}>
              <div style={{ fontFamily: T.display, fontWeight: 600, fontSize: 17, color: T.ink, letterSpacing: '-0.015em' }}>{title}</div>
              <div style={{ fontFamily: T.body, fontSize: 13.5, color: T.muted, marginTop: 5, lineHeight: 1.45 }}>{desc}</div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function QuoteForm() {
  const [submitted, setSubmitted] = React.useState(false);
  const [form, setForm] = React.useState({
    name: '', phone: '', vehicle: '', service: 'Not sure — please diagnose', notes: '',
  });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const field = {
    fontFamily: T.body, fontSize: 15, width: '100%',
    padding: '13px 14px', borderRadius: 11,
    border: `1px solid ${T.line}`, background: '#FFF',
    color: T.ink, outline: 'none', boxSizing: 'border-box',
  };
  const label = {
    fontFamily: T.mono, fontSize: 10.5, color: T.muted,
    textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 500,
    display: 'block', marginBottom: 6,
  };

  return (
    <section id="quote" style={{
      padding: '36px 20px', background: T.cream2,
      borderTop: `1px solid ${T.line}`, borderBottom: `1px solid ${T.line}`,
    }}>
      <SectionLabel>Free estimate</SectionLabel>
      <H2>Tell us what's going on.</H2>
      <Sub>Takes about a minute. We'll text or call you back today — we promise no missed follow-ups.</Sub>

      {submitted ? (
        <div style={{
          marginTop: 22, padding: 22, borderRadius: 18,
          background: '#FFF', border: `1px solid ${T.line}`, textAlign: 'center',
        }}>
          <div style={{
            width: 48, height: 48, borderRadius: 999, margin: '0 auto',
            background: '#E7F4EC', color: '#1F9D55',
            display: 'grid', placeItems: 'center',
          }}>{icons.check}</div>
          <div style={{ fontFamily: T.display, fontWeight: 600, fontSize: 20, color: T.ink, marginTop: 14, letterSpacing: '-0.02em' }}>
            Thanks, {form.name.split(' ')[0] || 'friend'}!
          </div>
          <div style={{ fontFamily: T.body, fontSize: 14, color: T.muted, marginTop: 8, lineHeight: 1.45 }}>
            We got your message. Someone from the shop will reach out before close of business today.
          </div>
          <button onClick={() => setSubmitted(false)} style={{
            marginTop: 16, background: 'transparent', border: 'none',
            fontFamily: T.body, fontSize: 13, color: T.brand, fontWeight: 600, cursor: 'pointer',
          }}>Send another →</button>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
              style={{
                marginTop: 22, background: '#FFF', borderRadius: 18,
                padding: 18, border: `1px solid ${T.line}`,
                display: 'flex', flexDirection: 'column', gap: 14,
              }}>
          <div>
            <label style={label}>Your name</label>
            <input style={field} value={form.name} onChange={set('name')} placeholder="Maria Lopez" required/>
          </div>
          <div>
            <label style={label}>Phone number</label>
            <input style={field} value={form.phone} onChange={set('phone')} placeholder="(661) 555-0123" type="tel" required/>
          </div>
          <div>
            <label style={label}>Year, make & model</label>
            <input style={field} value={form.vehicle} onChange={set('vehicle')} placeholder="2014 Honda Civic" required/>
          </div>
          <div>
            <label style={label}>What can we help with?</label>
            <select style={{ ...field, appearance: 'none', backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23151311' stroke-width='2' stroke-linecap='round'><path d='M6 9l6 6 6-6'/></svg>")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center', paddingRight: 38 }}
                    value={form.service} onChange={set('service')}>
              <option>Not sure — please diagnose</option>
              <option>Oil change / fluids</option>
              <option>Brakes</option>
              <option>A/C or heater</option>
              <option>Tires or alignment</option>
              <option>Check engine light</option>
              <option>Battery / electrical</option>
              <option>Transmission</option>
              <option>Suspension / steering</option>
              <option>Something else</option>
            </select>
          </div>
          <div>
            <label style={label}>Anything else? <span style={{ textTransform: 'none', color: T.muted }}>(optional)</span></label>
            <textarea style={{ ...field, resize: 'none', height: 86, fontFamily: T.body }}
                      value={form.notes} onChange={set('notes')}
                      placeholder="Hearing a grinding noise when I brake, mostly in the morning…"/>
          </div>
          <Btn primary icon={icons.arrow} type="submit" style={{ marginTop: 4 }}>
            Request my estimate
          </Btn>
          <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.muted, textAlign: 'center', letterSpacing: '0.04em' }}>
            No spam — we use your number to follow up, that's it.
          </div>
        </form>
      )}
    </section>
  );
}

function Testimonials() {
  const reviews = [
    { name: 'Maria L.', town: 'Arvin', stars: 5,
      text: "Took my Civic in for brakes — they showed me everything before they fixed anything. Half the price the dealer quoted me. I won't go anywhere else.",
      vehicle: '2014 Honda Civic' },
    { name: 'Ramon V.', town: 'Lamont', stars: 5,
      text: "Truck broke down on a Friday. They had me back on the road by Saturday afternoon. Good honest people.",
      vehicle: '2007 Ford F-150' },
    { name: 'Jenna B.', town: 'Bakersfield', stars: 5,
      text: "First mechanic I've trusted in years. They actually explained what was wrong instead of talking down to me.",
      vehicle: '2019 Toyota RAV4' },
  ];
  return (
    <section style={{ padding: '36px 0 36px 20px' }}>
      <SectionLabel>Neighbors talking</SectionLabel>
      <H2 style={{ marginRight: 20 }}>4.9 out of 5,<br/>across 380+ reviews.</H2>

      <div style={{
        marginTop: 22, display: 'flex', gap: 12, overflowX: 'auto', paddingRight: 20,
        scrollSnapType: 'x mandatory',
      }}>
        {reviews.map((r, i) => (
          <article key={i} style={{
            flex: '0 0 280px', background: T.card, borderRadius: 18,
            padding: 18, border: `1px solid ${T.line}`,
            display: 'flex', flexDirection: 'column', gap: 12,
            scrollSnapAlign: 'start',
          }}>
            <div style={{ display: 'flex', gap: 2, color: T.brand }}>
              {Array.from({ length: r.stars }).map((_, j) => <span key={j}>{icons.star}</span>)}
            </div>
            <p style={{ fontFamily: T.display, fontWeight: 500, fontSize: 17.5, lineHeight: 1.3, color: T.ink, margin: 0, letterSpacing: '-0.015em', textWrap: 'pretty' }}>
              "{r.text}"
            </p>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10, marginTop: 'auto',
              paddingTop: 10, borderTop: `1px solid ${T.lineSoft}`,
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 999, background: T.cream2,
                color: T.ink2, display: 'grid', placeItems: 'center',
                fontFamily: T.display, fontWeight: 600, fontSize: 14,
              }}>{r.name[0]}</div>
              <div>
                <div style={{ fontFamily: T.body, fontSize: 13, fontWeight: 600, color: T.ink }}>{r.name} · {r.town}</div>
                <div style={{ fontFamily: T.mono, fontSize: 10.5, color: T.muted, marginTop: 2, letterSpacing: '0.05em' }}>{r.vehicle}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = React.useState(0);
  const qs = [
    ['Do you offer free estimates?',
      'Yes — for most repairs we can give you a ballpark over the phone or by text, and a written estimate after a 15-minute look at the vehicle. Diagnostics that need scan tools may be a small fee, but we tell you up front.'],
    ['How long will my repair take?',
      "Most jobs (brakes, batteries, A/C recharges, oil) are same-day. Bigger jobs like transmission service or timing belts usually take 1–2 days. We'll give you a clear timeline before we start."],
    ['Do you work on my make and model?',
      "We service all major makes — domestic, Japanese, Korean, and most European. If we can't help, we'll tell you who to call. No run-around."],
    ['Do you offer warranty on repairs?',
      "Every repair is backed by a 12-month / 12,000-mile written warranty. If something we touched isn't right, bring it back — we'll make it right at no charge."],
    ['What payment do you accept?',
      'Cash, all major cards, Apple Pay, and Google Pay. We also offer 0% financing on repairs over $499 through Synchrony Car Care.'],
  ];
  return (
    <section style={{ padding: '36px 20px', background: T.bg }}>
      <SectionLabel>Common questions</SectionLabel>
      <H2>Good answers,<br/>plain English.</H2>

      <div style={{ marginTop: 20, borderTop: `1px solid ${T.line}` }}>
        {qs.map(([q, a], i) => {
          const isOpen = open === i;
          return (
            <div key={i} style={{ borderBottom: `1px solid ${T.line}` }}>
              <button onClick={() => setOpen(isOpen ? -1 : i)} style={{
                width: '100%', background: 'transparent', border: 'none', cursor: 'pointer',
                padding: '18px 0', display: 'flex', alignItems: 'flex-start',
                justifyContent: 'space-between', gap: 14, textAlign: 'left',
                fontFamily: T.display, fontWeight: 600, fontSize: 16.5,
                letterSpacing: '-0.015em', color: T.ink, lineHeight: 1.3,
              }}>
                <span style={{ flex: 1 }}>{q}</span>
                <span style={{
                  flexShrink: 0, width: 28, height: 28, borderRadius: 8,
                  background: isOpen ? T.ink : T.cream2,
                  color: isOpen ? '#FFF' : T.ink,
                  display: 'grid', placeItems: 'center', marginTop: -2,
                  transition: 'background 0.15s',
                }}>{isOpen ? icons.minus : icons.plus}</span>
              </button>
              <div style={{
                maxHeight: isOpen ? 400 : 0, overflow: 'hidden',
                transition: 'max-height 0.25s ease, padding 0.25s ease',
                paddingBottom: isOpen ? 18 : 0,
              }}>
                <p style={{
                  fontFamily: T.body, fontSize: 14.5, color: T.ink2,
                  lineHeight: 1.55, margin: 0, paddingRight: 36,
                }}>{a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section style={{ padding: '36px 20px 28px', background: T.navy, color: '#FFF' }}>
      <SectionLabel tone="muted"><span style={{ color: '#F2C744' }}>Come on by</span></SectionLabel>
      <H2 style={{ color: '#FFF' }}>We're right off<br/>Bear Mountain.</H2>

      {/* "map" — stylized placeholder */}
      <div style={{
        marginTop: 22, height: 180, borderRadius: 18, overflow: 'hidden',
        position: 'relative', background: '#0A1B30',
        backgroundImage: `
          repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 28px),
          repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 28px)
        `,
      }}>
        {/* roads */}
        <div style={{ position: 'absolute', top: '55%', left: 0, right: 0, height: 18, background: 'rgba(255,255,255,0.08)', transform: 'skewY(-3deg)' }}/>
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: '38%', width: 12, background: 'rgba(255,255,255,0.06)' }}/>
        {/* pin */}
        <div style={{
          position: 'absolute', top: '38%', left: '40%',
          color: T.brand,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 999, background: T.brand,
            display: 'grid', placeItems: 'center', color: '#FFF',
            boxShadow: '0 0 0 8px rgba(208,63,30,0.25), 0 8px 20px rgba(0,0,0,0.4)',
          }}>{icons.pin}</div>
        </div>
        <div style={{
          position: 'absolute', bottom: 12, left: 12, right: 12,
          padding: '10px 12px', borderRadius: 10,
          background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(10px)',
          fontFamily: T.mono, fontSize: 11, letterSpacing: '0.05em',
          display: 'flex', justifyContent: 'space-between',
        }}>
          <span>BEAR MOUNTAIN BLVD</span>
          <span style={{ color: 'rgba(255,255,255,0.6)' }}>ARVIN, CA</span>
        </div>
      </div>

      <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', gap: 14 }}>
          <div style={{ color: '#F2C744', flexShrink: 0, marginTop: 2 }}>{icons.pin}</div>
          <div>
            <div style={{ fontFamily: T.mono, fontSize: 10, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Address</div>
            <div style={{ fontFamily: T.display, fontWeight: 500, fontSize: 16, marginTop: 4, lineHeight: 1.3 }}>
              {SHOP.address1}<br/>{SHOP.address2}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 14 }}>
          <div style={{ color: '#F2C744', flexShrink: 0, marginTop: 2 }}>{icons.phone}</div>
          <div>
            <div style={{ fontFamily: T.mono, fontSize: 10, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Call us</div>
            <a href={SHOP.phoneHref} style={{ fontFamily: T.display, fontWeight: 500, fontSize: 16, marginTop: 4, display: 'block', color: '#FFF', textDecoration: 'none' }}>
              {SHOP.phone}
            </a>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 14 }}>
          <div style={{ color: '#F2C744', flexShrink: 0, marginTop: 2 }}>{icons.clock}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: T.mono, fontSize: 10, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Hours</div>
            <div style={{ marginTop: 6, display: 'flex', flexDirection: 'column', gap: 4 }}>
              {SHOP.hours.map(([d, h]) => (
                <div key={d} style={{ display: 'flex', justifyContent: 'space-between', fontFamily: T.body, fontSize: 14 }}>
                  <span style={{ color: 'rgba(255,255,255,0.7)' }}>{d}</span>
                  <span style={{ fontWeight: 500 }}>{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <a href={SHOP.phoneHref} style={{
        marginTop: 24, display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: 10, padding: '14px 18px', borderRadius: 12,
        background: T.brand, color: '#FFF', textDecoration: 'none',
        fontFamily: T.body, fontSize: 15.5, fontWeight: 600,
      }}>
        {icons.phone} Call the shop
      </a>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{
      padding: '24px 20px 90px', background: T.navy,
      borderTop: '1px solid rgba(255,255,255,0.08)',
      color: 'rgba(255,255,255,0.55)',
      fontFamily: T.mono, fontSize: 11, letterSpacing: '0.05em',
      textAlign: 'center', lineHeight: 1.6,
    }}>
      © 2026 ARVIN AUTO & TIRE CO. · BUILT BY THE FAMILY<br/>
      <span style={{ color: 'rgba(255,255,255,0.3)' }}>ASE CERTIFIED · BAR REG #ARD00123456</span>
    </footer>
  );
}

function StickyCall() {
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 30,
      padding: '10px 12px 28px',
      background: 'linear-gradient(180deg, rgba(241,236,223,0) 0%, rgba(14,36,64,0.95) 40%)',
      pointerEvents: 'none',
    }}>
      <a href={SHOP.phoneHref} style={{
        pointerEvents: 'auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: 12, padding: '12px 14px 12px 16px', borderRadius: 999,
        background: T.brand, color: '#FFF', textDecoration: 'none',
        boxShadow: '0 12px 28px rgba(208,63,30,0.45), 0 0 0 1px rgba(255,255,255,0.1) inset',
      }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{
            width: 32, height: 32, borderRadius: 999, background: 'rgba(255,255,255,0.18)',
            display: 'grid', placeItems: 'center',
          }}>{icons.phone}</span>
          <span>
            <span style={{ display: 'block', fontFamily: T.mono, fontSize: 9.5, letterSpacing: '0.12em', textTransform: 'uppercase', opacity: 0.85 }}>Tap to call</span>
            <span style={{ display: 'block', fontFamily: T.display, fontWeight: 600, fontSize: 15, letterSpacing: '-0.01em' }}>{SHOP.phone}</span>
          </span>
        </span>
        <span style={{
          padding: '6px 10px', borderRadius: 999, background: 'rgba(0,0,0,0.18)',
          fontFamily: T.mono, fontSize: 9.5, letterSpacing: '0.1em', textTransform: 'uppercase',
        }}>Open now</span>
      </a>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────
function LandingPage() {
  return (
    <div style={{
      background: T.bg, color: T.ink, fontFamily: T.body,
      WebkitFontSmoothing: 'antialiased',
      position: 'relative', minHeight: '100%',
    }}>
      <TopBar/>
      <Hero/>
      <Services/>
      <Why/>
      <How/>
      <QuoteForm/>
      <Testimonials/>
      <FAQ/>
      <Contact/>
      <Footer/>
      <StickyCall/>
    </div>
  );
}

window.LandingPage = LandingPage;
