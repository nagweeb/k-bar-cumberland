/**
 * K Bar: everything about the restaurant lives here.
 * Edit this file (not the components) to change contact details, links, ratings or copy.
 */

export const restaurant = {
  name: 'K Bar',
  legalName: 'K Bar',
  tagline: 'Family-owned American diner in Cumberland, MD',
  type: 'Family-owned American diner and neighborhood bar and grill',
  phoneDisplay: '(301) 777-9748',
  phoneHref: 'tel:+13017779748',
  phoneE164: '+13017779748',
  address: {
    street: '1118 Virginia Avenue',
    streetShort: '1118 Virginia Ave',
    city: 'Cumberland',
    state: 'Maryland',
    stateCode: 'MD',
    zip: '21502',
    country: 'US',
  },
  /** Approximate coordinates of 1118 Virginia Ave (used for structured data only). */
  geo: { lat: 39.6281657, lng: -78.767511 },
  googlePlaceId: 'ChIJuwFeAD2PyokRJqp7lj4ZOkU',
  timeZone: 'America/New_York',
  servesCuisine: ['American', 'Breakfast', 'Burgers', 'Sandwiches', 'Seafood', 'Diner'],
};

/** Every external link the site uses. Change once, updates everywhere. */
export const links = {
  doordash: 'https://www.doordash.com/en/store/k-bar-33196973/',
  directions:
    'https://www.google.com/maps/search/?api=1&query=K+Bar+1118+Virginia+Ave+Cumberland+MD&query_place_id=ChIJuwFeAD2PyokRJqp7lj4ZOkU',
  googleReviews: 'https://www.google.com/maps/search/?api=1&query=K+Bar+1118+Virginia+Ave+Cumberland+MD&query_place_id=ChIJuwFeAD2PyokRJqp7lj4ZOkU',
  mapEmbed: 'https://www.google.com/maps?q=K+Bar,+1118+Virginia+Ave,+Cumberland,+MD+21502&z=16&output=embed',
};

/**
 * Social profiles. Left empty on purpose: no official accounts were verified.
 * Add entries like { label: 'Facebook', url: 'https://facebook.com/...' } once the owner confirms them.
 */
export const social: { label: string; url: string }[] = [];

/** Public ratings, each attributed to its platform. Update the numbers when they change. */
export const ratings = [
  {
    platform: 'Google',
    score: 4.6,
    countLabel: '180+ reviews',
    count: 189,
    url: links.googleReviews,
    cta: 'Read reviews on Google',
  },
  {
    platform: 'DoorDash',
    score: 4.7,
    countLabel: '200+ ratings',
    count: 200,
    url: links.doordash,
    cta: 'See K Bar on DoorDash',
  },
];

/** Recurring themes in public customer feedback. Summaries only, no invented quotes. */
export const reviewThemes = [
  { title: 'Fresh-cut fries', body: 'The fries come up again and again, cut in house and served hot.' },
  { title: 'Friendly service', body: 'Guests mention a warm welcome and quick, easygoing service.' },
  { title: 'Home-style cooking', body: 'Traditional American comfort food, made the way it always has been.' },
  { title: 'Generous portions', body: 'Plates are filling and prices are kind to the wallet.' },
  { title: 'Breakfast favorites', body: 'Eggs, home fries, gravy and pancakes for the early crowd.' },
  { title: 'Neighborhood feel', body: 'An old-school, come-as-you-are spot where regulars feel at home.' },
];

/** SEO and launch settings. */
export const seo = {
  title: 'K Bar | Family-Owned American Diner in Cumberland, MD',
  description:
    'Discover classic American breakfast, burgers, homemade favorites and fresh-cut fries at K Bar, a family-owned restaurant on Virginia Avenue in Cumberland, Maryland.',
  locale: 'en_US',
  /**
   * Keep false until the owner approves an official launch.
   * The deploy workflow can override with the INDEXABLE=true environment variable.
   */
  indexing: process.env.INDEXABLE === 'true',
};

/** Demonstration / agency settings. */
export const project = {
  /** Shows the "unofficial design concept" notice in the footer. Set false after the owner signs off. */
  isConcept: true,
  conceptNotice:
    'Unofficial design concept by OneMalachite Studios, prepared for K Bar’s review. Not yet affiliated with or approved by the restaurant. Photography is representative stock imagery.',
  /** Footer credit. Set `show: false` if the owner would rather not display it. */
  credit: {
    show: true,
    label: 'Website by OneMalachite Studios',
    url: 'https://nagweeb.github.io/onemalachite-studios/',
  },
};

export const nav = [
  { label: 'Home', href: '' },
  { label: 'Menu', href: 'menu/' },
  { label: 'Our Story', href: 'our-story/' },
  { label: 'Gallery', href: 'gallery/' },
  { label: 'Visit Us', href: 'visit/' },
];

export const faqs = [
  { q: 'Where is K Bar located?', a: '1118 Virginia Avenue in Cumberland, Maryland.' },
  { q: 'Can I order online?', a: 'Yes. Online ordering is available through DoorDash, subject to current availability.' },
  { q: 'Do you serve breakfast?', a: 'Yes. K Bar offers classic American breakfast dishes. Call for current breakfast availability.' },
  { q: 'Is there a children’s menu?', a: 'Yes, a children’s menu is listed.' },
  { q: 'Are you open on Sundays?', a: 'K Bar is normally closed on Sundays.' },
  { q: 'Can I place an order by phone?', a: 'Call (301) 777-9748 to ask about current ordering options.' },
  { q: 'How can I check today’s specials?', a: 'Call the restaurant directly for current specials and availability.' },
  { q: 'Do you accommodate food allergies?', a: 'Please speak directly with restaurant staff before ordering to discuss ingredients and preparation.' },
];

export const tickerItems = [
  'Family owned',
  'Fresh-cut fries',
  'Homemade favorites',
  'Cumberland, Maryland',
  'Three generations',
];
