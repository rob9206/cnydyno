/* Services / pricing — real Thunderhorse offerings, filterable. */
function Services({ go }) {
  const { Card, CardTitle, Badge, Tag } = window.DS;
  const { isMobile, isTablet } = useViewport();
  const [filter, setFilter] = React.useState('all');

  const tiers = [
    { id: 'tune', cat: 'shop', name: 'Full Dyno Tune', price: '650', suffix: 'starting at', popular: true, blurb: 'We record a baseline, review fueling and timing for your setup, then check calibration changes on the dyno.', feats: ['In-house dyno session', 'Log review with DynoAI', 'Air-fuel ratio checks', 'Follow-up pulls', 'Dyno sheets included'] },
    { id: 'diag', cat: 'shop', name: 'Diagnostic & Correction', price: '300', suffix: 'starting at', popular: false, blurb: 'We start with an ECU scan and a baseline pull. Tell us when you feel a stumble, surge or hesitation so we can investigate the conditions behind it.', feats: ['ECU scan', 'Baseline dyno pull', 'Review of logged data', 'Calibration changes as needed'] },
    { id: 'build', cat: 'build', name: 'Performance Builds', price: 'Quote', suffix: 'per build', popular: false, blurb: 'Tell us about your engine, the parts you already have and how you ride. We’ll review fitment and quote the work for your bike.', feats: ['Intake and exhaust upgrades', 'Cam and big bore options', 'Parts, installation and tuning', 'Free consultation'] },
  ];
  const event = { name: 'Group & Event Tuning', area: 'Central New York', blurb: 'Planning a club day, rally or shop event in Central New York? Send us the location, preferred date and bike count so we can check availability and quote the event.' };
  const faqs = [
    {
      q: 'What should I bring to my tune appointment?',
      a: 'Bring a mechanically sound bike, at least half a tank of fresh premium fuel, and a list of modifications. Include your tuner and any previous dyno sheets if you have them.',
    },
    {
      q: 'How long does a full dyno tune usually take?',
      a: 'Time depends on your bike, its current tune and any issues we find. Send us your year, make, model and modifications so we can estimate how much time to allow.',
    },
    {
      q: 'What changes the final price?',
      a: 'Complex hardware combinations, troubleshooting time, and custom build requirements can shift pricing. We confirm scope before the session starts.',
    },
    {
      q: 'Do you handle group or event tuning?',
      a: 'Yes. Group/event service is available across Central New York for 5+ bikes. Submit a request and we will coordinate logistics and schedule.',
    },
  ];

  const filters = [['all', 'All'], ['shop', 'Shop'], ['build', 'Builds'], ['event', 'Group / Event']];
  const showTier = (t) => filter === 'all' || t.cat === filter;
  const showEvent = filter === 'all' || filter === 'event';

  return (
    <div>
      {/* PHOTO HERO STRIP */}
      <section className="th-dark" style={{ position: 'relative', height: 260, overflow: 'hidden' }}>
        <Photo
          name="dyno-pull.jpg"
          alt="Motorcycle making a pull on the Thunderhorse dyno"
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 38%', display: 'block', filter: 'brightness(0.55)' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(8,8,12,0.85) 0%, rgba(8,8,12,0.3) 60%, transparent)' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', padding: '0 44px' }}>
          <div>
            <Eyebrow style={{ marginBottom: 8 }}>Utica, NY · Motorcycle tuning</Eyebrow>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: isMobile ? 'var(--fs-display-md)' : '3.25rem', lineHeight: 0.97, textTransform: 'uppercase', color: 'var(--white)', margin: 0 }}>Services<br />&amp; Pricing</h1>
          </div>
        </div>
      </section>

      <Section style={{ paddingBottom: 24 }}>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 17, color: 'var(--text-muted)', maxWidth: 640, margin: '0 0 24px' }}>Full dyno tunes start at $650 at our Utica shop. We specialize in Harley-Davidson and Indian V-twins. Send us your model and modifications so we can confirm compatibility and pricing.</p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {filters.map(([id, lab]) => (
            <Tag key={id} selected={filter === id} onClick={() => setFilter(id)}>{lab}</Tag>
          ))}
        </div>
      </Section>

      <section style={{ background: 'var(--surface-page)', padding: '0 32px 40px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2,minmax(0,1fr))' : 'repeat(3,minmax(0,1fr))', gap: 16 }}>
          {tiers.filter(showTier).map((t) => (
            <Card key={t.id} rail={t.popular} padding="0" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ padding: '24px 24px 18px', borderBottom: '1px solid var(--border)', background: t.popular ? 'var(--ink-900)' : 'var(--surface-card)' }} className={t.popular ? 'th-dark' : ''}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 14 }}>
                  <CardTitle style={{ color: t.popular ? 'var(--white)' : 'var(--text-strong)' }}>{t.name}</CardTitle>
                  {t.popular && <Badge tone="brand" solid>In the shop</Badge>}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                  {t.price !== 'Quote' && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 16, color: t.popular ? 'var(--steel-400)' : 'var(--text-muted)' }}>$</span>}
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: t.price === 'Quote' ? 30 : 42, lineHeight: 1, color: t.popular ? 'var(--red-400)' : 'var(--text-strong)' }}>{t.price}</span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: t.popular ? 'var(--steel-400)' : 'var(--text-muted)', marginLeft: 4 }}>{t.suffix}</span>
                </div>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, lineHeight: 1.5, color: t.popular ? 'var(--steel-300)' : 'var(--text-muted)', margin: '12px 0 0' }}>{t.blurb}</p>
              </div>
              <div style={{ padding: '18px 24px 22px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 9, flex: 1 }}>
                  {t.feats.map((f) => (
                    <li key={f} style={{ display: 'flex', gap: 9, alignItems: 'center', fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--text-body)' }}>
                      <Ico n="Check" s={15} color="var(--red-500)" /> {f}
                    </li>
                  ))}
                </ul>
                <window.ShopLink block variant={t.popular ? 'primary' : 'secondary'} style={{ marginTop: 20 }} href={t.id === 'tune' ? '/book/' : '/book/?service=' + t.id}>{t.price === 'Quote' ? 'Request Quote' : 'Book Now'}</window.ShopLink>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {showEvent && (
        <Section style={{ paddingTop: 24 }}>
          <Card padding="0" rail style={{ overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'minmax(0, 1fr) auto', alignItems: 'center', gap: 24, padding: isMobile ? '20px 16px' : '26px 30px' }}>
              <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
                <span style={{ flexShrink: 0, width: 50, height: 50, display: isMobile ? 'none' : 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'var(--red-50)', borderRadius: 'var(--radius-md)', color: 'var(--red-600)' }}>
                  <Ico n="Users" s={26} />
                </span>
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
                    <CardTitle>{event.name}</CardTitle>
                    <Badge tone="neutral">5+ bikes</Badge>
                  </div>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, lineHeight: 1.5, color: 'var(--text-muted)', margin: '6px 0 0', maxWidth: 680 }}>{event.blurb}</p>
                </div>
              </div>
              <window.ShopLink variant="secondary" href="/book/?service=event" iconRight={<Ico n="ArrowRight" s={16} />}>Request Event Quote</window.ShopLink>
            </div>
          </Card>
        </Section>
      )}

      <Section style={{ paddingTop: 20 }}>
        <div style={{ marginBottom: 22 }}>
          <Eyebrow>Before you book</Eyebrow>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--fs-section-title)', textTransform: 'uppercase', letterSpacing: '-0.01em', color: 'var(--text-strong)', margin: '8px 0 0' }}>Frequently Asked Questions</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 12 }}>
          {faqs.map((f) => (
            <Card key={f.q} padding="18px 18px">
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'var(--fs-h4)', textTransform: 'uppercase', letterSpacing: '0.02em', color: 'var(--text-strong)' }}>{f.q}</h3>
              <p style={{ margin: '8px 0 0', fontFamily: 'var(--font-body)', fontSize: 14.5, lineHeight: 1.55, color: 'var(--text-muted)' }}>{f.a}</p>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
}
Object.assign(window, { Services });
