import { Link } from "wouter";
import { ArrowLeft, ArrowRight, ExternalLink, Speaker } from "lucide-react";
import { RESOURCE_LINK_PAGES, getLocationForCity } from "@shared/seo";
import { Navbar } from "@/components/Navbar";
import { FooterCTA } from "@/components/FooterCTA";
import { CityHero } from "@/components/CityHero";
import { StarTicker, AlsoServing } from "@/components/EventSections";
import { Breadcrumbs, CtaBand } from "@/components/PageSections";
import { EditorialFeature } from "@/components/HomeShowcase";
import { LocationContact } from "@/components/LocationContact";
import { GoogleReviews } from "@/components/GoogleReviews";
import { VibeReel } from "@/components/VibeReel";
import { useTheme } from "@/context/ThemeContext";
import { useCityContent, useEventContent, layoutToEventType } from "@/hooks/use-event-content";
import { usePageTitle } from "@/hooks/use-page-title";
import { useReveal } from "@/hooks/use-reveal";
import { homeContent } from "@/content/home";
import type { CityResourcesContent, ResourceGroup, ResourceItem } from "@/content/types";

// Shared template for /event-resources/<city>. The copy comes from
// client/src/content/event-resources/<city>.ts; the title, description and
// breadcrumb trail (visible + BreadcrumbList schema) from shared/seo.ts. The
// sections are the ones the city pages use: the hub hero with the booking
// form, the ticker, the city's reviews and contact card, the reel, the
// homepage's Event Rentals block, Also Serving and the closing CTA band.

function ResourceEntry({ item }: { item: ResourceItem }) {
  const detail = item.detail ? <span className="text-muted-foreground">, {item.detail}</span> : null;

  if (!item.url) {
    return (
      <li className="py-2 text-sm md:text-base text-white/90">
        {item.name}
        {detail}
      </li>
    );
  }

  return (
    <li className="py-2 text-sm md:text-base">
      <a
        href={item.url}
        target="_blank"
        rel="noopener"
        className="group inline-flex items-baseline gap-1.5 font-bold text-white hover:text-primary transition-colors"
      >
        <span className="underline decoration-white/20 underline-offset-4 group-hover:decoration-primary">
          {item.name}
        </span>
        <ExternalLink className="w-3 h-3 shrink-0 self-center text-primary" aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
      {detail}
    </li>
  );
}

/** Section heading with the copper accent line, as on the city pages' local copy. */
function AccentHeading({ heading, id }: { heading: string; id?: string }) {
  return (
    <div>
      <h2 id={id} className="text-2xl md:text-4xl font-black font-display mb-2 uppercase">
        {heading}
      </h2>
      <div className="h-1 w-24 bg-primary rounded-full" />
    </div>
  );
}

/**
 * One block of resource groups (venues or vendors) under its heading. Groups
 * flow into columns (masonry-style) so long and short lists pack evenly;
 * reading order runs down each column, matching the DOM.
 */
