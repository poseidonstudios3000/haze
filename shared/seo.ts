export type EventLayout = "wedding" | "pr_show" | "private_event" | "corporate_event";

export type SeoPage = {
  path: string;
  title: string;
  description: string;
  eventLayout?: EventLayout;
  noindex?: boolean;
  priority?: string;
  changefreq?: string;
  serviceName?: string;
  city?: string;
  state?: string;
  /** Short link text for nav and footer lists, when the title's first segment is too long. */
  label?: string;
  /**
   * Footer column for pages that are neither a city hub nor a DJ service page:
   * "locations" joins the city hubs, "services" joins the DJ services, and
   * "resources" forms the Event Resources column.
   */
  linkGroup?: "locations" | "services" | "resources";
  /**
   * Built and prerendered like any public page, but left out of the generated
   * sitemap.xml. Used for pages that are not launched yet; remove it at go-live.
   */
  excludeFromSitemap?: boolean;
  /** Breadcrumb trail (Home first, this page last). Emitted as BreadcrumbList JSON-LD. */
  breadcrumbs?: { name: string; path: string }[];
  /** Chicago-suburb page: has a city, but is not one of the three market hubs. */
  suburb?: boolean;
  /** Blog post metadata. Emitted as BlogPosting JSON-LD + og:type=article. */
  article?: { datePublished: string; category: string };
  /** FAQ content visible on the page. Emitted as FAQPage JSON-LD. */
  faqs?: { question: string; answer: string }[];
  /** Sitemap lastmod (YYYY-MM-DD). Defaults to article date, then build date. */
  lastmod?: string;
};

export const SITE_URL = "https://www.djmisshaze.com";
export const SITE_NAME = "DJ Miss Haze";
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

// One booking inbox for every market, so it lives here rather than on each
// BUSINESS_LOCATIONS record — the same address under all three cities would
// just be the same line three times.
export const BUSINESS_EMAIL = "info@djmisshaze.com";
export const BUSINESS_EMAIL_HREF = `mailto:${BUSINESS_EMAIL}`;

