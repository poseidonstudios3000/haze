import type { CityResourcesContent } from "../types";

// /event-resources/chicago copy. SEO title, description and breadcrumbs live in
// shared/seo.ts. Items with a `url` are linked; the rest show as plain text.
export const chicagoResources: CityResourcesContent = {
  path: "/event-resources/chicago",
  city: "chicago",
  // Hero: DJ Miss Haze at the decks while the bride and guests dance. Chosen
  // over the Ada Street ceremony photo, which had guests' heads large in the
  // foreground.
  hero: {
    image: {
      src: "/assets/dj-miss-haze-wedding-dj-chicago-dallas-denver-tAZA5nrQ-1600w.webp",
      alt: "Bride and guests dancing while DJ Miss Haze plays a wedding reception",
    },
    badge: "Chicago, IL",
  },
  heading: "Chicago Event Resources",
  intro: "Venues, planners, photographers and other vendors DJ Miss Haze works with in Chicago and across Illinois.",
  introNote:
    "Please get familiar with the venues and vendors in Chicago and across Illinois who are hand-picked by DJ Miss Haze. DJ Miss Haze worked at each of the venues and with each of the vendors, resulting in a positive experience. The criteria to get on the list are:",
  criteria: [
    {
      label: "Venues",
      items: [
        "must have provided my clients with a positive experience throughout the planning process and the actual event",
        "must have professional staff with clear communication",
        "must be clean and provide a superior guest experience",
      ],
    },
    {
      label: "Vendors",
      items: [
        "must have provided my clients with a positive experience throughout the planning process and the actual event",
        "must be professional with clear communication and the client at the forefront of all decisions",
        "must be skilled at their work",
      ],
    },
  ],
  groups: [
    {
      heading: "Venues in Chicago",
      items: [
        { name: "Ada Street", url: "https://adastreetchicago.com" },
        { name: "The Bassment", url: "https://thebassmentchicago.com" },
        { name: "The Carter", url: "https://thecarterchicago.com/" },
        { name: "LUXBAR", url: "https://luxbar.com/" },
        { name: "Mrs. Murphy & Sons Irish Bistro", url: "https://irishbistro.com" },
        { name: "Private Dining by Sepia", url: "https://www.sepiachicago.com/privatedining" },
        { name: "University of Chicago", url: "https://uchicago.edu" },
        { name: "Walden", url: "https://waldenchicago.com/" },
        { name: "The Wellsley", url: "https://www.wellsleychicago.com/" },
      ],
    },
    {
      heading: "Venues in the suburbs",
      items: [
        { name: "Barrington's White House", detail: "Barrington", url: "https://barringtonswhitehouse.com" },
        { name: "Cantigny Park", detail: "Wheaton" },
        { name: "Danada House", detail: "Wheaton", url: "https://danadahouse.org" },
        { name: "The Drake", detail: "Oak Brook" },
        { name: "Dunham Woods Riding Club", detail: "Wayne", url: "https://dunhamwoodsridingclub.com" },
        { name: "Haley Mansion", detail: "Joliet" },
        { name: "Morton Arboretum", detail: "Lisle", url: "https://mortonarb.org" },
        { name: "Orchard Valley Golf Course", detail: "Sugar Grove" },
        { name: "Riverside Receptions", detail: "Geneva", url: "https://riversidereceptions.com" },
        { name: "Society 57", detail: "Aurora", url: "https://society57.com" },
        { name: "Valladolid Banquet", detail: "Summit" },
        { name: "Warehouse 109", detail: "Plainfield", url: "https://warehouse109.com" },
      ],
    },
    {
      heading: "Venues across Illinois",
      items: [
        { name: "Allerton Park", detail: "Monticello", url: "https://allerton.illinois.edu" },
        { name: "Haven on the Farm", detail: "Edwards" },
        { name: "Heritage Harbor", detail: "Ottawa", url: "https://visitheritageharbor.com" },
        { name: "Pear Tree Estate", detail: "Champaign", url: "https://peartreeestate.com" },
      ],
    },
    {
      heading: "Chicagoland Planners",
      items: [
        { name: "BWeddings", url: "https://bweddingsplanner.com" },
        { name: "C9 Weddings", url: "https://c9weddings.com" },
        { name: "Events by Tess", url: "https://eventsbytess.com" },
        { name: "Hillary Rae Events", url: "https://hr-events-inc.com" },
        { name: "Rosanna & Co Weddings", url: "https://linktr.ee/rosannacoweddings" },
      ],
    },
    {
      heading: "Chicagoland Photographers",
      items: [
        { name: "Brooke and David", url: "https://brookeanddavid.com" },
        { name: "Christina", url: "https://millieraecophoto.com" },
        { name: "Elle and Ashton", detail: "Photography and Videography", url: "https://elleandashton.com" },
        { name: "Sherah Grose", url: "https://sherah-g.com" },
        { name: "Sydney Marie Photography", url: "https://sydneymariephotography.com/" },
      ],
    },
    {
      heading: "Chicagoland Videographers",
      items: [
        { name: "Elle and Ashton", detail: "Photography and Videography", url: "https://elleandashton.com" },
        { name: "Til Death Films", url: "https://tildeathfilms.com" },
      ],
    },
    {
      heading: "Chicagoland Hair and Makeup",
      items: [
        { name: "Glam Atelier", url: "https://glamatelier.com" },
        { name: "Jazmin Estrada", url: "https://jazzybeauty5.com" },
        { name: "Makeup & Hair by Carolina", url: "https://makeuphairbycarolina.com" },
        { name: "Nia Dynasty", url: "https://niadynasty.com" },
      ],
    },
    {
      heading: "Chicagoland Specialty Vendors",
      items: [
        { name: "99 Hausballoons", detail: "decor and rentals", url: "https://99hausballoons.com" },
        { name: "A Forevermore Co", detail: "Content Creator", url: "https://aforevermore.com" },
        { name: "Tiffany Moore", detail: "violinist", url: "https://www.tiffanymooreviolin.com/" },
      ],
    },
  ],
  localTips: {
    heading: "Local Tips for Chicago Events",
    items: [
      "Downtown venues require staggered vendor load-ins, precise planning due to the city's rush hour and busy weekends, and limited parking. At hotels, you and your vendors may also share elevators with dozens of hotel guests.",
      "The city offers plenty of opportunities for stunning photos with river or lake views, historic buildings, elegant hotels and fancy spots.",
      "The suburbs offer more intimacy and larger venue spaces while the city offers more excitement for guests traveling in from out-of-state.",
    ],
  },
  overviewLink: { label: "All Event Resources", href: "/event-resources" },
  djPageLink: { label: "Chicago DJ & MC", href: "/chicago-dj" },
  serviceLinks: [
    { label: "Chicago Wedding DJ & MC", href: "/chicago-wedding-dj" },
    { label: "Chicago Corporate Event DJ & MC", href: "/chicago-corporate-event-dj" },
  ],
  // CTA band between the venues and the vendors; the button scrolls up to the hero form.
  planningCta: { heading: "Planning an event in", highlight: "Chicago?" },
  // Closing CTA band, same wording as the city pages' closing CTA.
  inquiry: {
    heading: "Ready to",
    highlight: "Party?",
    text: "Secure your date now for 2026 - 2028",
  },
};
