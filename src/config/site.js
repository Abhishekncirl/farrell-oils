/**
 * Single source of truth for Farrell Oils business details.
 *
 * Every component, page, the index.html metadata, JSON-LD, robots.txt and
 * sitemap.xml read from this file. Update a value here once and it flows
 * everywhere (run `npm run build` to regenerate robots.txt / sitemap.xml).
 *
 * Anything still unknown is marked with todo('...') so it is easy to find:
 * search the project for "[TODO" to list every gap.
 */

export const todo = (what) => `[TODO: ${what}]`;
export const isTodo = (value) => typeof value === 'string' && value.startsWith('[TODO');

// Phone number shown on the site, in international format. Change it here only.
const PHONE = '+353 87 917 6881';

export const site = {
  name: 'Farrell Oils',
  tagline: 'Fueling, Powering, Delivering',

  // Live URL, no trailing slash. Currently the GitHub Pages address.
  // [TODO: confirm domain name] Replace with the real domain once bought,
  // e.g. 'https://www.example.ie'. The build's base path is derived from this.
  url: 'https://abhishekncirl.github.io/farrell-oils',

  locale: 'en_IE',
  lang: 'en-IE',

  contact: {
    person: 'Sean Farrell',
    role: 'Sales Representative',
    phoneDisplay: PHONE,
    phoneIntl: PHONE,
    phoneHref: `tel:${PHONE.replace(/\s/g, '')}`,
    email: 'farrelloils@gmail.com',
  },

  // First names of the sales reps with a call button at the top of the home page.
  // Their numbers come from Admin > Settings (sales representatives).
  homeCallReps: ['Sean', 'Micheal'],

  // "Our trusted partners" strip at the bottom of the home page. Partners with a
  // logo (a file in public/) show it; the others show their name.
  partners: [
    { name: 'Airport Energy', logo: { file: 'partner-airport-energy.jpg', width: 480, height: 318 } },
    { name: 'Top Oil Rush' },
    { name: "Top Oil Blake's Cross" },
    { name: 'Top Oil Kilbarrack' },
  ],

  address: {
    building: 'The Cross',
    street: 'Main Street',
    locality: 'Rush',
    region: 'Co. Dublin',
    postalCode: 'K56 AW99',
    country: 'Ireland',
    countryCode: 'IE',
    // Map pin for the Contact page (OpenStreetMap: The Cross, Upper Main Street, Rush).
    geo: { lat: 53.52323, lon: -6.0977 },
  },

  // Default opening hours (24h "HH:MM"). Staff can change the live hours in
  // Admin > Settings; these are the fallback and what search engines see at build.
  openingHours: {
    mon: { closed: false, opens: '10:00', closes: '17:00' },
    tue: { closed: false, opens: '10:00', closes: '17:00' },
    wed: { closed: false, opens: '10:00', closes: '17:00' },
    thu: { closed: false, opens: '10:00', closes: '17:00' },
    fri: { closed: false, opens: '10:00', closes: '17:00' },
    sat: { closed: false, opens: '10:00', closes: '17:00' },
    sun: { closed: false, opens: '11:00', closes: '17:00' },
  },

  // Confirmed by the client: delivery anywhere in the Republic of Ireland (not Northern Ireland).
  areaServed: ['Republic of Ireland'],
  areaServedText: 'We deliver all across the Republic of Ireland.',

  // [TODO: confirm social media links] Add full URLs, leave empty to hide.
  social: {
    facebook: '',
    instagram: '',
    x: '',
    linkedin: '',
  },

  // Shown as "Last updated" on the Terms and Privacy pages.
  legalUpdated: '12 October 2026',

  images: {
    logo: '/logo.png',
    // 1200x630, generated from the logo. Social sites do not accept SVG.
    ogImage: '/og-image.png',
    ogImageAlt: 'Farrell Oils, fuel supplier in Rush, Co. Dublin',
  },

  // Order here is the order on the site. `points` show as bullets on /products.
  products: [
    {
      slug: 'derv',
      metaDescription: 'Derv (road diesel) delivered by Farrell Oils of Rush, Co. Dublin to fleets, hauliers, farms and businesses across the Republic of Ireland.',
      name: 'Derv',
      accent: 'blue',
      short: 'Clean, reliable road diesel for cars, vans, trucks and fleets. Keep your business on the road.',
    },
    {
      slug: 'petrol',
      metaDescription: 'Unleaded petrol from Farrell Oils, Rush, Co. Dublin. Ask us about delivery across the Republic of Ireland.',
      name: 'Petrol',
      accent: 'blue',
      short: 'Quality unleaded petrol for everyday driving vehicles.',
    },
    {
      slug: 'gas-oil',
      metaDescription: 'Marked gas oil (green diesel) for farms, plant and off-road machinery, delivered across the Republic of Ireland by Farrell Oils.',
      name: 'Gas Oil',
      accent: 'green',
      short: 'Marked gas oil (green diesel) for tractors, plant and off-road machinery.',
    },
    {
      slug: 'hvo',
      metaDescription: 'HVO Green and HVO White, a renewable alternative to diesel, delivered across the Republic of Ireland by Farrell Oils.',
      name: 'HVO',
      accent: 'green',
      short: 'HVO (Hydrotreated Vegetable Oil), a renewable alternative to diesel. Available in green and white.',
      points: ['HVO Green: marked, for agricultural and off-road use', 'HVO White: for road vehicles'],
    },
    {
      slug: 'adblue',
      metaDescription: 'BluePlus AdBlue in 5L, 10L and 18L containers, 1,000L IBCs or bulk by tanker, from Farrell Oils of Rush, Co. Dublin. Nationwide delivery.',
      name: 'AdBlue',
      brand: 'BluePlus AdBlue',
      accent: 'blue',
      short: 'BluePlus AdBlue for modern diesel engines with SCR, keeping you compliant and running clean.',
      points: ['5L, 10L and 18L containers', '1,000 litre IBCs', 'Bulk delivery by tanker'],
    },
  ],

  // Marketing copy, approved by the client.
  copy: {
    heroHeading: 'Fuel you can count on, from people you know.',
    heroIntro:
      "Derv, petrol, gas oil, HVO and BluePlus AdBlue, delivered to farms and businesses across the Republic of Ireland. One call to Sean or Micheal and it's sorted.",
    productsIntro: 'Delivered all across the Republic of Ireland.',
    careersIntro: 'Join a local team keeping farms and fleets fuelled across the Republic of Ireland.',
    storyHeading: 'About Farrell Oils',
    story: [
      "Farrell Oils is a local fuel supplier based at The Cross on Main Street, Rush, Co. Dublin. From here we supply Derv, Petrol, Gas Oil, HVO and BluePlus AdBlue to farms, hauliers, contractors and businesses, and we deliver all across the Republic of Ireland.",
      "We keep things simple. When you call Farrell Oils you talk to Sean or Micheal, not a switchboard, and you get a clear, honest price. Whether it's a top-up for the tractor, a full load of diesel for your trucks, HVO for a business moving to a lower-carbon fuel, or bulk AdBlue by tanker or in 1,000 litre IBCs, we listen to what you need and get it to you.",
      "Our customers trust us to keep their farms, fleets and machinery running, and we take that seriously. Fueling, powering, delivering: that's what we do, and we'd be glad to do it for you.",
    ],
    whyChooseUs: [
      { title: 'Local', text: 'Based at The Cross, Main Street, Rush, Co. Dublin.' },
      { title: 'A direct line', text: 'You deal with Sean or Micheal, not a switchboard.' },
      { title: 'Straight pricing', text: 'Clear quotes with no surprises.' },
      { title: 'Farm to fleet', text: 'From a top-up for the tractor to bulk diesel for your trucks.' },
      { title: 'Nationwide delivery', text: 'We deliver all across the Republic of Ireland.' },
    ],
    ctaHeading: 'Running low?',
    // {phone} is replaced with the live number from Admin > Settings.
    ctaText: "Ring {phone} and we'll get you sorted.",
    urgentHeading: 'Need fuel fast?',
    urgentText: "Call {phone}. We'll do our best to get to you quickly.",
    quoteIntro:
      "Tell us the product, the quantity and where it's going, and we'll come back to you with a price. Prefer to talk? Call {phone}.",
  },

  // Mirrors the tokens in src/index.css (@theme). Used for meta theme-color,
  // the web manifest and anywhere JS needs a colour.
  colors: {
    brandBlue: '#2F55A4',
    brandBlueLight: '#4A78C2',
    brandBlueDark: '#1F3B75',
    brandGreen: '#3FA535',
    brandGreenDark: '#2B7A2B',
    brandGreenDeep: '#1F5E1F',
    brandGreenLight: '#A8D88A',
    brandTextGreen: '#4CA64C',
    white: '#FFFFFF',
    ink: '#1F2937',
  },

  keywords: [
    'Farrell Oils',
    'Rush',
    'Co. Dublin',
    'fuel delivery Dublin',
    'derv',
    'diesel',
    'petrol',
    'gas oil',
    'green diesel',
    'AdBlue',
    'HVO',
    'HVO fuel Republic of Ireland',
    'bulk AdBlue',
    'AdBlue IBC',
    'fuel delivery Republic of Ireland',
    'BluePlus AdBlue',
    'agricultural fuel',
    'commercial fuel',
  ],
};