export const SEO_PAGES: SeoPage[] = [
  {
    path: "/",
    title: "DJ Miss Haze | Event DJ & MC in Chicago, Dallas and Denver",
    description:
      "Event DJ and MC for weddings, corporate events and private parties in Chicago, Dallas and Denver. 1,000+ events played. Read my 5-star reviews.",
    priority: "1.0",
    changefreq: "weekly",
  },
  {
    path: "/wedding-dj",
    title: "Wedding DJ & MC | DJ Miss Haze | Chicago, Dallas, Denver",
    description:
      "Your wedding DJ and MC in Chicago, Dallas and Denver. One person on the decks and the mic, around 500 weddings played. Read my 5-star reviews.",
    eventLayout: "wedding",
    serviceName: "Wedding DJ & MC",
    priority: "0.9",
    changefreq: "weekly",
  },
  {
    path: "/corporate-event-dj",
    title: "Corporate Event DJ & MC | DJ Miss Haze | Chicago, Dallas, Denver",
    description:
      "Corporate event DJ and MC for Chicago, Dallas and Denver. 200+ company events, fully insured, gear kept in all three cities. Get a quick quote.",
    eventLayout: "corporate_event",
    serviceName: "Corporate Event DJ & MC",
    priority: "0.9",
    changefreq: "weekly",
  },
  {
    path: "/private-event-dj",
    title: "Private Event DJ & MC | DJ Miss Haze | Chicago, Dallas, Denver",
    description:
      "Birthdays, anniversaries and holiday parties in Chicago, Dallas and Denver. I DJ and MC, with sound, mic and lighting included. Get a quick quote.",
    eventLayout: "private_event",
    serviceName: "Private Event DJ & MC",
    priority: "0.8",
    changefreq: "weekly",
  },
  {
    path: "/event-dj",
    title: "Brand Activation DJ & Event MC | DJ Miss Haze",
    description:
      "Brand activation DJ and MC for launches, PR and influencer events in Chicago, Dallas and Denver. I've played for Converse. Get a quick quote.",
    eventLayout: "pr_show",
    serviceName: "Brand Activation DJ & MC",
    priority: "0.8",
    changefreq: "weekly",
  },
  {
    path: "/chicago-dj",
    title: "Chicago DJ & MC | Weddings, Corporate Events, Private Parties",
    description:
      "Chicago DJ and MC for weddings, company events and private parties. One person on the decks and the mic. Read my 5-star reviews and get a quick quote.",
    city: "Chicago",
    state: "IL",
    priority: "0.8",
    changefreq: "weekly",
  },
  {
    path: "/dallas-dj",
    title: "Dallas DJ & MC | Weddings, Corporate Events, Private Parties",
    description:
      "DJ and MC for Dallas-Fort Worth weddings, galas and birthdays. No travel fee within 100 miles. Send me your date and I'll come back with a quote.",
    city: "Dallas",
    state: "TX",
    priority: "0.8",
    changefreq: "weekly",
  },
  {
    path: "/denver-dj",
    title: "Denver DJ & MC | Weddings, Corporate Events, Private Parties",
    description:
      "Denver DJ and MC for weddings, work events and parties, in the city or up in the mountains. Book a 30-minute call and tell me what you're planning.",
    city: "Denver",
    state: "CO",
    priority: "0.8",
    changefreq: "weekly",
  },
  {
    path: "/chicago-wedding-dj",
    title: "Chicago Wedding DJ & MC | DJ Miss Haze",
    description:
      "Getting married in Chicago? I DJ and MC your wedding from ceremony to last dance. You book me, you get me. Read reviews from Chicago couples.",
    eventLayout: "wedding",
    serviceName: "Wedding DJ & MC",
    city: "Chicago",
    state: "IL",
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/dallas-wedding-dj",
    title: "Dallas Wedding DJ & MC | DJ Miss Haze",
    description:
      "Dallas wedding DJ and MC for ballrooms, barns and ranches across DFW. I bring sound, mic and lighting. Book a 30-minute call to plan your music.",
    eventLayout: "wedding",
    serviceName: "Wedding DJ & MC",
    city: "Dallas",
    state: "TX",
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/denver-wedding-dj",
    title: "Denver Wedding DJ & MC | DJ Miss Haze",
    description:
      "From downtown Denver to Vail and Estes Park, I DJ and MC your wedding. I keep a full set of gear in Colorado. Read my reviews and check your date.",
    eventLayout: "wedding",
    serviceName: "Wedding DJ & MC",
    city: "Denver",
    state: "CO",
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/chicago-corporate-event-dj",
    title: "Chicago Corporate Event DJ & MC | DJ Miss Haze",
    description:
      "Planning a gala, conference or holiday party in Chicago? I DJ and MC corporate events. Trusted by Converse and the University of Chicago. Get a quote.",
    eventLayout: "corporate_event",
    serviceName: "Corporate Event DJ & MC",
    city: "Chicago",
    state: "IL",
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/dallas-corporate-event-dj",
    title: "Dallas Corporate Event DJ & MC | DJ Miss Haze",
    description:
      "Awards night or company party in Dallas, Plano or Frisco? I'm your corporate event DJ and MC in one, fully insured. Ask for a quick quote.",
    eventLayout: "corporate_event",
    serviceName: "Corporate Event DJ & MC",
    city: "Dallas",
    state: "TX",
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/denver-corporate-event-dj",
    title: "Denver Corporate Event DJ & MC | DJ Miss Haze",
    description:
      "My Denver corporate events include a gala at the Denver Art Museum. I DJ and MC, fully insured. Read my reviews or book a 30-minute call.",
    eventLayout: "corporate_event",
    serviceName: "Corporate Event DJ & MC",
    city: "Denver",
    state: "CO",
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/destination-dj",
    title: "Destination Wedding & Event DJ | DJ Miss Haze",
    description:
      "Destination DJ and MC for weddings and events across the U.S. and abroad. I travel from Chicago, Dallas and Denver. Send your date for a quick quote.",
    linkGroup: "locations",
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/event-rentals",
    title: "Add-ons and Rentals: Photo Booths, Sound & More | DJ Miss Haze",
    description:
      "Rent a photo booth, sound system, audio guestbook or CO2 cannons in Chicago, Dallas-Fort Worth and Denver. Book me as your DJ too and get a discount.",
    label: "Add-ons and Rentals",
    linkGroup: "services",
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/event-resources",
    title: "Event Resources: Chicago, Dallas & Denver | DJ Miss Haze",
    description:
      "Need a venue, planner or photographer? These are the event vendors I work with in Chicago, Dallas-Fort Worth and Denver. Browse the list by city.",
    label: "Event Resources",
    linkGroup: "resources",
    priority: "0.6",
    changefreq: "monthly",
  },
  {
    path: "/event-resources/chicago",
    title: "Chicago Event Venues & Vendors | DJ Miss Haze",
    description:
      "Venues, planners, photographers and videographers I work with for events in Chicago, the suburbs and across Illinois. Plus my local tips.",
    linkGroup: "resources",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Event Resources", path: "/event-resources" },
      { name: "Chicago", path: "/event-resources/chicago" },
    ],
    priority: "0.5",
    changefreq: "monthly",
  },
  {
    path: "/event-resources/dallas-fort-worth",
    title: "Dallas-Fort Worth Event Venues & Vendors | DJ Miss Haze",
    description:
      "Looking for an event venue in Dallas or Fort Worth? See the venues, photographers and vendors I work with across North Texas, all on one page.",
    linkGroup: "resources",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Event Resources", path: "/event-resources" },
      { name: "Dallas-Fort Worth", path: "/event-resources/dallas-fort-worth" },
    ],
    priority: "0.5",
    changefreq: "monthly",
  },
  {
    path: "/event-resources/denver",
    title: "Denver Event Venues & Vendors | DJ Miss Haze",
    description:
      "Mountain or city wedding? See the venues, planners and photographers I work with in Denver, Estes Park, Northern Colorado and the foothills.",
    linkGroup: "resources",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Event Resources", path: "/event-resources" },
      { name: "Denver", path: "/event-resources/denver" },
    ],
    priority: "0.5",
    changefreq: "monthly",
  },
  {
    path: "/elmhurst-dj",
    lastmod: "2026-12-25",
    title: "Elmhurst DJ | Wedding & Corporate DJ MC | DJ Miss Haze",
    description:
      "Elmhurst wedding DJ and corporate event DJ MC with 16 years experience. Most clients invest $3,500 to $5,500. No travel fee. Check your date.",
    city: "Elmhurst",
    state: "IL",
    suburb: true,
    serviceName: "Elmhurst DJ & MC",
    label: "Elmhurst DJ",
    faqs: [
      { question: "Is there a travel fee for Elmhurst events?", answer: "No. Elmhurst is home base and well within 100 miles of Chicago, so there is never a travel fee here." },
      { question: "How much does an Elmhurst DJ cost?", answer: "Most clients invest $3,500 to $5,500 depending on date, hours and production. Pricing is firm and transparent, quoted at first contact with no hidden fees." },
      { question: "How far ahead should we book?", answer: "Booking is open for 2027 to 2029 and prime Saturdays go first. Check your date as soon as you have it; a retainer split into equal monthly payments secures it." },
    ],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Chicago", path: "/chicago-dj" },
      { name: "Elmhurst DJ", path: "/elmhurst-dj" },
    ],
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/oak-brook-dj",
    lastmod: "2026-12-25",
    title: "Oak Brook DJ | Wedding & Corporate DJ MC | DJ Miss Haze",
    description:
      "Oak Brook wedding DJ and corporate event DJ MC for ballrooms and headquarters. 16 years, insured, no travel fee. Booking 2027 to 2029. Check your date.",
    city: "Oak Brook",
    state: "IL",
    suburb: true,
    serviceName: "Oak Brook DJ & MC",
    label: "Oak Brook DJ",
    faqs: [
      { question: "Do you play Oak Brook hotel and country club weddings?", answer: "Yes, ballroom and club weddings across Oak Brook are core territory, with setup coordinated directly with your venue and planner." },
      { question: "What does an Oak Brook event cost?", answer: "Most clients invest $3,500 to $5,500. You get a firm quote at first contact, no hidden fees, and a retainer you can split into equal monthly payments." },
      { question: "Is there a travel fee to Oak Brook?", answer: "No travel fee within 100 miles of Chicago, which covers all of Oak Brook." },
    ],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Chicago", path: "/chicago-dj" },
      { name: "Oak Brook DJ", path: "/oak-brook-dj" },
    ],
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/oakbrook-terrace-dj",
    lastmod: "2026-12-25",
    title: "Oakbrook Terrace DJ | Weddings & Corporate Events",
    description:
      "Oakbrook Terrace wedding DJ and corporate event DJ MC. 16 years behind the decks, backup gear, no travel fee. Most clients invest $3,500 to $5,500.",
    city: "Oakbrook Terrace",
    state: "IL",
    suburb: true,
    serviceName: "Oakbrook Terrace DJ & MC",
    label: "Oakbrook Terrace DJ",
    faqs: [
      { question: "How close are you to Oakbrook Terrace?", answer: "Based in the western suburbs minutes away, and there is no travel fee within 100 miles of Chicago." },
      { question: "Can you MC our company holiday party?", answer: "Yes. DJ and MC are one service: welcomes, awards, raffles and closing remarks, then straight into open dancing." },
      { question: "What is the investment?", answer: "Most clients invest $3,500 to $5,500, quoted firm and transparent at first contact. Booking 2027 to 2029." },
    ],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Chicago", path: "/chicago-dj" },
      { name: "Oakbrook Terrace DJ", path: "/oakbrook-terrace-dj" },
    ],
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/lombard-dj",
    lastmod: "2026-12-25",
    title: "Lombard DJ | Wedding & Corporate DJ MC | DJ Miss Haze",
    description:
      "Lombard wedding DJ and corporate event DJ MC with dynamic mixing and polished hosting. 16 years, no travel fee. Booking 2027 to 2029. Check your date.",
    city: "Lombard",
    state: "IL",
    suburb: true,
    serviceName: "Lombard DJ & MC",
    label: "Lombard DJ",
    faqs: [
      { question: "Do you travel to Lombard without a fee?", answer: "Yes, no travel fee within 100 miles of Chicago, and Lombard is in the heart of the western suburbs." },
      { question: "Can you cover ceremony and reception in different spaces?", answer: "Yes, up to three speaker setups are included, so ceremony, cocktail hour and reception each sound right." },
      { question: "How much should we budget?", answer: "Most clients invest $3,500 to $5,500. Firm, transparent pricing with a monthly split retainer option." },
    ],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Chicago", path: "/chicago-dj" },
      { name: "Lombard DJ", path: "/lombard-dj" },
    ],
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/rosemont-dj",
    lastmod: "2026-12-25",
    title: "Rosemont DJ | Corporate & Wedding DJ MC | DJ Miss Haze",
    description:
      "Rosemont corporate event DJ and wedding DJ MC near the convention center. Awards, galas and brand events. 16 years, insured. Check your date today.",
    city: "Rosemont",
    state: "IL",
    suburb: true,
    serviceName: "Rosemont DJ & MC",
    label: "Rosemont DJ",
    faqs: [
      { question: "Can you work with our AV and production team?", answer: "Yes, run of show and cue list in advance, clean audio handovers on site, and mic work that fits your program." },
      { question: "Are you insured for convention venues?", answer: "Yes, liability insurance with a Certificate of Insurance available on request, as Rosemont venues require." },
      { question: "What does a Rosemont corporate event cost?", answer: "Most clients invest $3,500 to $5,500 depending on hours and production, quoted firm at first contact. No travel fee in Rosemont." },
    ],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Chicago", path: "/chicago-dj" },
      { name: "Rosemont DJ", path: "/rosemont-dj" },
    ],
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/itasca-dj",
    lastmod: "2026-12-25",
    title: "Itasca DJ | Wedding & Corporate DJ MC | DJ Miss Haze",
    description:
      "Itasca wedding DJ and corporate event DJ MC for resort and country club events. Packed floors, polished hosting, no travel fee. Check your date.",
    city: "Itasca",
    state: "IL",
    suburb: true,
    serviceName: "Itasca DJ & MC",
    label: "Itasca DJ",
    faqs: [
      { question: "Do you play resort and country club weddings in Itasca?", answer: "Yes, and setup is coordinated with your venue in advance, including outdoor ceremony sound where needed." },
      { question: "Is there a travel fee?", answer: "No, Itasca is well within the 100 mile no travel fee radius around Chicago." },
      { question: "How far ahead do Itasca dates book?", answer: "Booking 2027 to 2029 now; prime Saturdays and December corporate dates go first. Check your date early." },
    ],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Chicago", path: "/chicago-dj" },
      { name: "Itasca DJ", path: "/itasca-dj" },
    ],
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/downers-grove-dj",
    lastmod: "2026-12-25",
    title: "Downers Grove DJ | Wedding & Corporate DJ | Miss Haze",
    description:
      "Downers Grove wedding DJ and corporate event DJ MC. 16 years, backup gear, no travel fee. Most clients invest $3,500 to $5,500. Check your date.",
    city: "Downers Grove",
    state: "IL",
    suburb: true,
    serviceName: "Downers Grove DJ & MC",
    label: "Downers Grove DJ",
    faqs: [
      { question: "What areas of Downers Grove do you cover?", answer: "All of it, downtown, the Esplanade corridor and residential celebrations, with no travel fee." },
      { question: "Can you MC as well as DJ?", answer: "Yes, it is one service: hosting, announcements and crowd engagement alongside the music." },
      { question: "What is the typical investment?", answer: "Most clients invest $3,500 to $5,500, firm and transparent, with a monthly split retainer available." },
    ],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Chicago", path: "/chicago-dj" },
      { name: "Downers Grove DJ", path: "/downers-grove-dj" },
    ],
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/bensenville-dj",
    lastmod: "2026-12-25",
    title: "Bensenville DJ | Wedding & Corporate DJ MC | DJ Miss Haze",
    description:
      "Bensenville wedding DJ and corporate event DJ MC near O'Hare. Multicultural rooms, dynamic mixing, no travel fee. Booking 2027 to 2029. Check your date.",
    city: "Bensenville",
    state: "IL",
    suburb: true,
    serviceName: "Bensenville DJ & MC",
    label: "Bensenville DJ",
    faqs: [
      { question: "Is Bensenville inside your no travel fee area?", answer: "Yes, no travel fee within 100 miles of Chicago covers all of Bensenville." },
      { question: "Can you handle a bilingual or multicultural reception?", answer: "Yes. Traditions, running order and name pronunciations are worked out in advance; bilingual MC support is available on request." },
      { question: "How much does it cost?", answer: "Most clients invest $3,500 to $5,500 with firm, transparent pricing and monthly split retainer options. Booking 2027 to 2029." },
    ],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Chicago", path: "/chicago-dj" },
      { name: "Bensenville DJ", path: "/bensenville-dj" },
    ],
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/schaumburg-dj",
    lastmod: "2026-12-25",
    title: "Schaumburg DJ | Corporate & Wedding DJ MC | DJ Miss Haze",
    description:
      "Schaumburg corporate event DJ and wedding DJ MC for conventions and headquarters. 16 years, insured, COI ready, big room energy. Check your date.",
    city: "Schaumburg",
    state: "IL",
    suburb: true,
    serviceName: "Schaumburg DJ & MC",
    label: "Schaumburg DJ",
    faqs: [
      { question: "Can you handle a 500 guest Schaumburg ballroom?", answer: "Yes, speaker placement and coverage are planned with your venue in advance for larger rooms." },
      { question: "Do you work with convention AV teams?", answer: "Yes, run of show and cues are confirmed ahead, with clean handovers on the day." },
      { question: "What is the investment?", answer: "Most clients invest $3,500 to $5,500, quoted firm at first contact. No travel fee in Schaumburg; booking 2027 to 2029." },
    ],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Chicago", path: "/chicago-dj" },
      { name: "Schaumburg DJ", path: "/schaumburg-dj" },
    ],
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/naperville-dj",
    lastmod: "2026-12-25",
    title: "Naperville DJ | Wedding & Corporate DJ MC | DJ Miss Haze",
    description:
      "Naperville wedding DJ and corporate event DJ MC, Riverwalk to Hotel Arista. 16 years, packed floors, no travel fee. Booking 2027 to 2029. Check your date.",
    city: "Naperville",
    state: "IL",
    suburb: true,
    serviceName: "Naperville DJ & MC",
    label: "Naperville DJ",
    faqs: [
      { question: "Is Naperville within your travel area?", answer: "Yes, no travel fee within 100 miles of Chicago, which covers all of Naperville." },
      { question: "How far ahead do Naperville wedding dates book?", answer: "Booking 2027 to 2029 now, and prime Saturdays go first. A monthly split retainer secures your date." },
      { question: "What do most clients invest?", answer: "$3,500 to $5,500 for most events, firm and transparent with no hidden fees." },
    ],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Chicago", path: "/chicago-dj" },
      { name: "Naperville DJ", path: "/naperville-dj" },
    ],
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/faq",
    title: "Wedding & Event DJ FAQ | DJ Miss Haze",
    description:
      "How much does a DJ cost, and when should you book? My answers on pricing, travel and gear for weddings and events in Chicago, Dallas and Denver.",
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/privacy",
    lastmod: "2026-12-24",
    title: "Privacy Policy | DJ Miss Haze",
    description:
      "How DJ Miss Haze collects, uses and protects your information when you inquire about weddings and corporate events. Contact info@djmisshaze.com.",
    priority: "0.3",
    changefreq: "yearly",
  },
  {
    path: "/blog",
    lastmod: "2026-12-25",
    title: "Wedding DJ Blog | Event Music Advice | DJ Miss Haze",
    description:
      "Wedding and event music advice from 16 years behind the decks. Booking questions, dance floor habits and planning tips. Read the latest posts.",
    label: "Blog",
    linkGroup: "resources",
    priority: "0.7",
    changefreq: "weekly",
  },
  {
    path: "/blog/engaged-this-christmas-wedding-music-decisions",
    title: "Did you Get Engaged This Christmas? Wedding Music Decisions",
    description:
      "Just got engaged over the holidays? A DJ with 16 years behind the decks on the music decisions to make first, from booking early to your do not play list.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: "Did you Get Engaged This Christmas?", path: "/blog/engaged-this-christmas-wedding-music-decisions" },
    ],
    article: { datePublished: "2026-12-26", category: "Wedding Planning" },
    priority: "0.6",
    changefreq: "monthly",
  },
  {
    path: "/blog/6-dj-habits-that-clear-a-dance-floor",
    title: "6 DJ Habits That Quietly Clear a Dance Floor | Miss Haze",
    description:
      "Six DJ habits that empty wedding and corporate dance floors, from playing every song in full to taking every request. Read before you book your DJ.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: "6 DJ Habits That Clear a Dance Floor", path: "/blog/6-dj-habits-that-clear-a-dance-floor" },
    ],
    article: { datePublished: "2026-12-24", category: "DJ Tips" },
    priority: "0.6",
    changefreq: "monthly",
  },
  {
    path: "/blog/wedding-dj-questions-to-ask-before-you-book",
    title: "Wedding DJ Questions to Ask Before You Book | Miss Haze",
    description:
      "The wedding DJ questions that matter, answered honestly. Booking timelines, requests, ceremony coverage, backup gear, travel and pricing explained.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: "Wedding DJ Questions to Ask", path: "/blog/wedding-dj-questions-to-ask-before-you-book" },
    ],
    article: { datePublished: "2026-12-24", category: "Wedding Planning" },
    priority: "0.6",
    changefreq: "monthly",
  },
  {
    path: "/blog/female-djs-in-chicago",
    title: "Female DJs in Chicago: 3 Women Who Stand Out in Chicago",
    description:
      "Chicago house music was built by women too. DJ Lady D, DJ Heather and DJ Miss Haze: the legends who paved the way, and how to book a female DJ in Chicago for your wedding or corporate event.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: "Female DJs in Chicago", path: "/blog/female-djs-in-chicago" },
    ],
    article: { datePublished: "2026-12-24", category: "Chicago" },
    priority: "0.6",
    changefreq: "monthly",
  },
  {
    path: "/admin",
    title: "Admin | DJ Miss Haze",
    description: "DJ Miss Haze admin area.",
    noindex: true,
  },
  {
    path: "/corporate-admin",
    title: "Admin | DJ Miss Haze",
    description: "DJ Miss Haze admin area.",
    noindex: true,
  },
];

