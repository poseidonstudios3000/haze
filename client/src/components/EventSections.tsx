import { Link } from "wouter";
import { getSeoPageLabel, type SeoPage } from "@shared/seo";
import type { AboutContent, MantraContent } from "@/hooks/use-event-content";

// Sections of the event and city+service pages (Home.tsx), shared with the
// resource, destination and rentals pages so every page renders them the same
// way. Copy comes in as props; nothing here hard-codes wording.

/**
 * Copper band under the hero, scrolling endlessly. Items render in
 * alphabetical order with a single gradient star evenly spaced between
 * each one, so the five homepage words carry five stars per pass.
 */
export function StarTicker({ items }: { items: string[] }) {
  const sorted = items
    .map((item) => item.replace(/&/g, " ").replace(/-/g, " ").replace(/\s+/g, " ").trim())
    .sort((a, b) => a.localeCompare(b));
  const tickerContent = sorted.map((item, j) => (
    <span key={j} className="shrink-0 flex items-center">
      {item}
      <span className="text-star-gradient mx-6 md:mx-8" aria-hidden="true">★</span>
    </span>
  ));
  return (
    <div className="w-full bg-primary py-2 overflow-hidden whitespace-nowrap relative z-30 shadow-lg shadow-primary/20">
      <div className="flex">
        <div className="flex shrink-0 animate-marquee">
          <div className="flex items-center text-black font-black font-display text-sm md:text-base uppercase shrink-0">
            {tickerContent}
          </div>
        </div>
        <div className="flex shrink-0 animate-marquee" aria-hidden="true">
          <div className="flex items-center text-black font-black font-display text-sm md:text-base uppercase shrink-0">
            {tickerContent}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Mantra: big copper quote on the left, subtitle and two paragraphs on the right. */
export function MantraSection({ mantra }: { mantra: MantraContent }) {
  return (
    <section id="mantra" className="container mx-auto px-4 py-16 md:py-24 border-y border-white/5 bg-white/2">
      <div className="max-w-5xl mx-auto space-y-12">
        <div>
          <h2 className="text-2xl md:text-4xl font-black font-display mb-4 uppercase">{mantra.title}</h2>
          <div className="h-1 w-24 bg-primary rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          <div className="md:col-span-1">
            <p className="text-3xl md:text-5xl font-black italic leading-tight text-primary uppercase tracking-tighter">
              {mantra.quote}
            </p>
          </div>
          <div className="md:col-span-2 space-y-8">
            <p className="text-xl md:text-2xl font-bold text-white leading-relaxed">
              {mantra.subtitle}
            </p>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                {mantra.paragraph1}
              </p>
              <p>
                {mantra.paragraph2}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** About: bio on the left, a grayscale portrait that turns to color on hover on the right. */
export function AboutSection({ about, image }: { about: AboutContent; image: string }) {
  return (
    <section id="about" className="container mx-auto px-4 py-16 md:py-24 border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl md:text-4xl font-black font-display mb-2 uppercase">{about.title}</h2>
            <div className="h-1 w-24 bg-primary rounded-full" />
          </div>
          <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
            <p>
              {about.paragraph1}
            </p>
            <p>
              {about.paragraph2}
            </p>
            <p>
              {about.paragraph3}
            </p>
            <p className="font-bold text-white uppercase tracking-widest text-sm">
              {about.footer}
            </p>
          </div>
        </div>
        <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl">
          <img
            src={image}
            alt="DJ Miss Haze biography"
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        </div>
      </div>
    </section>
  );
}

/** "Also Serving": small copper label and pill links to sister pages. Renders nothing without pages. */
export function AlsoServing({ pages }: { pages: SeoPage[] }) {
  if (pages.length === 0) return null;

  return (
    <section className="container mx-auto px-4 py-8 md:py-12">
      <div className="max-w-3xl mx-auto text-center space-y-5">
        <h2 className="text-xs font-black font-display uppercase tracking-widest text-primary">
          Also Serving
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {pages.map((page) => (
            <Link
              key={page.path}
              href={page.path}
              className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm font-bold text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors"
              data-testid={`link-also-serving-${page.path.slice(1).replace(/\//g, "-")}`}
            >
              {getSeoPageLabel(page)}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
