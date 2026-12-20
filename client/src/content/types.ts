// Shapes for the page copy in client/src/content. Components only read these
// files, so wording can be swapped here without touching any layout code.

/**
 * A photo from client/public/assets. width/height are the file's real pixel
 * size (they reserve space so nothing shifts while it loads). `position` is the
 * CSS object-position used when the photo is cropped to fit, e.g. "50% 30%".
 */
export interface Photo {
  src: string;
  width: number;
  height: number;
  position?: string;
  /** Only for photos that carry meaning on their own. Photos behind link text are decorative and get alt="". */
  alt?: string;
}

/** A card or tile that links to another page. */
export interface LinkCard {
  title: string;
  text: string;
  href: string;
  /** Background photo for image-led tiles (homepage locations). */
  image?: Photo;
}

/** A teaser block: heading, one line of copy and a link. */
export interface TeaserCopy {
  heading: string;
  text: string;
  cta: string;
  href: string;
  /** Photo beside the text in the homepage's editorial blocks. */
  image?: Photo;
}

/** The booking form section at the bottom of a page (same copy as the city pages' closing CTA). */
export interface InquiryCopy {
  heading: string;
  /** Rendered in the accent color after the heading, e.g. "Party?". */
  highlight: string;
  text: string;
}

/**
 * Hero of a content page: the city hub hero (DJ MISS HAZE lettering, copper
 * label, location badge, tagline, booking form). The label and tagline are the
 * page's own heading and intro; this adds the photo and the badge.
 */
export interface HeroCopy {
  /** Photo in client/public/assets. `position` is the CSS object-position, e.g. "50% 30%". */
  image: { src: string; alt: string; position?: string };
  /** Location badge, shown in caps, e.g. "Chicago, IL". */
  badge: string;
}

/** An optional image. Leave `image` undefined until a photo is ready. */
export interface ImageSlot {
  src: string;
  alt: string;
}

/** One vendor or venue on a city resource page. */
export interface ResourceItem {
  name: string;
  /** Shown after the name, e.g. the town ("Oak Brook") or the service ("violinist"). */
  detail?: string;
  /** External website. Items with a url are linked (opens in a new tab). */
  url?: string;
}

export interface ResourceGroup {
  heading: string;
  items: ResourceItem[];
}

/** Copy for one city resource page (/event-resources/<city>). */
export interface CityResourcesContent {
  /** Route of this page. SEO title, description and breadcrumbs live in shared/seo.ts. */
  path: string;
  /** City slug: presets the booking form and picks the city's reviews and contact card. */
  city: "chicago" | "dallas" | "denver";
  hero: HeroCopy;
  heading: string;
  intro: string;
  /** Second intro paragraph under `intro`, in the same style. */
  introNote: string;
  /** Labeled lists shown as cards right after `introNote`, before the groups. */
  criteria: { label: string; items: string[] }[];
  groups: ResourceGroup[];
  /** Optional card of local tips shown after the groups, before the links. */
  localTips?: { heading: string; items: string[] };
  /** Links at the end of the page. */
  overviewLink: { label: string; href: string };
  djPageLink: { label: string; href: string };
  /** This city's wedding and corporate DJ pages, shown after djPageLink in the same style. */
  serviceLinks: { label: string; href: string }[];
  /** CTA band between the venues and the vendors, e.g. "Planning an event in" + "Chicago?". */
  planningCta: { heading: string; highlight: string };
  /** Closing CTA band, same wording as the city pages' closing CTA. */
  inquiry: InquiryCopy;
}