export const PUBLIC_SEO_PAGES = SEO_PAGES.filter((page) => !page.noindex);

// Public pages that belong in sitemap.xml (not-yet-launched pages opt out).
export const SITEMAP_PAGES = PUBLIC_SEO_PAGES.filter((page) => !page.excludeFromSitemap);

// Standalone 404 page. Deliberately NOT part of SEO_PAGES, so it never enters the
// sitemap, the footer/internal-link lists, or the prerender loop. It is rendered
// to dist/public/404.html at build time; Vercel serves that file with a real 404
// status for any unmatched path (the catch-all rewrite to index.html was removed,
// which is what made every mistyped URL a soft-200 duplicate of the homepage). Its
// own noindex + title mean a 404 can never be read as the homepage.
export const NOT_FOUND_PAGE: SeoPage = {
  path: "/404",
  title: "Page Not Found (404) | DJ Miss Haze",
  description:
    "This page doesn't exist. Explore DJ Miss Haze's wedding, corporate and private event DJ and MC services across Chicago, Dallas–Fort Worth and Denver.",
  noindex: true,
};

// === BUSINESS LOCATIONS (NAP) ===
// One record per metro, keyed to the city slug used by the city pages. Feeds
// the footer (all three, visible + LocalBusiness schema) and the per-city NAP
// block. Phone numbers are exactly as the client provided them.
export interface BusinessLocation {
  slug: string;
  areaLabel: string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  phoneDisplay: string;
  phoneHref: string;
}

