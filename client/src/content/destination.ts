import type { ImageSlot, InquiryCopy, Photo } from "./types";
import type { FAQContent } from "@/hooks/use-event-content";

// /destination-dj copy. SEO title and description live in shared/seo.ts.
//
// EMPTY SLOTS for Yasmin: usDestinations, howItWorks and photos. Each section
// stays hidden on the page until it has content (a list shows once it has an
// intro line or at least one item), so the page can ship with any of them
// still empty.

export interface DestinationListSection {
  heading: string;
  /** Optional line under the heading. */
  intro: string;
  /** e.g. { name: "Napa Valley", detail: "California" } */
  items: { name: string; detail?: string }[];
}

export interface DestinationContent {
  heading: string;
  intro: string;
  /** Full-width photo behind the H1 (existing file in client/public/assets). */
  heroImage: Photo & { alt: string };
  /** Location badge in the hero, shown in caps. */
  heroBadge: string;
  /** Paragraph under the hero. */
  body: string;
  usDestinations: DestinationListSection;
  international: DestinationListSection;
  howItWorks: {
    heading: string;
    intro: string;
    /** In order, e.g. { title: "Inquire", text: "Send your date and destination." } */
    steps: { title: string; text: string }[];
  };
  photos: {
    heading: string;
    images: ImageSlot[];
  };
  /** Short FAQ before the closing CTA. Rendered with the site's FAQ component, including FAQPage JSON-LD. */
  faq: FAQContent;
  inquiry: InquiryCopy;
}

export const destinationContent: DestinationContent = {
  heading: "Destination DJ & MC",
  intro:
    "With 42 countries visited, DJ sets in almost half of them, and a passport ready to go anytime, DJ Miss Haze is well versed in travel logistics for weddings, corporate events and private events around the world.",

  // Beach photo chosen for the destination page, pre-cropped to the
  // upper-body portion so her face stays above the hero lettering.
  heroImage: {
    src: "/assets/Destination-DJ-Miss-Haze-Beach-Hero.svg",
    width: 1206,
    height: 600,
    position: "42% 50%",
    alt: "DJ Miss Haze on a beach beside turquoise water and coastal rocks",
  },
  // Wording from the page's own description ("across the U.S. and abroad").
  heroBadge: "Across the U.S. and abroad",

  body:
    "Getting married or hosting an event outside Illinois, Colorado or North Texas? DJ Miss Haze travels for weddings, corporate events and private celebrations. Same live mixing, same MC work, same planning process as at home. Share your date and location in the inquiry form to check availability.",

  // EMPTY SLOT: U.S. destinations. Add items to show the section.
  usDestinations: {
    heading: "U.S. Destinations",
    intro: "",
    items: [],
  },

  // International: the countries from the homepage's Destination tile, word for word.
  // Add items to list single destinations under this line.
  international: {
    heading: "International",
    intro: "Canada, France, Germany, Greece, Italy, Netherlands, Spain, Switzerland and beyond",
    items: [],
  },

  // EMPTY SLOT: how booking a destination event works. Add steps to show the section.
  howItWorks: {
    heading: "How It Works",
    intro: "",
    steps: [],
  },

  // EMPTY SLOT: photos. Add { src, alt } entries (files in client/public/assets) to show the section.
  photos: {
    heading: "Photos",
    images: [],
  },

  faq: {
    // Same section title as every other FAQ block on the site (not new copy).
    title: "FREQUENTLY ASKED",
    items: [
      {
        question: "Do you travel outside Illinois, Colorado and North Texas?",
        answer:
          "Yes. DJ Miss Haze travels for weddings, corporate events and private celebrations. Send your date and location through the inquiry form to check availability.",
      },
      {
        question: "Can you work with my planner and venue?",
        answer: "Yes. DJ Miss Haze works with your planner and venue team on timing, setup and the run of show.",
      },
    ],
  },

  // Closing booking form, same wording as the city pages' closing CTA.
  inquiry: {
    heading: "Ready to",
    highlight: "Party?",
    text: "Secure your date now for 2026 - 2028",
  },
};
