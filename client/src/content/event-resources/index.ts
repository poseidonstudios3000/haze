import type { HeroCopy, InquiryCopy, LinkCard } from "../types";

// /event-resources overview copy. SEO title and description live in shared/seo.ts.

// Hero: the tent reception the homepage's Event Resources block uses.
const hero: HeroCopy = {
  image: {
    src: "/assets/DJ-Miss-Haze-Wedding-Venue-C4lopNEW.webp",
    alt: "Wedding Venue",
  },
  badge: "Chicago, IL | Dallas, TX | Denver, CO",
};

export const eventResourcesContent = {
  heading: "Event Resources",
  intro: "Venues, planners, photographers and other vendors DJ Miss Haze works with, city by city.",
  hero,
  cardCta: "See Vendors",
  // Each city as an image block. Chicago and Dallas use the homepage's location
  // tiles. Denver's tile is the same log cabin setup as the Event Rentals block
  // further down this page, so Denver shows its resource page's hero instead.
  cards: [
    {
      title: "Chicago",
      href: "/event-resources/chicago",
      text: "Venues in the city, the suburbs and across Illinois, plus planners, photographers, videographers, hair and makeup and more.",
      image: {
        src: "/assets/Chicagoland-DJ-Services.webp",
        width: 1320,
        height: 1759,
        position: "50% 30%",
      },
    },
    {
      title: "Dallas-Fort Worth",
      href: "/event-resources/dallas-fort-worth",
      text: "Venues in Dallas, Fort Worth and North Texas, plus photographers and more.",
      image: {
        src: "/assets/Dallas-DJ-Services-1600w.webp",
        width: 1600,
        height: 1744,
        position: "50% 60%",
      },
    },
    {
      title: "Denver",
      href: "/event-resources/denver",
      text: "Venues in Denver, the mountains, Estes Park and Northern Colorado, plus planners, photographers, videographers and more.",
      image: {
        src: "/assets/Estes-Park-Resort-Wedding-DJ-Miss-Haze-BCy6iA_P-1600w.webp",
        width: 1600,
        height: 1067,
        position: "40% 50%",
      },
    },
  ] satisfies LinkCard[],
  // Closing CTA band, same wording as the city pages' closing CTA.
  inquiry: {
    heading: "Ready to",
    highlight: "Party?",
    text: "Secure your date now for 2026 - 2028",
  } satisfies InquiryCopy,
};