export const BUSINESS_LOCATIONS: BusinessLocation[] = [
  {
    slug: "chicago",
    areaLabel: "Chicago area",
    streetAddress: "627 N York St",
    addressLocality: "Elmhurst",
    addressRegion: "IL",
    postalCode: "60126",
    phoneDisplay: "(312) 270-1114",
    phoneHref: "tel:+13122701114",
  },
  {
    slug: "dallas",
    areaLabel: "Dallas area",
    streetAddress: "7777 Adelaide St",
    addressLocality: "Frisco",
    addressRegion: "TX",
    postalCode: "75034",
    phoneDisplay: "(708) 745-6708",
    phoneHref: "tel:+17087456708",
  },
  {
    slug: "denver",
    areaLabel: "Denver area",
    streetAddress: "2584 Meadows Blvd",
    addressLocality: "Castle Rock",
    addressRegion: "CO",
    postalCode: "80109",
    phoneDisplay: "(970) 316-2778",
    phoneHref: "tel:+19703162778",
  },
];

export function getLocationForCity(slug?: string): BusinessLocation | undefined {
  if (!slug) return undefined;
  return BUSINESS_LOCATIONS.find((loc) => loc.slug === slug);
}

// LocalBusiness structured data, rendered in-body by the footer so it prerenders
// onto every page. Pass a city slug on a city page to carry ONLY that location's
// node — a Chicago page shouldn't declare a Colorado and a Texas address, which
// is a mixed local-search signal. With no slug (homepage, generic service pages,
// /faq) all three are emitted, since those pages genuinely serve every market.
export function getLocalBusinessSchema(citySlug?: string) {
  const matched = citySlug
    ? BUSINESS_LOCATIONS.filter((loc) => loc.slug === citySlug)
    : [];
  const locations = matched.length > 0 ? matched : BUSINESS_LOCATIONS;
  return locations.map((loc) => ({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business-${loc.slug}`,
    name: "DJ Miss Haze",
    image: OG_IMAGE,
    url: SITE_URL,
    telephone: loc.phoneHref.replace(/^tel:/, ""),
    email: BUSINESS_EMAIL,
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: loc.streetAddress,
      addressLocality: loc.addressLocality,
      addressRegion: loc.addressRegion,
      postalCode: loc.postalCode,
      addressCountry: "US",
    },
  }));
}

// Owner-editable title/description overrides, stored in the database as
// site_content rows keyed "seo:<path>". Baked into pages at build time
// (and applied live in local dev) — see script/generate-seo-pages.ts.
export interface SeoOverride {
  title?: string;
  description?: string;
}

/** Overrides keyed by page path. */
export type SeoOverrideMap = Record<string, SeoOverride>;

/** Collects the "seo:<path>" rows out of the site_content table. */
export function getSeoOverrideMap(
  rows: { sectionKey: string; content: unknown }[],
): SeoOverrideMap {
  return Object.fromEntries(
    rows
      .filter((row) => row.sectionKey.startsWith("seo:"))
      .map((row) => [row.sectionKey.slice(4), row.content as SeoOverride]),
  );
}

export function applySeoOverride(page: SeoPage, override?: SeoOverride | null): SeoPage {
  if (!override) return page;
  const title = override.title?.trim();
  const description = override.description?.trim();
  return {
    ...page,
    title: title || page.title,
    description: description || page.description,
  };
}

// === INTERNAL LINKING ===
// Every internal nav list (footer, hero city badges, "also serving" blocks) is
// derived from SEO_PAGES so there is no fourth hand-maintained route list.

// City hub pages: /chicago-dj, /dallas-dj, /denver-dj — a city, no single service.
export const CITY_HUB_PAGES = PUBLIC_SEO_PAGES.filter(
  (page) => page.city && !page.eventLayout && !page.suburb,
);

// Service pages: /wedding-dj, /corporate-event-dj, … — a service, no single city.
export const SERVICE_PAGES = PUBLIC_SEO_PAGES.filter(
  (page) => page.eventLayout && !page.city,
);

// City+service pages for one service, e.g. all three wedding cities.
export function getCityPagesForLayout(layout: EventLayout): SeoPage[] {
  return PUBLIC_SEO_PAGES.filter((page) => page.eventLayout === layout && page.city);
}

// City+service pages for one city, e.g. Chicago's wedding and corporate pages.
export function getServicePagesForCity(city: string): SeoPage[] {
  const target = city.trim().toLowerCase();
  return PUBLIC_SEO_PAGES.filter(
    (page) => page.eventLayout && page.city?.toLowerCase() === target,
  );
}

// Footer columns: the city hubs and DJ service pages plus the extra pages that
// opt into each column via linkGroup (destination, rentals), and the Event
// Resources overview with its city pages.
const getLinkGroupPages = (group: SeoPage["linkGroup"]) =>
  PUBLIC_SEO_PAGES.filter((page) => page.linkGroup === group);
export const LOCATION_LINK_PAGES = [...CITY_HUB_PAGES, ...getLinkGroupPages("locations")];
export const SERVICE_LINK_PAGES = [...SERVICE_PAGES, ...getLinkGroupPages("services")];
export const RESOURCE_LINK_PAGES = getLinkGroupPages("resources");

// Hub path for a city name, or null when the name isn't one we have a page for.
// Hero city badges are admin-editable content, so unknown names must be tolerated.
export function getCityHubPath(city: string): string | null {
  const target = city.trim().toLowerCase();
  return (
    CITY_HUB_PAGES.find((page) => page.city?.toLowerCase() === target)?.path || null
  );
}

// Short anchor text from a page title: "Chicago DJ & MC | Weddings, …" -> "Chicago DJ & MC".
// Keeps link text keyword-rich without a parallel list of labels to maintain.
export function getSeoPageLabel(page: SeoPage): string {
  return page.label ?? page.title.split("|")[0].trim();
}

export function normalizePath(pathname: string) {
  const path = pathname.split("?")[0].replace(/\/+$/, "");
  return path || "/";
}

export function getSeoPage(pathname: string): SeoPage {
  const normalized = normalizePath(pathname);
  return SEO_PAGES.find((page) => page.path === normalized) || SEO_PAGES[0];
}

/**
 * Page record for the head of a given URL, with the owner's admin overrides
 * applied. Unlike getSeoPage, an unknown path resolves to the 404 page, so a
 * missing page never carries the homepage's metadata.
 */
export function getSeoMetaPage(pathname: string, overrides?: SeoOverrideMap): SeoPage {
  const path = normalizePath(pathname);
  const page = SEO_PAGES.find((entry) => entry.path === path);
  return page ? applySeoOverride(page, overrides?.[path]) : NOT_FOUND_PAGE;
}

export function getEventLayoutForPath(pathname: string): EventLayout | null {
  return getSeoPage(pathname).eventLayout || null;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function getAbsoluteUrl(path: string) {
  return `${SITE_URL}${path === "/" ? "/" : path}`;
}

export function getCanonicalUrl(page: SeoPage) {
  return getAbsoluteUrl(page.path);
}

export function getJsonLd(page: SeoPage) {
  const canonical = getCanonicalUrl(page);
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
    },
    {
      "@type": "EntertainmentBusiness",
      "@id": `${SITE_URL}/#business`,
      name: SITE_NAME,
      description:
        "Professional DJ and MC for weddings, corporate events, private parties, brand activations, and destination events across Chicago, Dallas-Fort Worth, Denver, and beyond.",
      url: SITE_URL,
      image: OG_IMAGE,
      priceRange: "$$$",
      sameAs: [
        "https://instagram.com/djmisshaze",
        "https://www.facebook.com/djmisshaze",
        "https://www.tiktok.com/@djmisshaze",
        "https://www.bbb.org/us/il/elmhurst/profile/djs/dj-miss-haze-0654-1000119151",
      ],
      areaServed: [
        { "@type": "City", name: "Chicago", containedInPlace: { "@type": "State", name: "Illinois" } },
        { "@type": "City", name: "Dallas", containedInPlace: { "@type": "State", name: "Texas" } },
        { "@type": "City", name: "Denver", containedInPlace: { "@type": "State", name: "Colorado" } },
      ],
      knowsAbout: [
        "Wedding DJ",
        "Corporate Event DJ",
        "Private Party DJ",
        "Brand Activation DJ",
        "Master of Ceremonies",
        "Live Mixing",
        "Open Format DJing",
        "Event Production",
      ],
    },
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: page.title,
      description: page.description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#business` },
      ...(page.breadcrumbs ? { breadcrumb: { "@id": `${canonical}#breadcrumb` } } : {}),
    },
  ];

  if (page.breadcrumbs) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      itemListElement: page.breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: getAbsoluteUrl(crumb.path),
      })),
    });
  }

  if (page.article) {
    graph.push({
      "@type": "BlogPosting",
      "@id": `${canonical}#article`,
      headline: page.title,
      description: page.description,
      datePublished: page.article.datePublished,
      dateModified: page.article.datePublished,
      articleSection: page.article.category,
      author: { "@type": "Person", name: SITE_NAME, url: SITE_URL },
      publisher: { "@id": `${SITE_URL}/#business` },
      image: OG_IMAGE,
      mainEntityOfPage: { "@id": `${canonical}#webpage` },
    });
  }

  if (page.faqs && page.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonical}#faq`,
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    });
  }

  if (page.serviceName) {
    graph.push({
      "@type": "Service",
      "@id": `${canonical}#service`,
      name: page.serviceName,
      description: page.description,
      provider: { "@id": `${SITE_URL}/#business` },
      areaServed: page.city
        ? { "@type": "City", name: page.city, containedInPlace: { "@type": "State", name: page.state } }
        : ["Chicago", "Dallas-Fort Worth", "Denver"],
      serviceType: page.serviceName,
      additionalProperty: [
        { "@type": "PropertyValue", name: "Professional BOSE sound system", value: "Included" },
        { "@type": "PropertyValue", name: "Shure wireless handheld microphone", value: "Included" },
        { "@type": "PropertyValue", name: "Microphone stand", value: "Included" },
        { "@type": "PropertyValue", name: "Dance floor lighting", value: "Included" },
        { "@type": "PropertyValue", name: "Liability insurance", value: "Certificate of Insurance available" },
      ],
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function renderSeoMeta(page: SeoPage) {
  const canonical = getCanonicalUrl(page);
  const robots = page.noindex ? "noindex, nofollow" : "index, follow";
  const type = page.article ? "article" : "website";
  const jsonLd = JSON.stringify(getJsonLd(page), null, 2).replace(/</g, "\\u003c");

  return `    <title>${escapeHtml(page.title)}</title>
    <meta name="description" content="${escapeHtml(page.description)}" />
    <meta name="robots" content="${robots}" />
    <link rel="canonical" href="${canonical}" />

    <meta property="og:type" content="${type}" />
    <meta property="og:title" content="${escapeHtml(page.title)}" />
    <meta property="og:description" content="${escapeHtml(page.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:site_name" content="${SITE_NAME}" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta property="og:image:secure_url" content="${OG_IMAGE}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1080" />
    <meta property="og:image:height" content="1080" />
    <meta property="og:image:alt" content="${SITE_NAME} performing at an event" />${page.article ? `
    <meta property="article:published_time" content="${page.article.datePublished}" />
    <meta property="article:section" content="${escapeHtml(page.article.category)}" />
    <meta property="article:author" content="${SITE_NAME}" />` : ""}

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(page.title)}" />
    <meta name="twitter:description" content="${escapeHtml(page.description)}" />
    <meta name="twitter:image" content="${OG_IMAGE}" />
    <meta name="twitter:image:alt" content="${SITE_NAME} performing at an event" />

    <script type="application/ld+json">
${jsonLd}
    </script>`;
}

// Inline, synchronous theme bootstrap injected into <head>. It sets data-layout
// on <html> before the first paint, so the accent theme is correct from the very
// first frame instead of flashing the base theme until React mounts and applies
// it. The priority mirrors ThemeContext.getLayoutFromUrl + its fallback exactly —
// route eventLayout > ?event param > saved preference > "wedding" — so the value
// it sets always matches what the client's first render computes, and the later
// createRoot mount is a no-op recolor. Deterministic routes bake their layout in;
// the rest resolve at runtime from the saved preference, which only the client
// knows. Being synchronous and in <head>, it runs before any body paint.
function renderThemeBootstrap(page: SeoPage): string {
  const routeLayout = page.eventLayout ? JSON.stringify(page.eventLayout) : "null";
  return `    <script>
      (function () {
        try {
          var route = ${routeLayout};
          var byParam = { corporate: "corporate_event", wedding: "wedding", private: "private_event", pr: "pr_show" };
          var ev = new URLSearchParams(window.location.search).get("event");
          var layout = route || byParam[ev] || localStorage.getItem("dj-layout") || "wedding";
          document.documentElement.setAttribute("data-layout", layout);
        } catch (e) {}
      })();
    </script>`;
}

/** Id of the inline JSON that hands the admin overrides to the client. */
export const SEO_OVERRIDES_ID = "seo-overrides";

// The client bundle only knows the defaults in SEO_PAGES. Every page therefore
// carries the overrides of all pages, so the head stays right when a visitor
// clicks through to a page with an override (see use-route-meta.ts).
function renderSeoOverrides(overrides: SeoOverrideMap) {
  if (Object.keys(overrides).length === 0) return "";
  const json = JSON.stringify(overrides).replace(/</g, "\\u003c");
  return `\n    <script type="application/json" id="${SEO_OVERRIDES_ID}">${json}</script>`;
}

export function injectSeoMeta(html: string, page: SeoPage, overrides: SeoOverrideMap = {}) {
  const replacement = `    <!-- SEO_META_START -->\n${renderSeoMeta(page)}${renderSeoOverrides(overrides)}\n    <!-- SEO_META_END -->`;
  return html
    .replace(
      /    <!-- SEO_META_START -->[\s\S]*?    <!-- SEO_META_END -->/,
      () => replacement,
    )
    .replace(/    <!-- THEME_LAYOUT -->/, () => renderThemeBootstrap(page));
}
