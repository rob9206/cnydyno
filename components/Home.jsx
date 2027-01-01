/* Shop services, tuning process and appointment requests. */
function Home({ go }) {
  const { Card, CardTitle } = window.DS;
  const { isMobile, isTablet } = useViewport();

  const services = [
    { icon: 'Target', title: 'Full Dyno Tune', body: 'We adjust fueling, ignition timing and idle for your engine, intake and exhaust.' },
    { icon: 'Cpu', title: 'Diagnostics', body: 'If your bike hesitates or surges, an ECU scan and a baseline dyno run can help narrow down the cause.' },
    { icon: 'Bike', title: 'Performance Builds', body: 'Planning new cams or a big bore kit? Talk through parts, installation and tuning before you order.' },
    { icon: 'Users', title: 'Group & Event Tuning', body: 'Organizing a club meet or shop event in Central New York? Send the location, date and bike count.' },
  ];

  const sectionTitle = {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: 'var(--fs-section-title)',
    textTransform: 'uppercase',
    letterSpacing: '-0.01em',
    color: 'var(--text-strong)',
    margin: '8px 0 0',
  };

  return (
    <div>
      {/* HERO */}
      <section className="th-dark" style={{ position: 'relative', background: 'var(--ink-900)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(900px 500px at 78% 25%, rgba(209,10,17,0.18), transparent 60%)' }} />
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: isMobile ? '44px 20px 52px' : '76px 32px 84px', position: 'relative', display: 'grid', gridTemplateColumns: (isMobile || isTablet) ? '1fr' : '1.15fr 0.85fr', gap: isMobile ? 28 : 40, alignItems: 'center' }}>
          <div>
            <Eyebrow>Thunderhorse Tuning · Utica, NY</Eyebrow>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: isMobile ? 44 : (isTablet ? 54 : 62), lineHeight: 0.96, letterSpacing: '-0.01em', textTransform: 'uppercase', color: 'var(--white)', margin: '14px 0 0' }}>
              Motorcycle<br /><span style={{ color: 'var(--red-400)' }}>Dyno</span> Tuning
            </h1>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 18, lineHeight: 1.55, color: 'var(--steel-200)', maxWidth: 490, margin: '20px 0 30px' }}>
              We tune Harley-Davidson and Indian V-twins in Central New York. Tell us what you’ve changed on your bike and how it feels out on the road.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <window.ShopLink size="lg" href="/book/" iconLeft={<Ico n="Calendar" s={18} />}>Request a Tune</window.ShopLink>
              <window.ShopLink variant="secondary" size="lg" href="/services/" iconRight={<Ico n="ArrowRight" s={18} />}>Services &amp; Pricing</window.ShopLink>
            </div>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'relative', border: '1px solid var(--ink-600)', borderRadius: 'var(--radius-md)', overflow: 'hidden', boxShadow: '0 24px 60px -20px rgba(0,0,0,0.7), 0 0 0 1px rgba(209,10,17,0.18)' }}>
              <Photo
                name="dyno-rider-plaid.jpg"
                alt="Motorcycle strapped to the dyno at the Utica shop"
                sizes={isMobile ? '100vw' : '(max-width: 1100px) 84vw, 38vw'}
                loading="eager"
                fetchPriority="high"
                style={{ display: 'block', width: '100%', height: isMobile ? 300 : 460, objectFit: 'cover', objectPosition: '60% center' }}
              />
              <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '28px 16px 12px', background: 'linear-gradient(transparent, rgba(8,8,12,0.92))', display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--red-500)', boxShadow: '0 0 8px var(--red-500)' }} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, letterSpacing: '0.06em', color: 'var(--steel-200)' }}>ON THE DYNO · 609 COLUMBIA ST, UTICA NY</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <Section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <Eyebrow>Shop services</Eyebrow>
            <h2 style={sectionTitle}>What does your bike need?</h2>
          </div>
          <window.ShopLink variant="ghost" href="/services/" iconRight={<Ico n="ArrowRight" s={16} />}>Compare prices</window.ShopLink>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)', gap: 16 }}>
          {services.map((s) => (
            <Card key={s.title} rail padding="var(--space-6)">
              <div style={{ display: 'flex', gap: 16 }}>
                <span style={{ flexShrink: 0, width: 46, height: 46, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'var(--red-50)', borderRadius: 'var(--radius-md)', color: 'var(--red-600)' }}>
                  <Ico n={s.icon} s={24} />
                </span>
                <div>
                  <CardTitle>{s.title}</CardTitle>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, lineHeight: 1.5, color: 'var(--steel-600)', margin: '6px 0 0' }}>{s.body}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* DYNOAI PROCESS */}
      <Section dark>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 36, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <Eyebrow>Inside the shop</Eyebrow>
            <h2 style={{ ...sectionTitle, color: 'var(--white)' }}>How we tune with DynoAI</h2>
          </div>
          <window.ShopLink variant="secondary" href="/dynoai/" iconRight={<Ico n="ArrowRight" s={16} />}>About DynoAI</window.ShopLink>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: 1, background: 'var(--ink-600)', border: '1px solid var(--ink-600)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
          {[
            { n: '01', t: 'Talk through the ride', d: 'Describe when the bike acts up. Does it stumble on a cold start or hesitate when you open the throttle?' },
            { n: '02', t: 'Record a baseline', d: 'A dyno run shows how power and torque change as engine speed rises.' },
            { n: '03', t: 'Review fueling', d: 'DynoAI helps Rob compare recorded air–fuel ratios with the targets for your setup.' },
            { n: '04', t: 'Check the changes', d: 'Rob decides which adjustments to make and compares follow-up runs with the baseline.' },
          ].map((p) => (
            <div key={p.n} style={{ background: 'var(--ink-800)', padding: '24px 22px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 30, color: 'var(--red-500)' }}>{p.n}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 17, textTransform: 'uppercase', color: 'var(--bone)', margin: '8px 0 6px' }}>{p.t}</div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--steel-300)', margin: 0, lineHeight: 1.5 }}>{p.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* SHOP FLOOR GALLERY */}
      <Section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <Eyebrow>609 Columbia St · Utica, NY</Eyebrow>
            <h2 style={sectionTitle}>On the shop floor</h2>
          </div>
          <window.ShopLink variant="ghost" href="/dyno/" iconRight={<Ico n="ArrowRight" s={16} />}>How to read a dyno sheet</window.ShopLink>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)', gridAutoRows: isMobile ? 160 : 240, gap: 4, background: 'var(--ink-900)', padding: 4, borderRadius: 'var(--radius-md)' }}>
          {[
            { src: 'dyno-pull.jpg', cap: 'Motorcycle on the dyno', span: 2, pos: 'center 38%' },
            { src: 'dyno-ve-map.jpg', cap: 'Fuel map', span: 1, pos: 'center 30%' },
            { src: 'laptop-tuning.jpg', cap: 'Reviewing the data', span: 1, pos: '40% center' },
            { src: 'shop-front-609.jpg', cap: '609 Columbia St', span: 1, pos: 'center 65%' },
            { src: 'dyno-rider-plaid.jpg', cap: 'At the controls', span: 1, pos: '58% center' },
          ].map((p) => (
            <figure key={p.src + p.cap} className="gtile" style={{ gridColumn: p.span === 2 ? 'span 2' : 'span 1', position: 'relative', margin: 0, overflow: 'hidden', borderRadius: 'var(--radius-sm)' }}>
              <Photo
                name={p.src}
                alt={p.cap}
                sizes={p.span === 2 ? '(max-width: 767px) 100vw, 66vw' : '(max-width: 767px) 50vw, 33vw'}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: p.pos, display: 'block', transition: 'transform var(--dur-slow) var(--ease-out)', filter: 'brightness(0.86) contrast(1.07) saturate(0.92)' }}
              />
              <figcaption style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '24px 12px 9px', background: 'linear-gradient(transparent, rgba(8,8,12,0.88))', fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.04em', color: 'var(--steel-200)' }}>{p.cap}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* TUNER AND BOOKING */}
      <Section style={{ paddingTop: 0 }}>
        <div style={{ display: 'grid', gridTemplateColumns: isTablet ? '1fr' : '1.1fr 0.9fr', gap: 18 }}>
          <Card padding="0" style={{ overflow: 'hidden', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '210px 1fr' }}>
            <Photo
              name="laptop-tuning.jpg"
              alt="Tuning a motorcycle with a laptop"
              sizes={isMobile ? '100vw' : '210px'}
              style={{ width: '100%', height: isMobile ? 220 : '100%', minHeight: 220, objectFit: 'cover', objectPosition: '38% center' }}
            />
            <div style={{ alignSelf: 'center', padding: 24 }}>
              <Eyebrow>Meet the tuner</Eyebrow>
              <h2 style={{ ...sectionTitle, fontSize: 'var(--fs-h2)' }}><a href="/rob-dawson/" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '0.15em' }}>Rob Dawson</a></h2>
              <p style={{ margin: '10px 0 0', fontSize: 16, lineHeight: 1.55, color: 'var(--steel-600)' }}>
                Rob runs the Utica shop and built DynoAI. Ask him to show you where your usual cruising RPM falls on the dyno sheet.
              </p>
            </div>
          </Card>
          <div className="th-dark" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', background: 'linear-gradient(120deg, #0F1118, #22151A)', borderLeft: '5px solid var(--red-500)', borderRadius: 'var(--radius-md)', padding: isMobile ? 22 : 32 }}>
            <h2 style={{ ...sectionTitle, fontSize: 'var(--fs-h2)', margin: 0 }}>Request a shop date</h2>
            <p style={{ fontSize: 16, lineHeight: 1.55, color: 'var(--steel-200)', margin: '10px 0 20px' }}>
              Include your bike’s year, make, model and modifications. Choose a preferred date at least two weeks out. We’ll confirm by email.
            </p>
            <window.ShopLink href="/book/" iconLeft={<Ico n="Calendar" />}>Choose a date</window.ShopLink>
          </div>
        </div>
      </Section>
    </div>
  );
}
Object.assign(window, { Home });
