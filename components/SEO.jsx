/* ================================================================
   SEO.jsx — Thunderhorse Tuning
   Manages <head> meta tags dynamically as the SPA route changes.
   Injects:
     · <title> + description + robots + canonical
     · Open Graph (og:*) + Twitter Card
     · LocalBusiness JSON-LD (once, all routes)
     · FAQPage JSON-LD (services route only)
   ================================================================ */

const SITE_URL = 'https://thunderhorsetuning.com';
// Branded banner for social share cards (og:image / twitter:image)
const OG_IMAGE  = SITE_URL + '/assets/og-image.jpg';
// Real shop photo for LocalBusiness structured data (Google prefers a photo)
const BUSINESS_IMAGE = SITE_URL + '/assets/photos/dyno-rider-plaid.jpg';

/* ── Per-route copy ─────────────────────────────────────────── */
const PAGE_META = {
  home: {
    title: 'Motorcycle Dyno Tuning in Utica, NY | Thunderhorse Tuning',
    description: 'Get a custom motorcycle dyno tune in Utica, NY. We specialize in Harley-Davidson and Indian V-twins. See pricing and request a date at 609 Columbia St.',
    path: '/',
  },
  services: {
    title: 'Dyno Tuning Prices in Utica, NY | Thunderhorse Tuning',
    description: 'Compare full dyno tunes from $650, diagnostics from $300 and custom build quotes. Ask about group tuning for five or more bikes in Central New York.',
    path: '/services/',
  },
  dynoai: {
    title: 'DynoAI Motorcycle ECU Calibration | Thunderhorse Tuning',
    description: 'See how Rob Dawson uses DynoAI at our Utica shop to review air-fuel ratios, map fuel delivery and check your motorcycle on the dyno.',
    path: '/dynoai/',
  },
  book: {
    title: 'Request a Dyno Tune in Utica, NY | Thunderhorse Tuning',
    description: 'Choose a preferred date at least two weeks ahead for motorcycle dyno tuning in Utica. We confirm by email. You can also schedule a 30-minute consultation.',
    path: '/book/',
  },
  dyno: {
    title: 'Dyno Results Dashboard | Thunderhorse Tuning',
    description: 'Live dyno results — peak power, torque, AFR, and knock monitoring. Powered by DynoAI proprietary calibration software.',
    path: '/dyno/',
    robots: 'noindex, nofollow',
  },
  status: {
    title: 'Live Tune Status | Thunderhorse Tuning',
    description: 'Follow your bike live while it\u2019s on the dyno or in storage at Thunderhorse Tuning — stage by stage, pull by pull.',
    path: '/status/',
    robots: 'noindex, nofollow',
  },
  statusadmin: {
    title: 'Status Console | Thunderhorse Tuning',
    description: 'Shop-side console for the Thunderhorse live job status portal.',
    path: '/status/admin/',
    robots: 'noindex, nofollow',
  },
};

/* ── LocalBusiness JSON-LD ──────────────────────────────────── */
const LOCAL_BUSINESS_LD = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'MotorcycleRepair'],
  '@id': SITE_URL + '/#business',
  name: 'Thunderhorse Tuning',
  legalName: 'Thunderhorse Tuning LLC',
  description: 'Precision V-twin motorcycle dyno tuning in Utica, NY. Harley-Davidson, Indian & Ducati specialists.',
  url: SITE_URL + '/',
  telephone: '+13155703288',
  email: 'dawsonmotoring@gmail.com',
  logo: SITE_URL + '/assets/logos/thunderhorse-badge-red.png',
  image: BUSINESS_IMAGE,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '609 Columbia St',
    addressLocality: 'Utica',
    addressRegion: 'NY',
    postalCode: '13502',
    addressCountry: 'US',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday'],
      opens: '09:00',
      closes: '15:00',
    },
  ],
  priceRange: '$$',
  currenciesAccepted: 'USD',
  areaServed: [
    'Utica, NY', 'Rome, NY', 'Syracuse, NY',
    'Cooperstown, NY', 'Oneonta, NY', 'Herkimer, NY',
  ].map(function(name) { return { '@type': 'City', name: name }; }),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Motorcycle Dyno Tuning Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Full Dyno Tune',
          description: 'Custom ECU calibration via DynoAI — physics-based VE modeling, real-time knock/AFR monitoring, full dyno sheets included.',
          provider: { '@id': SITE_URL + '/#business' },
        },
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceCurrency: 'USD',
          minPrice: 650,
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Diagnostic & Tune Correction',
          description: 'Identify and correct existing tune issues — AFR analysis, knock review, VE table correction.',
          provider: { '@id': SITE_URL + '/#business' },
        },
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceCurrency: 'USD',
          minPrice: 300,
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Performance Build Tuning',
          description: 'Stage 1 through big bore, stroker and forced induction — quoted individually.',
          provider: { '@id': SITE_URL + '/#business' },
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Group & Event Tuning',
          description: 'Motorcycle rallies, MC club meets and shop events across Central New York. 5-bike minimum.',
          provider: { '@id': SITE_URL + '/#business' },
        },
      },
    ],
  },
  hasMap: 'https://www.google.com/maps/search/?api=1&query=609+Columbia+St%2C+Utica%2C+NY+13502&query_place_id=ChIJI3j3PF9H2YkR-daRS-NvUQU',
};

