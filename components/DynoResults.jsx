/* Rider's guide. The curves are illustrations with no measured values. */
function DynoResults() {
  const { Card, Tabs } = window.DS;
  const { isMobile, isTablet } = useViewport();
  const [tab, setTab] = React.useState('Power');

  const topics = {
    Power: {
      title: 'Rear-wheel power',
      unit: 'Horsepower (hp)',
      color: 'var(--red-400)',
      curve: 'M 0 210 C 90 188 128 148 208 121 S 388 40 484 32 S 575 40 640 67',
      description: 'The illustrated power curve rises, peaks at higher RPM, then falls.',
      meaning: 'Power tells you how quickly the engine can do work. A chassis dyno measures power at the rear wheel.',
      reading: 'The highest point is peak power. Follow the line back toward the middle to see how power builds before that peak.',
    },
    Torque: {
      title: 'Torque',
      unit: 'Pound-feet (lb-ft)',
      color: 'var(--amber-500)',
      curve: 'M 0 170 C 72 122 104 63 180 56 S 310 41 384 51 S 535 104 640 189',
      description: 'The illustrated torque curve stays high through the middle of the RPM range before dropping.',
      meaning: 'Torque measures twisting force. A broad, flat section means the engine makes similar torque across that stretch of the rev range.',
      reading: 'Look at the RPM where you usually roll on the throttle. How much of the curve stays near its peak as the revs climb?',
    },
    AFR: {
      title: 'Air–fuel ratio',
      unit: 'Air to fuel by mass',
      color: 'var(--blue-500)',
      curve: 'M 0 77 C 48 63 104 82 151 76 S 230 92 288 117 S 353 162 417 150 S 556 177 640 160',
      description: 'The illustrated air–fuel ratio drops in the middle of the RPM range and then levels off.',
      meaning: 'AFR compares the mass of air with the mass of fuel. A higher ratio means a leaner mixture. A lower ratio means a richer one.',
      reading: 'The target depends on fuel and engine load. Ask which target the tuner used for that part of the run.',
    },
  };
  const topic = topics[tab];
  const label = { fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--steel-300)' };

  return (
    <div>
      <section className="th-dark" style={{ position: 'relative', overflow: 'hidden' }}>
        <Photo
          name="dyno-pull.jpg"
          alt=""
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 28%' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(8,8,12,0.97), rgba(8,8,12,0.75) 65%, rgba(8,8,12,0.4))' }} />
        <div style={{ position: 'relative', maxWidth: 1180, margin: '0 auto', padding: isMobile ? '40px 20px' : '56px 32px' }}>
          <Eyebrow style={{ color: 'var(--red-300)' }}>Thunderhorse Tuning · Rider’s guide</Eyebrow>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: isMobile ? 38 : 'var(--fs-section-title)', textTransform: 'uppercase', color: 'var(--white)', margin: '10px 0 0', lineHeight: 1.04 }}>How to read a dyno sheet</h1>
          <p style={{ maxWidth: 580, color: 'var(--bone)', fontSize: 17, lineHeight: 1.55, margin: '14px 0 0' }}>
            Read from left to right as engine speed rises. Choose a curve to see what its shape can tell you about a bike.
          </p>
        </div>
      </section>

      <Section dark style={{ paddingTop: 32, paddingBottom: 40 }}>
        <div style={{ display: 'grid', gridTemplateColumns: isTablet ? '1fr' : 'minmax(0, 1.85fr) 1fr', gap: isMobile ? 22 : 32, alignItems: 'center' }}>
          <Card padding="0" style={{ minWidth: 0, overflow: 'hidden' }}>
            <Tabs tabs={Object.keys(topics)} value={tab} onChange={setTab} style={{ padding: isMobile ? '4px 0 0' : '8px 12px 0', justifyContent: isMobile ? 'center' : 'flex-start' }} />
            <figure style={{ margin: 0, padding: isMobile ? 16 : 24 }}>
              <figcaption style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <span style={{ ...label, display: 'inline-flex', gap: 8, alignItems: 'center', color: 'var(--bone)' }}>
                  <span aria-hidden="true" style={{ height: 3, width: 20, background: topic.color }} />{topic.unit}
                </span>
                <strong style={{ ...label, color: 'var(--steel-200)' }}>Illustration only · No customer data</strong>
              </figcaption>
              <svg viewBox="0 0 640 240" role="img" aria-label={topic.description} style={{ width: '100%', display: 'block', margin: '20px 0 10px', overflow: 'visible' }}>
                {[0, 60, 120, 180, 240].map(y => <line key={y} x1="0" x2="640" y1={y} y2={y} stroke="var(--ink-500)" />)}
                {[0, 80, 160, 240, 320, 400, 480, 560, 640].map(x => <line key={x} x1={x} x2={x} y1="0" y2="240" stroke="var(--ink-600)" />)}
                <path d={topic.curve + ' L 640 240 H 0 Z'} fill={topic.color} opacity="0.1" />
                <path d={topic.curve} stroke={topic.color} strokeWidth="3" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
              </svg>
              <div style={{ ...label, display: 'flex', justifyContent: 'space-between' }}><span>Low RPM</span><span>High RPM</span></div>
            </figure>
          </Card>
          <div aria-live="polite" aria-atomic="true">
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h2)', lineHeight: 1.1, textTransform: 'uppercase', color: 'var(--white)', margin: 0 }}>{topic.title}</h2>
            <p style={{ fontSize: 17, lineHeight: 1.55, margin: '12px 0 20px' }}>{topic.meaning}</p>
            <p style={{ borderLeft: '3px solid ' + topic.color, paddingLeft: 16, fontSize: 16, lineHeight: 1.55, color: 'var(--bone)', margin: 0 }}>{topic.reading}</p>
          </div>
        </div>
      </Section>

      <Section style={{ paddingTop: 40, paddingBottom: 44 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h2)', textTransform: 'uppercase', color: 'var(--text-strong)', margin: 0 }}>Comparing two runs</h2>
        <p style={{ maxWidth: 720, margin: '10px 0 0', fontSize: 17, lineHeight: 1.6 }}>
          Check that the bike, gear, dyno settings and test conditions match. Pick an RPM you use often and compare both lines at that point. If you felt a hesitation on the road, tell the tuner the gear and throttle position too.
        </p>
      </Section>
    </div>
  );
}
Object.assign(window, { DynoResults });
