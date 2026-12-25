// Chicago suburb city pages. One entry per suburb; the page component and
// SEO registry read from here so a future suburb is a single new entry
// (plus its SEO_PAGES row in shared/seo.ts).
export type CityPage = {
  slug: string; // route is /{slug}-dj
  city: string;
  tagline: string;
  intro: string[];
  venues: string[];
  wedding: string;
  corporate: string;
  privateParty: string;
  faqs: { question: string; answer: string }[];
};

export const CITY_PAGES: CityPage[] = [
  {
    slug: "elmhurst",
    city: "Elmhurst",
    tagline: "Elmhurst's hometown DJ + MC for weddings and company events",
    intro: [
      "Elmhurst is home base. DJ Miss Haze is based right here in the western suburbs, which means Elmhurst weddings, company parties and private events get the shortest load in, the deepest local knowledge, and zero travel fee, Elmhurst sits well inside the 100 mile no travel fee radius around Chicago.",
      "Sixteen years behind the decks, starting in a highly competitive club environment, now focused on weddings, corporate events and private parties where the dance floor actually matters. One person DJs and MCs your whole event: dynamic mixing that moves songs out halfway or sooner while the energy is climbing, polished hosting that never turns cheesy, and a goal of 80% of the room dancing.",
    ],
    venues: ["Wilder Mansion and Wilder Park", "Elmhurst History Museum area", "downtown Elmhurst restaurants and banquet rooms", "Elmhurst University area events", "private homes and garden parties across Elmhurst"],
    wedding: "Elmhurst weddings tend to be classic and family focused, which is exactly where reading the room matters. Your playlist and do not play list lead all night, guest requests stay under 20% unless you want more, and ceremony, cocktail hour and reception can each have their own setup, up to three speaker setups are included. Custom edits for your first dance and parent dances come standard.",
    corporate: "For Elmhurst area companies and organizations, the offer is simple: insured, COI available, professional BOSE sound, wireless mic for speeches, and an MC who keeps awards, raffles and announcements on schedule. Trusted by brands including Jaguar, Nike, Converse and Structure Tone.",
    privateParty: "Milestone birthdays, anniversaries and backyard celebrations in Elmhurst get the same production as a ballroom: dance floor lighting, fog machine, glow sticks and yard games are included, with backup for every piece of gear on site.",
    faqs: [
      { question: "Is there a travel fee for Elmhurst events?", answer: "No. Elmhurst is home base and well within 100 miles of Chicago, so there is never a travel fee here." },
      { question: "How much does an Elmhurst DJ cost?", answer: "Most clients invest $3,500 to $5,500 depending on date, hours and production. Pricing is firm and transparent, quoted at first contact with no hidden fees." },
      { question: "How far ahead should we book?", answer: "Booking is open for 2027 to 2029 and prime Saturdays go first. Check your date as soon as you have it; a retainer split into equal monthly payments secures it." },
    ],
  },
  {
    slug: "oak-brook",
    city: "Oak Brook",
    tagline: "Oak Brook wedding and corporate DJ + MC",
    intro: [
      "Oak Brook is where Chicagoland comes to celebrate in style, hotel ballrooms, country club polish and corporate headquarters along the Interstate 88 corridor. DJ Miss Haze brings 16 years of club trained mixing and polished MC work to Oak Brook weddings and company events, with no travel fee anywhere in the village.",
      "The style is packed floors without the cheese: songs mixed out halfway or sooner, energy built in waves, announcements fun and confident but never over the top. One professional handles both the decks and the microphone, so your timeline stays protected from grand entrance to last dance.",
    ],
    venues: ["The Drake Oak Brook", "Drury Lane Theatre and Conference Center", "Oak Brook hotels and ballrooms along 22nd Street", "country clubs and private clubs in the Oak Brook area", "corporate headquarters and office celebrations along Interstate 88"],
    wedding: "Oak Brook weddings skew elegant, and the music should match: ceremony strings to reception energy without a single awkward gap. Your must play and do not play lists lead, guest requests are judged in real time against your vision and capped under 20%, and up to three speaker setups cover ceremony, cocktail hour and reception spaces.",
    corporate: "With so many headquarters and conference venues in Oak Brook, corporate work is a specialty: holiday parties, awards nights, client appreciation events and brand activations. Fully insured with COI available, clean presentation, and a mic presence your executives will actually enjoy. Brands on the banner include Buick, Macy's, Neiman Marcus and JE Dunn.",
    privateParty: "Gala fundraisers, milestone birthdays and private club celebrations in Oak Brook get full production, dance floor lighting, fog, glow sticks, and a DJ who can move from dinner jazz to a packed floor without missing a beat.",
    faqs: [
      { question: "Do you play Oak Brook hotel and country club weddings?", answer: "Yes, ballroom and club weddings across Oak Brook are core territory, with setup coordinated directly with your venue and planner." },
      { question: "What does an Oak Brook event cost?", answer: "Most clients invest $3,500 to $5,500. You get a firm quote at first contact, no hidden fees, and a retainer you can split into equal monthly payments." },
      { question: "Is there a travel fee to Oak Brook?", answer: "No travel fee within 100 miles of Chicago, which covers all of Oak Brook." },
    ],
  },
  {
    slug: "oakbrook-terrace",
    city: "Oakbrook Terrace",
    tagline: "Oakbrook Terrace DJ + MC for weddings, hotels and company parties",
    intro: [
      "Small village, big events: Oakbrook Terrace sits at the crossroads of Interstate 88 and Route 83, surrounded by hotels, banquet spaces and office parks that host weddings and company celebrations year round. DJ Miss Haze is based minutes away in the western suburbs, so Oakbrook Terrace events get local knowledge and no travel fee.",
      "Sixteen years of DJing with a competitive club background means the mixing is dynamic and the floor stays full, most songs come out halfway or sooner, while the MC work stays fun, polished and never over the top. Your vision leads; guest requests stay under 20% of the night unless you ask for more.",
    ],
    venues: ["Hilton Chicago/Oak Brook Suites area hotels", "banquet halls along Roosevelt Road and Route 83", "office park holiday parties and company celebrations", "private homes and neighborhood events in Oakbrook Terrace"],
    wedding: "Hotel and banquet hall weddings in Oakbrook Terrace benefit from a DJ who knows load in docks, ballroom acoustics and tight timelines. Ceremony, cocktail and reception setups are all covered, up to three speaker systems included, with custom edits for your key moments.",
    corporate: "The office parks around Oakbrook Terrace throw serious holiday parties, and December dates book early. Expect insured, COI ready production, a wireless mic for leadership remarks and awards, and music that keeps coworkers dancing without crossing any lines.",
    privateParty: "Birthdays, anniversaries and family celebrations get the full kit: lighting, fog machine, glow sticks, yard games, and backup gear for everything, so the party never stops for a cable.",
    faqs: [
      { question: "How close are you to Oakbrook Terrace?", answer: "Based in the western suburbs minutes away, and there is no travel fee within 100 miles of Chicago." },
      { question: "Can you MC our company holiday party?", answer: "Yes. DJ and MC are one service: welcomes, awards, raffles and closing remarks, then straight into open dancing." },
      { question: "What is the investment?", answer: "Most clients invest $3,500 to $5,500, quoted firm and transparent at first contact. Booking 2027 to 2029." },
    ],
  },
  {
    slug: "lombard",
    city: "Lombard",
    tagline: "Lombard wedding DJ + MC, Lilac Village celebrations, packed floors",
    intro: [
      "Lombard, the Lilac Village, knows how to celebrate, from Lilacia Park in bloom to hotel ballrooms along Butterfield Road. DJ Miss Haze brings 16 years of club trained, open format mixing to Lombard weddings, corporate events and private parties, with no travel fee.",
      "The approach: your playlist and do not play list lead, energy builds in waves toward a goal of 80% of the room dancing, and the microphone work is polished hosting, grand entrances, toasts and announcements handled with confidence, never cheese. Guest requests are welcome but capped under 20% so your night stays yours.",
    ],
    venues: ["The Westin Chicago Lombard and Yorktown area hotels", "Lilacia Park area celebrations", "banquet rooms along Butterfield Road and Roosevelt Road", "private homes and garden parties across Lombard"],
    wedding: "Lombard weddings range from elegant hotel receptions to garden party celebrations. Either way you get up to three speaker setups for ceremony, cocktails and reception, custom first dance edits, unlimited prep meetings, and vendor collaboration so the timeline flows.",
    corporate: "Yorktown area hotels and Butterfield Road offices host a steady calendar of holiday parties, conferences and client events. Insured, COI available, professional sound and a wireless mic included, plus an MC who can run your program and then pack the floor.",
    privateParty: "Milestone birthdays and anniversaries in Lombard get dance floor lighting, fog, glow sticks and yard games included, with a backup for every piece of equipment on site.",
    faqs: [
      { question: "Do you travel to Lombard without a fee?", answer: "Yes, no travel fee within 100 miles of Chicago, and Lombard is in the heart of the western suburbs." },
      { question: "Can you cover ceremony and reception in different spaces?", answer: "Yes, up to three speaker setups are included, so ceremony, cocktail hour and reception each sound right." },
      { question: "How much should we budget?", answer: "Most clients invest $3,500 to $5,500. Firm, transparent pricing with a monthly split retainer option." },
    ],
  },
  {
    slug: "rosemont",
    city: "Rosemont",
    tagline: "Rosemont convention, corporate and wedding DJ + MC",
    intro: [
      "Rosemont is Chicagoland's convention capital, the Donald E. Stephens Convention Center, Parkway Bank Park, arena shows and a ring of major hotels minutes from O'Hare. DJ Miss Haze plays Rosemont corporate events, conferences, brand activations and weddings with 16 years of experience and no travel fee.",
      "Convention work demands precision: walk in music, stingers, awards cues, sponsor moments, then a party that actually goes off. One DJ + MC handles the program and the dance floor, with dynamic mixing, polished announcements and backup gear for every single piece of equipment.",
    ],
    venues: ["Donald E. Stephens Convention Center area events", "Parkway Bank Park entertainment district", "Loews Chicago O'Hare and Rosemont hotel ballrooms", "Allstate Arena area private events", "corporate headquarters and trade show after parties"],
    wedding: "Rosemont hotel weddings get ballroom ready production: up to three speaker setups, dance floor lighting, custom edits and an MC who keeps a big guest list moving. Your must plays lead, requests stay under 20%, and the goal is 80% of the room dancing.",
    corporate: "This is home turf for corporate: conferences, trade show parties, holiday galas and brand activations. Fully insured, COI available, comfortable with AV teams and run of show cue sheets. The brand banner includes Jaguar, Converse, Cyera, GameSquare and Structure Tone.",
    privateParty: "Private celebrations in Rosemont, from hotel ballrooms to Parkway Bank Park venues, get the same energy architecture: waves of energy, seamless transitions, and a floor that stays full.",
    faqs: [
      { question: "Can you work with our AV and production team?", answer: "Yes, run of show and cue list in advance, clean audio handovers on site, and mic work that fits your program." },
      { question: "Are you insured for convention venues?", answer: "Yes, liability insurance with a Certificate of Insurance available on request, as Rosemont venues require." },
      { question: "What does a Rosemont corporate event cost?", answer: "Most clients invest $3,500 to $5,500 depending on hours and production, quoted firm at first contact. No travel fee in Rosemont." },
    ],
  },
  {
    slug: "itasca",
    city: "Itasca",
    tagline: "Itasca resort, wedding and corporate DJ + MC",
    intro: [
      "Itasca punches above its weight: a resort golf club, the Hamilton Lakes office campus and a charming downtown along the Spring Brook. DJ Miss Haze brings 16 years of DJ + MC experience to Itasca weddings and company events, minutes from home base with no travel fee.",
      "Expect dynamic, club trained mixing, songs out halfway or sooner while energy climbs, paired with polished hosting. Your playlist leads, guest requests stay under 20%, and the goal is always the same: 80% of the room on the dance floor.",
    ],
    venues: ["Eaglewood Resort & Spa area celebrations", "Hamilton Lakes office campus events", "Itasca Country Club area weddings", "downtown Itasca restaurants and private homes"],
    wedding: "Resort and country club weddings in Itasca deserve music that matches the setting: elegant ceremony coverage, cocktail hour warmth, then a reception that lifts off. Up to three speaker setups, custom edits and unlimited prep meetings are included.",
    corporate: "Hamilton Lakes companies host holiday parties, summer picnics and client events that need a reliable pro: insured, COI ready, wireless mic for remarks, and an MC who keeps the program tight before opening the floor.",
    privateParty: "Backyard and banquet room celebrations across Itasca get full production, lighting, fog, glow sticks, yard games, with backup gear on site for everything.",
    faqs: [
      { question: "Do you play resort and country club weddings in Itasca?", answer: "Yes, and setup is coordinated with your venue in advance, including outdoor ceremony sound where needed." },
      { question: "Is there a travel fee?", answer: "No, Itasca is well within the 100 mile no travel fee radius around Chicago." },
      { question: "How far ahead do Itasca dates book?", answer: "Booking 2027 to 2029 now; prime Saturdays and December corporate dates go first. Check your date early." },
    ],
  },
  {
    slug: "downers-grove",
    city: "Downers Grove",
    tagline: "Downers Grove wedding and corporate DJ + MC",
    intro: [
      "Downers Grove blends a historic downtown, Fishel Park concerts and the Esplanade office corridor, a suburb that hosts everything from garden weddings to corporate galas. DJ Miss Haze, based in the western suburbs, plays Downers Grove events with 16 years of experience and no travel fee.",
      "The signature is energy architecture: dynamic mixing, seamless transitions, waves of energy built toward 80% of the room dancing. MC work is fun and polished, never over the top, and your playlist and do not play list always lead the night.",
    ],
    venues: ["Fishel Park and downtown Downers Grove celebrations", "Esplanade at Locust Point office events", "hotel and banquet ballrooms along Butterfield Road", "private homes and garden parties across Downers Grove"],
    wedding: "Downers Grove weddings get ceremony to last dance coverage with up to three speaker setups, custom edits for key moments, and guest requests judged in real time against your vision, capped under 20% unless you want an open request night.",
    corporate: "Esplanade and Butterfield Road companies book holiday parties, awards nights and client events that need polish: insured production, COI available, wireless mic, and an MC who can run a program and then pack a floor.",
    privateParty: "Milestone birthdays and anniversaries get lighting, fog, glow sticks and yard games included, plus backup for every piece of gear.",
    faqs: [
      { question: "What areas of Downers Grove do you cover?", answer: "All of it, downtown, the Esplanade corridor and residential celebrations, with no travel fee." },
      { question: "Can you MC as well as DJ?", answer: "Yes, it is one service: hosting, announcements and crowd engagement alongside the music." },
      { question: "What is the typical investment?", answer: "Most clients invest $3,500 to $5,500, firm and transparent, with a monthly split retainer available." },
    ],
  },
  {
    slug: "bensenville",
    city: "Bensenville",
    tagline: "Bensenville DJ + MC near O'Hare, weddings, company parties, private events",
    intro: [
      "Bensenville sits in O'Hare's backyard, full of logistics and manufacturing companies, banquet halls and families who throw proper celebrations. DJ Miss Haze plays Bensenville weddings, company parties and private events with 16 years behind the decks and no travel fee.",
      "Club trained dynamic mixing keeps the floor full, most songs out halfway or sooner, while polished MC work keeps the program moving. Your vision leads, guest requests stay under 20%, and backup gear rides along for every single piece of equipment.",
    ],
    venues: ["White Pines Golf Club area celebrations", "banquet halls along Irving Park Road and York Road", "O'Hare area company holiday parties", "private homes and neighborhood events across Bensenville"],
    wedding: "Bensenville weddings get the full treatment: ceremony, cocktail and reception setups (up to three included), custom first dance edits, unlimited prep meetings, and a DJ who reads a multigenerational, multicultural room with ease.",
    corporate: "For the companies around O'Hare and the industrial corridors, holiday parties and employee celebrations are a specialty: insured, COI available, professional sound, wireless mic for leadership, and music that gets coworkers dancing.",
    privateParty: "Birthdays, anniversaries and family parties in Bensenville include dance floor lighting, fog machine, glow sticks and yard games, production that makes a banquet hall feel like a club, in the best way.",
    faqs: [
      { question: "Is Bensenville inside your no travel fee area?", answer: "Yes, no travel fee within 100 miles of Chicago covers all of Bensenville." },
      { question: "Can you handle a bilingual or multicultural reception?", answer: "Yes. Traditions, running order and name pronunciations are worked out in advance; bilingual MC support is available on request." },
      { question: "How much does it cost?", answer: "Most clients invest $3,500 to $5,500 with firm, transparent pricing and monthly split retainer options. Booking 2027 to 2029." },
    ],
  },
  {
    slug: "schaumburg",
    city: "Schaumburg",
    tagline: "Schaumburg convention, corporate and wedding DJ + MC",
    intro: [
      "Schaumburg is the northwest suburbs' event engine: the Renaissance Schaumburg Convention Center, Woodfield area hotels and a huge corporate base along the Interstate 90 corridor. DJ Miss Haze brings 16 years of DJ + MC experience to Schaumburg conferences, company parties and weddings, no travel fee.",
      "Big rooms need big room skills: dynamic mixing that builds energy in waves, an MC voice that can command a ballroom of 500 and still feel personal, and production that is insured, redundant and rehearsed. Goal, as always: 80% of the room dancing.",
    ],
    venues: ["Renaissance Schaumburg Convention Center area events", "Woodfield area hotel ballrooms", "corporate headquarters along Interstate 90 and Meacham Road", "private celebrations across Schaumburg and Hoffman Estates"],
    wedding: "Schaumburg hotel and banquet weddings get up to three speaker setups, custom edits, dance floor lighting and a host who protects your timeline. Your playlist leads; requests stay under 20% so the night sounds like you.",
    corporate: "Conferences, trade events, holiday galas and brand activations are core work here. Comfortable with AV teams and cue sheets, COI available, wireless mic included. Brands played for include Jaguar, Nike, Macy's and the University of Chicago.",
    privateParty: "Milestone celebrations across Schaumburg get full production, lighting, fog, glow sticks, and a floor that stays packed from first dance to last song.",
    faqs: [
      { question: "Can you handle a 500 guest Schaumburg ballroom?", answer: "Yes, speaker placement and coverage are planned with your venue in advance for larger rooms." },
      { question: "Do you work with convention AV teams?", answer: "Yes, run of show and cues are confirmed ahead, with clean handovers on the day." },
      { question: "What is the investment?", answer: "Most clients invest $3,500 to $5,500, quoted firm at first contact. No travel fee in Schaumburg; booking 2027 to 2029." },
    ],
  },
  {
    slug: "naperville",
    city: "Naperville",
    tagline: "Naperville wedding and corporate DJ + MC, Riverwalk to ballroom",
    intro: [
      "Naperville does celebrations properly: Riverwalk romance, downtown restaurants, Hotel Arista polish and a corporate corridor along Interstate 88. DJ Miss Haze plays Naperville weddings, company events and private parties with 16 years of experience and no travel fee.",
      "The style couples and planners book for: club trained dynamic mixing, seamless transitions, polished MC hosting that never turns cheesy, and a dance floor built in waves toward 80% of the room dancing. Your playlist and do not play list lead; guest requests stay under 20%.",
    ],
    venues: ["Hotel Arista and CityGate Centre celebrations", "Mesón Sabika and downtown Naperville venues", "Riverwalk area weddings and private events", "Interstate 88 corridor corporate headquarters and hotels"],
    wedding: "Naperville weddings range from elegant hotel ballrooms to garden celebrations near the Riverwalk. You get up to three speaker setups for ceremony, cocktails and reception, custom edits for key moments, unlimited prep meetings and vendor collaboration throughout.",
    corporate: "Naperville's corporate corridor hosts holiday parties, awards nights and client events that demand polish: insured, COI available, professional BOSE sound, wireless mic, and an MC who runs the program then packs the floor.",
    privateParty: "Milestone birthdays and anniversaries in Naperville include dance floor lighting, fog, glow sticks and yard games, with backup gear for everything on site.",
    faqs: [
      { question: "Is Naperville within your travel area?", answer: "Yes, no travel fee within 100 miles of Chicago, which covers all of Naperville." },
      { question: "How far ahead do Naperville wedding dates book?", answer: "Booking 2027 to 2029 now, and prime Saturdays go first. A monthly split retainer secures your date." },
      { question: "What do most clients invest?", answer: "$3,500 to $5,500 for most events, firm and transparent with no hidden fees." },
    ],
  },
];

export function getCityPage(slug: string): CityPage | undefined {
  return CITY_PAGES.find((page) => page.slug === slug);
}