/** Path the site is served under, e.g. '/farrell-oils/' on GitHub Pages or '/' on a domain. */
export const basePath = `${new URL(site.url).pathname.replace(/\/$/, '')}/`;

export const fullAddress = [
  site.address.building,
  site.address.street,
  site.address.locality,
  site.address.region,
  site.address.country,
].join(', ');

/** Per-route metadata. Title pattern: "Page Name | Farrell Oils | Rush, Co. Dublin". */
export const titleSuffix = `${site.name} | ${site.address.locality}, ${site.address.region}`;
export const pageTitle = (pageName) => `${pageName} | ${titleSuffix}`;

export const routes = [
  {
    path: '/',
    name: 'Home',
    nav: 'Home',
    description:
      `Farrell Oils, Rush, Co. Dublin. Derv, petrol, gas oil, HVO and BluePlus AdBlue delivered across the Republic of Ireland. Call ${PHONE}.`,
    changefreq: 'weekly',
    priority: '1.0',
  },
  {
    path: '/get-a-quote',
    name: 'Get a Quote',
    nav: 'Get a Quote',
    description:
      `Request a fuel quote from Farrell Oils for derv, petrol, gas oil, HVO or AdBlue. Delivery across the Republic of Ireland. Call ${PHONE}.`,
    changefreq: 'monthly',
    priority: '0.9',
  },
  {
    path: '/careers',
    name: 'Careers',
    nav: 'Careers',
    description: 'Careers at Farrell Oils, Rush, Co. Dublin. See our current job vacancies and how to apply.',
    changefreq: 'weekly',
    priority: '0.6',
  },
  {
    path: '/contact',
    name: 'Contact',
    nav: 'Contact',
    description:
      `Contact Farrell Oils, The Cross, Main Street, Rush, Co. Dublin, K56 AW99. Call Sean Farrell on ${PHONE}.`,
    changefreq: 'yearly',
    priority: '0.7',
  },
  {
    path: '/terms',
    name: 'Terms and Conditions',
    nav: null,
    description: 'Terms and conditions for the Farrell Oils website, enquiries, quotes and fuel deliveries.',
    changefreq: 'yearly',
    priority: '0.3',
  },
  {
    path: '/privacy',
    name: 'Privacy Policy',
    nav: null,
    description:
      'How Farrell Oils uses the details you send us: for contact and business purposes only. Your GDPR rights and how to contact us.',
    changefreq: 'yearly',
    priority: '0.3',
  },
];

// One page per product: /products/<slug>
routes.push(
  ...site.products.map((p) => ({
    path: `/products/${p.slug}`,
    name: p.brand ?? p.name,
    nav: null,
    description: p.metaDescription,
    changefreq: 'monthly',
    priority: '0.8',
  })),
);

export const routeMeta = (path) => routes.find((r) => r.path === path);

/** The Products menu item goes to the products section on the home page. */
export const PRODUCTS_SECTION = '/#products';
