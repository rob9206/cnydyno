/* DynoAI product page and standalone VE example. */
function DynoAIRange({ id, label, value, min, max, step, onChange, unit = '' }) {
  const displayValue = value.toFixed(1) + unit;
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
        <label htmlFor={id} style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--steel-200)' }}>{label}</label>
        <span aria-hidden="true" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 16, color: 'var(--red-300)' }}>{displayValue}</span>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={displayValue}
        onChange={(e) => {
          const input = e.currentTarget;
          const next = input.valueAsNumber;
          if (Number.isFinite(next) && next >= min && next <= max && input.validity.valid) onChange(next);
        }}
        style={{ display: 'block', width: '100%', height: 44, margin: 0, accentColor: 'var(--red-400)', cursor: 'pointer' }} />
    </div>
  );
}

function DynoAI({ go }) {
  const { Card, CardTitle } = window.DS;
  const { isMobile } = useViewport();
  const [cur, setCur] = React.useState(85);
  const [target, setTarget] = React.useState(13.2);
  const [measured, setMeasured] = React.useState(14.5);

  // DynoAI v2.0.0 VE math uses the measured/target ratio with a default ±15% limit.
  const ratio = measured / target;
  const factor = Math.max(0.85, Math.min(1.15, ratio));
  const status = measured === target ? 'On target' : measured > target ? 'Leaner than target' : 'Richer than target';
  // Round only the displayed result, including exact half-tenths at the limits.
  const result = (Math.round(cur * factor * 10 + 1e-9) / 10).toFixed(1);
  const cardPad = isMobile ? '20px 18px' : '24px 26px';

  const sectionTitle = {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: 'var(--fs-section-title)',
    textTransform: 'uppercase',
    color: 'var(--text-strong)',
    margin: '8px 0 0',
  };

  return (
    <div>
      {/* HERO */}
      <section className="th-dark" style={{ position: 'relative', background: 'var(--ink-900)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(800px 460px at 30% 10%, rgba(209,10,17,0.16), transparent 60%)' }} />
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: isMobile ? '44px 20px 40px' : '64px 32px 52px', position: 'relative', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.15fr 0.85fr', gap: isMobile ? 28 : 44, alignItems: 'center' }}>
          <div>
            <Eyebrow>Our Technology</Eyebrow>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: isMobile ? '4rem' : '4.75rem', lineHeight: 0.95, textTransform: 'uppercase', color: 'var(--white)', margin: '10px 0 0' }}>Dyno<span style={{ color: 'var(--red-500)' }}>AI</span></h1>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 15, color: 'var(--steel-200)', margin: '16px 0 0' }}>How we use your bike’s dyno data</p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 18, lineHeight: 1.55, color: 'var(--steel-300)', maxWidth: 560, margin: '16px 0 0' }}>
              A bike can pull hard at full throttle and still stumble at cruising speed. DynoAI helps <a href="/rob-dawson/" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '0.15em' }}>our tuner</a> see which engine speeds and loads we’ve tested and where to check next.
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, lineHeight: 1.55, color: 'var(--steel-300)', maxWidth: 540, margin: '14px 0 0' }}>
              Each cell in a <strong style={{ color: 'var(--bone)' }}>volumetric efficiency (VE) map</strong> estimates how much air the engine draws in at a particular speed and load. The engine computer uses that value to calculate fuel delivery.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
              <window.ShopLink variant="primary" href="/book/" iconLeft={<Ico n="Calendar" s={16} />}>Book a Tune</window.ShopLink>
              <window.ShopLink variant="secondary" href="#ve-calculator">Try the VE calculator</window.ShopLink>
            </div>
          </div>
          <div style={{ position: 'relative', border: '1px solid var(--ink-600)', borderRadius: 'var(--radius-md)', overflow: 'hidden', boxShadow: '0 24px 60px -20px rgba(0,0,0,0.7), 0 0 0 1px rgba(209,10,17,0.18)' }}>
            <Photo
              name="dyno-ve-map.jpg"
              alt="DynoAI volumetric-efficiency map on the dyno screen"
              sizes={isMobile ? '100vw' : '(max-width: 1180px) 40vw, 420px'}
              loading="eager"
              fetchPriority="high"
              style={{ display: 'block', width: '100%', height: isMobile ? 300 : 440, objectFit: 'cover', objectPosition: 'center 32%' }}
            />
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '28px 14px 11px', background: 'linear-gradient(transparent, rgba(8,8,12,0.92))', display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--red-500)', boxShadow: '0 0 8px var(--red-500)' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, letterSpacing: '0.05em', color: 'var(--steel-200)' }}>DYNOAI · VE MAP BY RPM AND LOAD</span>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <Section>
        <Eyebrow>How it works</Eyebrow>
        <h2 style={{ ...sectionTitle, marginBottom: 28 }}>What happens on the dyno</h2>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, minmax(0, 1fr))', gap: 16 }}>
          {[
            { n: '01', t: 'Log the run', d: 'We record engine speed, load and air-fuel ratio (AFR). Those readings show which cells the bike visited and how the measured mixture compared with the target.' },
            { n: '02', t: 'Identify gaps', d: 'DynoAI can estimate values for untested cells. A full map can still have gaps in the logged data. A wide-open throttle run alone leaves cruising conditions unverified.' },
            { n: '03', t: 'Watch the readings', d: 'With compatible sensors and data channels, DynoAI can flag readings outside configured limits. The operator monitors the bike and decides when to stop a run.' },
            { n: '04', t: 'Verify changes', d: 'The tuner reviews proposed changes and checks the mixture again under load. Your bike’s setup and the readings determine how many runs are needed.' },
          ].map((s) => (
            <Card key={s.n} rail padding={cardPad}>
              <div style={{ display: 'flex', gap: isMobile ? 12 : 16, alignItems: 'flex-start' }}>
                <span aria-hidden="true" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 26, color: 'var(--red-500)', lineHeight: 1 }}>{s.n}</span>
                <div>
                  <CardTitle>{s.t}</CardTitle>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, lineHeight: 1.5, color: 'var(--steel-600)', margin: '6px 0 0' }}>{s.d}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* VE CALCULATOR */}
      <Section dark id="ve-calculator" style={{ scrollMarginTop: 84 }}>
        <Eyebrow>VE calculator · Demonstration only</Eyebrow>
        <h2 style={{ ...sectionTitle, color: 'var(--white)' }}>Explore one cell in the map</h2>
        <p style={{ maxWidth: 720, margin: '12px 0 24px', color: 'var(--steel-200)', lineHeight: 1.55 }}>
          Move the sliders to see how a sample AFR reading changes the VE calculation. These example values are for learning only. Do not use them to tune your bike.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, minmax(0, 1fr))', gap: 16 }}>
          <Card padding={cardPad} style={{ background: 'var(--ink-800)', borderColor: 'var(--ink-600)' }}>
            <div role="group" aria-label="Example VE and air-fuel ratios" style={{ display: 'grid', gap: 12 }}>
              <DynoAIRange id="dynoai-ve" label="Current VE" value={cur} min={50} max={120} step={0.5} onChange={setCur} unit="%" />
              <DynoAIRange id="dynoai-target" label="Target AFR" value={target} min={11} max={15} step={0.1} onChange={setTarget} />
              <DynoAIRange id="dynoai-measured" label="Measured AFR" value={measured} min={11} max={16} step={0.1} onChange={setMeasured} />
            </div>
          </Card>
          <Card padding={cardPad} style={{ background: 'var(--black)', borderColor: 'var(--ink-600)' }}>
            <div style={{ fontSize: 15, color: 'var(--steel-200)', lineHeight: 1.5 }}>
              DynoAI divides measured AFR by target AFR. Its default ±15% limit keeps the correction factor between 0.85 and 1.15. Multiply current VE by that factor to get the example below.
            </div>
            <dl style={{ margin: '10px 0 14px' }}>
              {[
                ['dynoai-ratio', 'Measured ÷ target', ratio.toFixed(4)],
                ['dynoai-factor', 'Correction factor', factor.toFixed(4)],
              ].map(([id, label, value]) => (
                <div key={id} style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: 4, padding: '8px 0', borderBottom: '1px solid var(--ink-600)' }}>
                  <dt style={{ fontSize: 14, color: 'var(--steel-300)' }}>{label}</dt>
                  <dd id={id} style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: 15, color: 'var(--bone)' }}>{value}</dd>
                </div>
              ))}
            </dl>
            <div role="status" aria-atomic="true">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 6 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--steel-200)' }}>Example VE</span>
                <span id="dynoai-result" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 32, color: 'var(--red-300)' }}>{result}%</span>
              </div>
              <div id="dynoai-status" style={{ fontWeight: 600, color: 'var(--steel-200)' }}>{status}</div>
              {Math.abs(factor - ratio) > 1e-9 && <div id="dynoai-limit" style={{ fontSize: 14, marginTop: 4, color: 'var(--amber-500)' }}>{ratio > 1 ? '+15%' : '−15%'} limit applied</div>}
            </div>
          </Card>
        </div>
      </Section>

      <Section>
        <Eyebrow>Before your appointment</Eyebrow>
        <h2 style={sectionTitle}>How does your bike ride?</h2>
        <p style={{ maxWidth: 660, lineHeight: 1.55, margin: '12px 0 0', color: 'var(--steel-600)' }}>
          Tell us your bike’s year, make, model and modifications. If it hesitates or surges, describe when you feel it. Details like a warm engine, steady highway speed or rolling on the throttle help us plan what to check.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 24 }}>
          <window.ShopLink block={isMobile} variant="primary" size="lg" href="/book/" iconLeft={<Ico n="Calendar" s={18} />}>Book a Tune</window.ShopLink>
          <window.ShopLink block={isMobile} variant="secondary" size="lg" href={window.CONSULT_URL} target="_blank" rel="noopener noreferrer" iconRight={<Ico n="ArrowRight" s={18} />}>Schedule a Consultation</window.ShopLink>
        </div>
      </Section>
    </div>
  );
}
Object.assign(window, { DynoAI });
