// Blog content for djmisshaze.com. Add a post here and register its path in
// shared/seo.ts (title/description/article date) so it lands in the sitemap,
// prerender loop and per-page meta. Newest first on the index automatically.

export type BlogSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, yyyy-mm-dd. */
  date: string;
  category: string;
  heroAlt?: string;
  intro: string[];
  sections: BlogSection[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "engaged-this-christmas-wedding-music-decisions",
    title: "Did you Get Engaged This Christmas? The Wedding Music Decisions to Make First.",
    description:
      "Just got engaged over the holidays? A DJ with 16 years behind the decks on the music decisions to make first, from booking early to your do-not-play list.",
    date: "2026-12-26",
    category: "Wedding Planning",
    heroAlt: "A packed wedding dance floor with DJ Miss Haze behind the decks",
    intro: [
      "Congratulations on your engagement! A Christmas or New Year proposal is a story you get to tell for the rest of your lives, so enjoy it thoroughly before the planning spreadsheet opens. Take the photos, call your people, stare at the ring, love your significant other even harder.",
      "Once you are ready to plan, here is some tea: the couples who have the easiest planning year are the ones who lock in the big pieces early, and your DJ is one of those decisions. I have been DJing for 16 years, starting in a highly competitive club environment, and I now play weddings and corporate events across Chicago, Dallas–Fort Worth and Denver. Here is the order I would make your wedding music decisions in, if we were sitting down together today.",
    ],
    sections: [
      {
        heading: "1. Pick your date and venue, then book your DJ early",
        paragraphs: [
          "Your date and venue come first because everything else hangs off them. Your photographer, videographer and DJ should be one of the very next calls. Prime Saturdays in Chicago, Dallas–Fort Worth and Denver book 12 to 18 months out, and the DJs couples actually want book fast. I am currently booking 2027 through 2029, and holiday engagement season is exactly when the following year's calendar fills up.",
          "Booking early is not about pressure, but about choice. When you book early you choose your DJ because you love how they play, not because they were the last name on the list with your date open. Most of my clients invest $3,500–$5,500, the same range in every market, with no hidden fees, and the retainer can be split into equal monthly payments at no extra cost, so booking early does not mean paying everything early.",
        ],
      },
      {
        heading: "2. Decide what each part of the day should feel like.",
        paragraphs: [
          "Wedding music is not one playlist. It is four different jobs. Your ceremony needs to feel emotional and unhurried. Cocktail hour should feel like a great lounge, music people notice and enjoy while they talk. Dinner should support conversation and build anticipation. And the reception is where we open the floor and keep it packed.",
          "You do not need to pick every song now. Just talk about the feeling for each part. Romantic and classic for the ceremony, or modern and fun? Cocktail hour with soul and Motown, or indie and acoustic covers? Those direction decisions make every later song choice easy, and they are exactly what we work through together in prep meetings.",
        ],
      },
      {
        heading: "3. Start your must-play and do-not-play lists",
        paragraphs: [
          "These two lists are the most useful thing you can hand a DJ. Your must-plays are the songs that mean something to you: the track from your first road trip, your college anthem, the song your dad will lose his mind over. Your do-not-play list is just as important. If a song has a bad memory attached, or you simply cannot stand it, it goes on the list and it does not get played. No exceptions, no guest-request loopholes.",
          "Start these lists on your phone now, while songs occur to you in real life. A shared note you both add to over the coming months beats trying to remember everything the week before the wedding. When I DJ, your playlist and do-not-play list lead the night. That is the whole point of hiring someone who listens.",
        ],
      },
      {
        heading: "4. Choose your first dance and parent dance songs",
        paragraphs: [
          "Your first dance song sets the tone for the whole reception, so pick a song that is yours, not just a song that is popular this year. If the full track is four minutes and the thought of everyone watching you sway for four minutes makes you nervous, that is normal, and it is fixable. I create custom edits for key moments, so your first dance can be a perfect ninety seconds that ends on the best line of the chorus.",
          "Same thinking for parent dances. Short, sweet and meaningful beats long and awkward every time. Decide early and you will actually enjoy those moments instead of counting the seconds.",
        ],
      },
      {
        heading: "5. Agree your guest request policy before anyone asks",
        paragraphs: [
          "At some point a guest will ask for a song. Decide now how you want that handled. My approach: your playlist leads, and guest requests stay under 20% of the night unless you tell me you want more or less. Every request gets assessed in real time against your vision and your do-not-play list. A great request that fits the floor gets played. One that goes against the energy we're building will not throw us off track. I will work with your guest to submit an alternative instead, same rules apply.",
          "Couples are often surprised how much this matters. One guest's favorite song can empty a floor you spent months planning. A clear policy, agreed in advance, protects the party you actually want.",
        ],
      },
      {
        heading: "6. Think about your timeline, then relax",
        paragraphs: [
          "Finally, sketch the shape of the evening: ceremony, cocktail hour, grand entrance, first dance, dinner, toasts, parent dances, open floor, last song. You do not need exact times yet. Your planner, venue and DJ will build that with you, and I MC every event myself, fun and tasteful and never over the top, so the timeline has a voice guiding it all night.",
          "My goal at every wedding is simple: the entire room dancing and having fun all up until the last song before your wedding concludes.",
          "Engaged this Christmas? Enjoy every second of it. Then check your date early, make these six decisions in order, and the rest of planning gets a lot lighter. When you are ready, send me your date below or skip the form and schedule a call. I am excited to hear about your love story.",
        ],
      },
    ],
  },
  {
    slug: "6-dj-habits-that-clear-a-dance-floor",
    title: "6 DJ Habits That Quietly Clear a Dance Floor",
    description:
      "Six DJ habits that empty wedding and corporate dance floors, from playing every song in full to taking every request, and the questions to ask before you book.",
    date: "2026-12-24",
    category: "DJ Tips",
    heroAlt: "An empty wedding dance floor before the party starts",
    intro: [
      "Sixteen years behind the decks, starting in a highly competitive club environment, teaches you one thing fast: a dance floor is easy to lose and hard to win back. I play weddings and corporate events across Chicago, Dallas–Fort Worth and Denver now, and I still see the same six habits quietly clear floors at events I attend as a guest.",
      "Couples and event planners, save this as your interview checklist. Ask any DJ you are considering how they handle every single one of these before you book. Their answers will tell you more than any highlight reel.",
    ],
    sections: [
      {
        heading: "1. Playing every song start to finish",
        paragraphs: [
          "The floor feels every dead second. Most songs give you their best energy in the first chorus, and by the second chorus half the room is checking their phone instead of dancing. A DJ who lets every track run to the outro is programming for themselves, not for the room.",
          "What to ask instead: how do you mix? I mix dynamically, which means most songs come out halfway or sooner, while the energy is still climbing. The floor never gets a chance to cool down, and guests hear more of the songs they love in the same night.",
        ],
      },
      {
        heading: "2. Taking every guest request",
        paragraphs: [
          "One guest's favorite song can empty a floor the couple spent months planning. Every request is not a good request, and a DJ who plays them all, in order, has handed your party over to whoever shouts loudest.",
          "What to ask instead: whose playlist leads the night? In my sets, the couple's playlist and do-not-play list lead. Guest requests stay under 20% of the night, unless the couple wants more, and every request gets judged in real time against the couple's vision. Guests still feel heard. The floor stays full.",
        ],
      },
      {
        heading: "3. Mic work that is about the DJ, not the room",
        paragraphs: [
          "If guests remember your DJ's voice more than the party, they talked too much. The mic is not the show. The room is. Constant hype chatter, inside jokes and self-promotion pull attention away from the couple and kill the mood faster than a slow song.",
          "What to ask instead: how do you MC? I MC every event myself, and the standard is fun, polished and never over the top. Grand entrance, toasts, parent dances, the moments that matter get a confident voice. Then the music talks.",
        ],
      },
      {
        heading: "4. One energy level all night",
        paragraphs: [
          "Peak energy at 8pm leaves nowhere to go at 10. Flat energy all night never gets there at all. A great night is built in waves: lift the room, let it breathe, lift it higher. DJs who play one gear from first dance to last song either burn the floor out early or never ignite it.",
          "What to ask instead: how do you pace a night? I read the room constantly and build in waves, with one goal: 80% of the room dancing. That takes restraint early and courage late, and it is the difference between a party people leave early and one they talk about for a year.",
        ],
      },
      {
        heading: "5. Ignoring the do-not-play list",
        paragraphs: [
          "The couple gave that list for a reason. One song can kill the floor and their trust in you at the same time. It still happens: a guest requests it, the DJ does not check, and suddenly the song attached to an ex, a loss or a family feud is playing at a wedding.",
          "What to ask instead: how do you protect our do-not-play list? Their vision leads all night in my sets, and the do-not-play list is a hard line, not a suggestion. If it is on the list, it does not play, whoever asks.",
        ],
      },
      {
        heading: "6. No backup gear, no plan B",
        paragraphs: [
          "One failed cable, speaker or laptop and the party stops. Guests forgive a lot. They do not forget silence. Budget DJs travel with exactly one of everything and a hope, and hope is not a production plan.",
          "What to ask instead: what happens if something breaks? I carry backup for every single piece of gear, and I keep full setups in Chicago, Dallas–Fort Worth and Denver, arriving at least two days early for travel events. Plan B is part of the job, not an extra you pay for.",
          "None of these habits are about talent. They are about whether your DJ is playing for the room or for themselves. Ask these six questions on your consultation calls, listen to how specifically they answer, and you will hire well. If you want to hear my answers in person, check your date below or skip the form and schedule a call. Booking 2027–2029 across Chicago, Dallas–Fort Worth and Denver.",
        ],
      },
    ],
  },
  {
    slug: "wedding-dj-questions-to-ask-before-you-book",
    title: "Wedding DJ Questions to Ask Before You Book (Answered Honestly)",
    description:
      "The wedding DJ questions that actually matter, answered honestly: how far ahead to book, DJ and MC, requests, ceremony coverage, backup gear, travel and pricing.",
    date: "2026-12-24",
    category: "Wedding Planning",
    heroAlt: "DJ Miss Haze smiling behind her DJ booth at a wedding reception",
    intro: [
      "Hiring a wedding DJ is a strange purchase. You are booking one of the biggest factors in how your reception feels, months in advance, based on a website and a phone call. After 16 years of DJing, starting in a highly competitive club environment and now playing weddings across Chicago, Dallas–Fort Worth and Denver, here are the questions I would ask if I were sitting on your side of the call, with my honest answers attached.",
    ],
    sections: [
      {
        heading: "How far ahead should we book?",
        paragraphs: [
          "Earlier than feels necessary. Prime Saturdays book 12 to 18 months out in all three of my markets, and holiday engagement season is when calendars fill fastest. I am booking 2027 through 2029 now. If your date is close, ask anyway: off-peak dates and weekdays often have availability, and a straight answer costs you nothing.",
          "Also ask what secures the date. With me, a retainer does, and it can be split into equal monthly payments at no extra cost, so booking early does not strain the budget.",
        ],
      },
      {
        heading: "Are you our DJ and our MC?",
        paragraphs: [
          "Ask this directly, because some companies send a DJ who barely touches the mic, or a different person than the one you interviewed. I DJ and MC every event myself: grand entrance, toasts, parent dances, cake cutting and the last song, fun and polished and never over the top. You book me, you get me, on the decks and on the mic.",
        ],
      },
      {
        heading: "How do requests and our do-not-play list work?",
        paragraphs: [
          "Your playlist and do-not-play list should lead the night, full stop. My approach: guest requests stay under 20% of the night unless you want more, every request is judged against your vision in real time, and anything on your do-not-play list never plays, whoever asks for it. If a DJ cannot explain their request policy clearly, they do not have one, and your floor will pay for it.",
        ],
      },
      {
        heading: "Can you cover the ceremony and cocktail hour too?",
        paragraphs: [
          "A good wedding DJ covers the whole day, not just the party. I include up to three speaker setups, so ceremony, cocktail hour and reception each get sound that fits the space, plus five consecutive DJ hours, dance-floor lighting, custom edits for your key moments, song recommendations, unlimited prep meetings and vendor collaboration. Ask what is included in writing, and what costs extra, before you sign anything.",
        ],
      },
      {
        heading: "What happens if your gear fails, or you cannot make it?",
        paragraphs: [
          "This is the question that separates professionals from hobbyists. I carry backup for every single piece of gear, I keep full setups in Chicago, Dallas–Fort Worth and Denver, and I arrive at least two days early for travel events so an airline delay cannot touch your date. I have never missed an event due to travel. Ask any DJ what their plan B is, and listen for specifics, not reassurance.",
        ],
      },
      {
        heading: "How do you actually keep the floor full?",
        paragraphs: [
          "Listen for craft, not slogans. I mix dynamically, bringing most songs out halfway or sooner while the energy is climbing, and I build the night in waves rather than one flat gear. The goal is 80% of your room dancing, including the guests who swore they never dance. If a DJ talks about reading the room, ask them what they do when a song is not working. The honest answer is: get out of it fast.",
        ],
      },
      {
        heading: "What about travel, and what does it really cost?",
        paragraphs: [
          "There is no travel fee within 100 miles of Chicago, Dallas–Fort Worth or Denver, and destinations beyond that are quoted upfront. Most of my clients invest $3,500–$5,500, the same range in every market, firm and transparent with no hidden fees. If a quote comes in far below that, ask what is not included. It is usually the backup gear, the MC work or the experience.",
        ],
      },
      {
        heading: "How do we check our date?",
        paragraphs: [
          "Send your date, venue and guest count through the form below and I will come back with availability and a clear quote, usually within one business day. Prefer to talk it through first? Skip the form and schedule a call. Bring this list of questions with you. A DJ who welcomes hard questions before you book is the one you want answering to your guests on the night.",
        ],
        bullets: [
          "Booking 2027–2029 in Chicago, Dallas–Fort Worth and Denver",
          "DJ and MC in one person, 16 years behind the decks",
          "Your playlist leads, guest requests under 20%, do-not-play respected",
          "Backup gear for everything, no travel fee within 100 miles of each hub",
        ],
      },
    ],
  },
  {
    slug: "female-djs-in-chicago",
    title: "Female DJs in Chicago: 3 Women Who Stand Out in Chicago",
    description:
      "Chicago house music was built by women too. DJ Lady D, DJ Heather and DJ Miss Haze: the legends who paved the way, and how to book a female DJ in Chicago for your wedding or corporate event.",
    date: "2026-12-24",
    category: "Chicago",
    heroAlt: "DJ Miss Haze performing at a Chicago event",
    intro: [
      "Chicago is the birthplace of house music, and women have been shaping that sound from the very beginning. If you searched for female DJs in Chicago, you are probably one of two people: a music lover who wants to know the names that matter, or someone planning a wedding or corporate event who wants a woman behind the decks. This list is for both of you.",
      "The first two names are legends, the women who kicked doors open so the rest of us could walk through. The third is DJ Miss Haze, now available for your wedding, private event or company party.",
    ],
    sections: [
      {
        heading: "1. DJ Lady D: Chicago's House Music Queen",
        paragraphs: [
          "Darlene Jackson, known to the world as DJ Lady D, has been DJing professionally since 1995, coming up on Chicago's South Side and building a career that spans clubs, festivals, radio and education. Chicago Magazine has called her Chicago's House Music Queen, and honestly, nobody who has heard her play would argue.",
          "In 1997 she co-founded Superjane, the all-female DJ collective with DJ Heather, Colette and Dayhota, at a time when a woman on a club lineup was still treated as a novelty. In 2004 she founded her own label, D'lectable Music. Her sound is deep, soulful and Afro-house, the kind of set that reminds you house music started as a feeling before it was ever a genre tag.",
          "The recognition keeps coming: the Chicago Reader named her Best House Music DJ in 2023, and in 2024 she played a Bulls halftime show at the United Center. She is also a mentor and educator, which matters more than people realize. Every woman DJ working in Chicago today is standing on ground Lady D helped clear.",
        ],
      },
      {
        heading: "2. DJ Heather: the selector's selector",
        paragraphs: [
          "Heather Robinson was born in Brooklyn and raised in Chicago, and she started DJing in 1991 at the Artful Dodger in Wicker Park. She came up through hip hop, jazz, soul and disco before house music pulled her in, and you can still hear all of that range in her sets. That breadth is exactly why other DJs revere her.",
          "Heather worked at Gramaphone Records, the legendary Chicago record store that supplied half the city's DJs, and co-founded Superjane with Lady D in 1997. That same year she became the first African-American woman resident DJ at Smartbar, Chicago's most storied house music club, and her residency there became the stuff of legend. In 2005 she contributed to the Fabric CD series out of London, one of the most respected mix series in dance music, and she runs her own label, Blackcherry Recordings.",
          "If Lady D is the queen, Heather is the premier selector, the DJ other DJs go to hear when they want to be reminded how deep a record collection and how sharp an ear can get.",
        ],
      },
      {
        heading: "3. DJ Miss Haze: your top choice for Corporate Events, Private Events and Weddings",
        paragraphs: [
          "DJ Miss Haze has been DJing for 16 years, starting in a highly competitive club environment where you either learned to read a room fast or you did not get booked again. Those club years taught me the skill everything else is built on: watching a floor, feeling where the energy is, and mixing dynamically so the momentum stays all night. Most songs come out halfway or sooner, while the energy is still climbing.",
          "Today I play weddings, corporate events, private parties and brand activations across Chicago, Dallas–Fort Worth and Denver. I DJ and MC every event myself, fun and polished, never with a DJ ego. Your playlist and do-not-play list lead the night, guest requests stay under 20% unless you want more, and my goal is always the same: the entire room dancing until your event concludes.",
          "I apply room psychology, deep human connectivity, pacing and versatility, paired with custom preparation work for every event.",
          "Most of my clients invest $3,500–$5,500, the same in every market, with no hidden fees. I keep gear and full backup in each city, there is no travel fee within 100 miles of Chicago, Dallas–Fort Worth or Denver, and I am booking 2027 through 2029. Lady D and Heather built the house. I bring that energy to your wedding, private event or company party.",
        ],
      },
      {
        heading: "How to choose a female DJ in Chicago",
        paragraphs: [
          "First, know which world you are hiring from. Club legends like Lady D and Heather are booked for clubs, festivals and cultural events, and if you get the chance to hear either of them play, take it. For a wedding or corporate event, you want a DJ who also MCs, runs a timeline with your planner and vendors, carries backup gear, and knows how to move a room that ranges from your college friends to your grandparents.",
          "Whoever you are considering, ask these questions:",
        ],
        bullets: [
          "Do you DJ and MC, or will we need a separate host?",
          "How do you handle our must-play and do-not-play lists, and guest requests?",
          "Do you mix live and read the room, or play a fixed playlist?",
          "What backup gear do you bring if something fails?",
          "Is pricing transparent, and is travel included?",
        ],
      },
      {
        heading: "Chicago women built this",
        paragraphs: [
          "House music is Chicago's gift to the world, and women were never on the sidelines of it. Lady D and Heather proved that decades ago, and every female DJ in this city, including me, works in a scene they made possible.",
          "Planning a wedding or corporate event in Chicago, Dallas–Fort Worth or Denver? Check your date below, or skip the form and schedule a call. I would love to bring a little of that Chicago house energy to your dance floor.",
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export const SORTED_BLOG_POSTS = [...BLOG_POSTS].sort((a, b) =>
  b.date.localeCompare(a.date),
);
