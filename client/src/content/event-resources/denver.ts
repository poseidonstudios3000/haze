import type { CityResourcesContent } from "../types";

// /event-resources/denver copy. SEO title, description and breadcrumbs live in
// shared/seo.ts. Items with a `url` are linked; the rest show as plain text.
export const denverResources: CityResourcesContent = {
  path: "/event-resources/denver",
  city: "denver",
  // Hero: a wedding at Estes Park Resort, one of the venues on the list.
  hero: {
    image: {
      src: "/assets/Estes-Park-Resort-Wedding-DJ-Miss-Haze-BCy6iA_P-1600w.webp",
      alt: "Estes Park Resort Wedding",
    },
    badge: "Denver, CO",
  },
  heading: "Denver Event Resources",
  intro: "Venues, planners, photographers and other vendors DJ Miss Haze works with in Denver, the mountains and across Colorado.",
  introNote:
    "Please get familiar with the venues and vendors in Denver and across Colorado who are hand-picked by DJ Miss Haze. DJ Miss Haze worked at each of the venues and with each of the vendors, resulting in a positive experience. The criteria to get on the list are:",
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
      heading: "Venues in Denver",
      items: [
        { name: "Acoma House", url: "https://theacomahouse.com" },
        { name: "Adrift Tiki Bar", url: "https://adriftbar.com" },
        { name: "Balistreri Vineyards", url: "https://balistreriwine.com" },
        { name: "Blanc", url: "https://blancdenver.com" },
        { name: "The Curtis" },
        { name: "Denver Athletic Club", url: "https://denverathleticclub.cc" },
        { name: "Denver Botanic Gardens" },
        { name: "Grant-Humphreys Mansion", url: "https://www.historycolorado.org/ghm" },
        { name: "Ironworks", url: "https://ironworksdenver.co/" },
        { name: "Magnolia Hotel", url: "https://www.magnoliahotels.com/denver/" },
        { name: "Mile High Station" },
        { name: "Moss", url: "https://mossdenver.com/" },
        {
          name: "The Ritz-Carlton, Denver",
          url: "https://www.ritzcarlton.com/en/hotels/denrz-the-ritz-carlton-denver/",
        },
        { name: "Rooftop 1630" },
        { name: "Skylight", url: "https://skylight.828venues.com/" },
        { name: "Space Annex" },
        { name: "Space Gallery" },
        { name: "Upper Larimer", url: "https://upperlarimer.com" },
        { name: "Wellshire Event Center", url: "https://wellshireevents.com" },
      ],
    },
    {
      heading: "Venues south of Denver",
      items: [
        { name: "American Academy Lincoln Meadows", detail: "Parker", url: "https://aak8.org" },
        { name: "Arrowhead Golf Club", detail: "Littleton", url: "https://arrowheadcolorado.com" },
        { name: "Bonnie Blues", detail: "Elizabeth", url: "https://www.bonniebluesvenue.com/" },
        { name: "The Broadmoor", detail: "Colorado Springs", url: "https://www.broadmoor.com" },
        { name: "Cielo at Castle Pines", detail: "Castle Pines", url: "https://www.cielocastlepines.com/" },
        { name: "Crooked Willow Farms", detail: "Larkspur", url: "https://crookedwillowfarms.com" },
        { name: "Highlands Ranch Mansion", detail: "Highlands Ranch" },
        { name: "Hudson Gardens & Event Center", detail: "Littleton" },
        { name: "The Manor House", detail: "Littleton", url: "https://themanorhouse.com/" },
        { name: "Once Upon a Time Events", detail: "Kiowa", url: "https://onceuponatimeeventsllc.com" },
        { name: "Perry Park Country Club", detail: "Larkspur", url: "https://perryparkcc.com" },
        { name: "Spruce Mountain Ranch", detail: "Larkspur", url: "https://sprucemountainevents.com/" },
        { name: "ThunderRidge High School", detail: "Highlands Ranch", url: "https://trhs.dcsdk12.org" },
      ],
    },
    {
      heading: "Venues in the foothills and mountains",
      items: [
        { name: "Baldoria on the Water", detail: "Lakewood", url: "https://baldoriaevents.com" },
        { name: "Boettcher Mansion", detail: "Golden", url: "https://www.jeffco.us/4866/Boettcher-Mansion" },
        { name: "Camp Hale", detail: "Red Cliff", url: "https://camphaleweddings.com" },
        {
          name: "Chief Hosa Lodge",
          detail: "Golden",
          url: "https://www.denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Parks-Recreation/Park-Permits/Event-Facilities/Chief-Hosa-Lodge",
        },
        { name: "Christies of Genesee", detail: "Golden", url: "https://christiesofgenesee.com" },
        { name: "Copper Mountain Resort", detail: "Copper Mountain", url: "https://coppercolorado.com" },
        { name: "Crestwood Condominiums", detail: "Snowmass Village", url: "https://thecrestwood.com" },
        { name: "Deer Creek Mountain Camp", detail: "Bailey", url: "https://deercreekmountaincamp.com/" },
        { name: "The Eddy", detail: "Golden", url: "https://theeddygolden.com" },
        {
          name: "Evergreen Lake House",
          detail: "Evergreen",
          url: "https://www.evergreenrecreation.com/evergreen-lake-house",
        },
        { name: "Evergreen Red Barn", detail: "Evergreen" },
        { name: "Limelight Hotel Snowmass", detail: "Snowmass Village", url: "https://www.limelighthotels.com/snowmass" },
        { name: "Lostfork Basecamp", detail: "Grant", url: "https://lostfork.co" },
        { name: "Mount Vernon Canyon Club", detail: "Golden", url: "https://mountvernoncc.com" },
        { name: "Pine Creek Cookhouse", detail: "Aspen", url: "https://pinecreekcookhouse.com" },
        { name: "Playa Bowls", detail: "Edgewater", url: "https://playabowls.com" },
        { name: "The Rose Event Center", detail: "Golden" },
        { name: "Willow Ridge Manor", detail: "Morrison" },
        { name: "Woodlands", detail: "Morrison" },
      ],
    },
    {
      heading: "Venues in Estes Park",
      items: [
        { name: "Black Canyon Inn", url: "https://blackcanyoninn.com" },
        { name: "Della Terra" },
        { name: "Estes Park Resort", url: "https://theestesparkresort.com" },
        { name: "The Landing at Estes Park", url: "https://thelandingestespark.com" },
        { name: "SkyView at Fall River Village", url: "https://fallrivervillage.com" },
        { name: "The Stanley Hotel", url: "https://www.stanleyhotel.com/" },
      ],
    },
    {
      heading: "Venues in Northern Colorado",
      items: [
        { name: "Avalon Arbor", detail: "Fort Collins" },
        { name: "Fort Collins Country Club", detail: "Fort Collins" },
        { name: "Lyons Farmette", detail: "Lyons" },
        { name: "The Mishawaka", detail: "Bellvue", url: "https://themishawaka.com" },
        { name: "RiverBend", detail: "Lyons" },
        { name: "The St Vrain", detail: "Longmont" },
        { name: "Sylvan Dale Ranch", detail: "Loveland", url: "https://sylvandale.com" },
        { name: "Windsong Estate Event Center", detail: "Severance" },
      ],
    },
    {
      heading: "Planners",
      items: [
        { name: "Elysian Wed Co", url: "https://elysianwedco.com" },
        { name: "Full Bloom Events", url: "https://eventsinfullbloom.com" },
        { name: "Urban Events Colorado", url: "https://www.urbaneventscolorado.com/" },
        { name: "Weddings by Jay", url: "https://weddingsbyjay.com" },
        { name: "White Pine Designs", url: "https://whitepinedesigns.co" },
      ],
    },
    {
      heading: "Photographers",
      items: [
        { name: "Brody Lee Photography", url: "https://brodyleephoto.com" },
        { name: "Esmeralda Zavala", url: "https://esmeraldazavala.mypixieset.com" },
        { name: "Jill Houser Photography", url: "https://www.jillhouser.com" },
        { name: "Kaitlin Diana Photography", url: "https://www.kaitlyndianaphotography.com/" },
        { name: "Kelsey Kaplan Photography", url: "https://kelseykaplanphoto.com/" },
        { name: "Piper", url: "https://tayloredwedding.com" },
        { name: "Pure Bliss Imagery", url: "https://purebissimagery.com/" },
        { name: "Savannah Lauren Photography", url: "https://savannahlaurenphotography.com" },
        { name: "Sunshine Sentiments", url: "https://sunshinesentimentsphoto.com" },
        { name: "Whitney Rae", url: "https://bywhitneyrae.com" },
      ],
    },
    {
      heading: "Videographers",
      items: [
        { name: "Jess and Doz", detail: "photo and video", url: "https://jessanddoz.com" },
        { name: "Jonathan Schroeder Media", url: "https://jschroedermedia.com" },
        { name: "Piper Allison", url: "https://piperallisonvideo.com" },
      ],
    },
    {
      heading: "More vendors",
      items: [
        { name: "Alyce in Flourland", detail: "cake artistry", url: "https://alyceinflourland.com" },
        { name: "Plus the Pups", detail: "wedding dog handler", url: "https://plusthepups.com" },
        { name: "Wyld Roots Floral", detail: "florist", url: "https://wyldrootsfloral.com" },
      ],
    },
  ],
  overviewLink: { label: "All Event Resources", href: "/event-resources" },
  djPageLink: { label: "Denver DJ & MC", href: "/denver-dj" },
  serviceLinks: [
    { label: "Denver Wedding DJ & MC", href: "/denver-wedding-dj" },
    { label: "Denver Corporate Event DJ & MC", href: "/denver-corporate-event-dj" },
  ],
  // CTA band between the venues and the vendors; the button scrolls up to the hero form.
  planningCta: { heading: "Planning an event in", highlight: "Denver?" },
  // Closing CTA band, same wording as the city pages' closing CTA.
  inquiry: {
    heading: "Ready to",
    highlight: "Party?",
    text: "Secure your date now for 2026 - 2028",
  },
};