/* Keep the questions and answers identical to the visible Services FAQ. */
const SERVICES_FAQ_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What should I bring to my tune appointment?',
      acceptedAnswer: { '@type': 'Answer', text: 'Bring the bike in mechanical good health, at least half a tank of fresh premium fuel, and a list of current mods (exhaust, intake, cams, displacement).' },
    },
    {
      '@type': 'Question',
      name: 'How long does a full dyno tune usually take?',
      acceptedAnswer: { '@type': 'Answer', text: 'Most sessions are 2–3 hours with DynoAI, depending on setup complexity and baseline condition. You leave with before/after dyno sheets.' },
    },
    {
      '@type': 'Question',
      name: 'What changes the final price?',
      acceptedAnswer: { '@type': 'Answer', text: 'Complex hardware combinations, troubleshooting time, and custom build requirements can shift pricing. We confirm scope before the session starts.' },
    },
    {
      '@type': 'Question',
      name: 'Do you handle group or event tuning?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. Group/event service is available across Central New York for 5+ bikes. Submit a request and we will coordinate logistics and schedule.' },
    },
  ],
};

/* ── DOM helpers ────────────────────────────────────────────── */
function setMeta(selector, attr, value) {
  var el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    var m = selector.match(/\[([^\]="]+)="([^"]+)"\]/);
    if (m) el.setAttribute(m[1], m[2]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function setLink(rel, href) {
  var el = document.querySelector('link[rel="' + rel + '"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function injectLD(id, data) {
  var el = document.getElementById(id);
  if (!el) {
    el = document.createElement('script');
    el.id = id;
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

function removeLD(id) {
  var el = document.getElementById(id);
  if (el) el.remove();
}

/* ── Hooks ──────────────────────────────────────────────────── */
function useSEOMeta(route) {
  React.useEffect(function() {
    var m   = PAGE_META[route] || PAGE_META.home;
    var url = SITE_URL + m.path;

    document.title = m.title;

    // Standard
    setMeta('meta[name="description"]', 'content', m.description);
    setMeta('meta[name="robots"]',      'content', m.robots || 'index, follow');
    setLink('canonical', url);

    // Open Graph
    setMeta('meta[property="og:type"]',         'content', 'website');
    setMeta('meta[property="og:site_name"]',    'content', 'Thunderhorse Tuning');
    setMeta('meta[property="og:locale"]',       'content', 'en_US');
    setMeta('meta[property="og:title"]',        'content', m.title);
    setMeta('meta[property="og:description"]',  'content', m.description);
    setMeta('meta[property="og:url"]',          'content', url);
    setMeta('meta[property="og:image"]',        'content', OG_IMAGE);
    setMeta('meta[property="og:image:width"]',  'content', '1024');
    setMeta('meta[property="og:image:height"]', 'content', '537');
    setMeta('meta[property="og:image:alt"]',    'content', 'Thunderhorse Tuning — Precision V-Twin Dyno Tuning, Utica NY');

    // Twitter Card
    setMeta('meta[name="twitter:card"]',        'content', 'summary_large_image');
    setMeta('meta[name="twitter:title"]',       'content', m.title);
    setMeta('meta[name="twitter:description"]', 'content', m.description);
    setMeta('meta[name="twitter:image"]',       'content', OG_IMAGE);
    setMeta('meta[name="twitter:image:alt"]',   'content', 'Thunderhorse Tuning — Precision V-Twin Dyno Tuning');

    // Route-specific LD
    removeLD('ld-faq');
    if (route === 'services') {
      injectLD('ld-services-faq', SERVICES_FAQ_LD);
    } else {
      removeLD('ld-services-faq');
    }
  }, [route]);
}

function useStructuredData() {
  React.useEffect(function() {
    injectLD('ld-local-business', LOCAL_BUSINESS_LD);
  }, []);
}

/* ── Component (renders nothing — head-only side-effects) ───── */
function SEOMeta(props) {
  useSEOMeta(props.route);
  useStructuredData();
  return null;
}

Object.assign(window, { SEOMeta, PAGE_META, LOCAL_BUSINESS_LD, SERVICES_FAQ_LD });