function ResourceGroups({ heading, groups }: { heading: string; groups: ResourceGroup[] }) {
  const ref = useReveal<HTMLElement>();
  if (groups.length === 0) return null;
  const headingId = `resources-${heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <section ref={ref} className="container mx-auto px-4 py-10 md:py-16" aria-labelledby={headingId}>
      <div className="max-w-6xl mx-auto space-y-8">
        <AccentHeading heading={heading} id={headingId} />
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 md:gap-6">
          {groups.map((group) => (
            <div
              key={group.heading}
              data-reveal
              className="mb-4 md:mb-6 break-inside-avoid rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <h3 className="text-xs font-black font-display uppercase tracking-widest text-primary mb-2">
                {group.heading}
              </h3>
              <ul className="divide-y divide-white/5">
                {group.items.map((item) => (
                  <ResourceEntry key={`${item.name}-${item.detail ?? ""}`} item={item} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function CityResources({ content }: { content: CityResourcesContent }) {
  usePageTitle(content.path);
  const { layout } = useTheme();
  const { content: eventContent } = useEventContent(layoutToEventType(layout));
  const hub = useCityContent(content.city, "hub");

  // Section labels on these pages use a plain hyphen ("Dallas-Fort Worth"), like the page itself.
  const reviews = hub.reviews && { ...hub.reviews, title: hub.reviews.title.replace(/\u2013/g, "-") };

  // The groups split under the two criteria labels: every "Venues ..." group, then the rest.
  const [venuesLabel, vendorsLabel] = content.criteria.map((list) => list.label);
  const venueGroups = content.groups.filter((group) => group.heading.startsWith("Venues"));
  const vendorGroups = content.groups.filter((group) => !group.heading.startsWith("Venues"));

  // The other two cities' resource pages (the overview has no breadcrumb city).
  const otherCityPages = RESOURCE_LINK_PAGES.filter(
    (page) => page.breadcrumbs && page.path !== content.path,
  );

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden pt-14">
      <Navbar />

      <CityHero
        image={content.hero.image.src}
        imageAlt={content.hero.image.alt}
        imagePosition={content.hero.image.position}
        label={content.heading}
        badge={content.hero.badge}
        tagline={content.intro}
        defaultLocation={content.city}
        overlay="dark"
        textShadow
      />

      <StarTicker items={eventContent.ticker.items} />

      {/* Breadcrumbs, the intro note and the criteria for the list: side by
          side on desktop, stacked on mobile. The criteria labels are not
          headings, so the page outline stays H1, then Venues and Vendors. */}
      <section className="container mx-auto px-4 py-10 md:py-16">
        <div className="max-w-4xl mx-auto space-y-6">
          <Breadcrumbs path={content.path} align="start" />
          <p className="text-lg text-muted-foreground leading-relaxed">{content.introNote}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {content.criteria.map((list) => {
              const labelId = `criteria-${list.label.toLowerCase()}`;
              return (
                <div key={list.label} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <p id={labelId} className="text-xs font-black font-display uppercase tracking-widest text-primary mb-2">
                    {list.label}
                  </p>
                  <ul aria-labelledby={labelId} className="divide-y divide-white/5">
                    {list.items.map((item) => (
                      <li key={item} className="py-2 text-sm md:text-base text-white/90">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ResourceGroups heading={venuesLabel} groups={venueGroups} />

      <CtaBand copy={content.planningCta} testId="link-inquire-now-planning" />

      <ResourceGroups heading={vendorsLabel} groups={vendorGroups} />

      {content.localTips && (
        <section className="container mx-auto px-4 pb-10 md:pb-16">
          <div className="max-w-4xl mx-auto rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-xs font-black font-display uppercase tracking-widest text-primary mb-2">
              {content.localTips.heading}
            </h2>
            <ul className="divide-y divide-white/5">
              {content.localTips.items.map((tip) => (
                <li key={tip} className="py-2 text-sm md:text-base text-white/90">
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <LocationContact location={getLocationForCity(content.city)} />

      <section id="reviews" className="container mx-auto px-4 py-8 md:py-16">
        <GoogleReviews content={reviews} />
      </section>

      <section className="container mx-auto px-4 py-8 md:py-16">
        <VibeReel />
      </section>

      <div className="container mx-auto px-4 py-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <EditorialFeature copy={homeContent.rentals} icon={Speaker} imageSide="left" testId="link-resources-rentals" />
        </div>
      </div>

      <section className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href={content.overviewLink.href}
            className="group flex items-center gap-4 p-5 rounded-2xl border border-white/10 bg-white/5 hover:border-primary/30 transition-colors"
            data-testid="link-resources-overview"
          >
            <ArrowLeft className="w-4 h-4 text-primary shrink-0 transition-transform group-hover:-translate-x-1" />
            <span className="text-base md:text-lg font-bold font-display uppercase text-white group-hover:text-primary transition-colors">
              {content.overviewLink.label}
            </span>
          </Link>
          <Link
            href={content.djPageLink.href}
            className="group flex items-center justify-between gap-4 p-5 rounded-2xl border border-white/10 bg-white/5 hover:border-primary/30 transition-colors"
            data-testid="link-resources-dj-page"
          >
            <span className="text-base md:text-lg font-bold font-display uppercase text-white group-hover:text-primary transition-colors">
              {content.djPageLink.label}
            </span>
            <ArrowRight className="w-4 h-4 text-primary shrink-0 transition-transform group-hover:translate-x-1" />
          </Link>
          {content.serviceLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex items-center justify-between gap-4 p-5 rounded-2xl border border-white/10 bg-white/5 hover:border-primary/30 transition-colors"
              data-testid={`link-resources-service-${link.href.slice(1)}`}
            >
              <span className="text-base md:text-lg font-bold font-display uppercase text-white group-hover:text-primary transition-colors">
                {link.label}
              </span>
              <ArrowRight className="w-4 h-4 text-primary shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>

      <AlsoServing pages={otherCityPages} />

      <CtaBand copy={content.inquiry} />

      <FooterCTA />

      {/* Bottom spacing clears the fixed FooterCTA bar */}
      <div className="h-16 md:h-24" />
    </div>
  );
}
