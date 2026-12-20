import { Globe, MapPin } from "lucide-react";
import { CITY_HUB_PAGES } from "@shared/seo";
import { Navbar } from "@/components/Navbar";
import { FooterCTA } from "@/components/FooterCTA";
import { CityHero } from "@/components/CityHero";
import { AboutSection, AlsoServing, MantraSection, StarTicker } from "@/components/EventSections";
import { CtaBand, PlanningLinks, SectionHeading } from "@/components/PageSections";
import { GoogleReviews } from "@/components/GoogleReviews";
import { VibeReel } from "@/components/VibeReel";
import { GalleryPreview } from "@/components/GalleryPreview";
import { FAQ } from "@/components/FAQ";
import { useTheme } from "@/context/ThemeContext";
import { useEventContent, layoutToEventType } from "@/hooks/use-event-content";
import { useSiteImages } from "@/hooks/use-site-images";
import { usePageTitle } from "@/hooks/use-page-title";
import { getPlanningLinks } from "@/content/planning-links";
import { destinationContent as content, type DestinationListSection } from "@/content/destination";

// /destination-dj. The U.S. destinations, How It Works and Photos sections are
// empty slots in client/src/content/destination.ts; each one renders only once
// it has content. The reviews, reel, Mantra, gallery and About follow the
// visitor's event type, as on the event pages.

// Same About photo fallback as the event pages (Home.tsx).
const DEFAULT_ABOUT_IMAGE = "/assets/corporate-events-wide-B-d8CPwl-3168w.webp";

function DestinationList({
  section,
  icon: Icon,
}: {
  section: DestinationListSection;
  icon: typeof MapPin;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8">
      <h2 className="flex items-center gap-2.5 text-xl md:text-2xl font-black font-display uppercase tracking-tighter">
        <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
        {section.heading}
      </h2>
      {section.intro && <p className="mt-3 text-muted-foreground leading-relaxed">{section.intro}</p>}
      {section.items.length > 0 && (
        <ul className="mt-4 divide-y divide-white/5">
          {section.items.map((item) => (
            <li key={`${item.name}-${item.detail ?? ""}`} className="py-2 text-white/90">
              {item.name}
              {item.detail && <span className="text-muted-foreground">, {item.detail}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Destination() {
  usePageTitle("/destination-dj");
  const { layout } = useTheme();
  const { content: eventContent } = useEventContent(layoutToEventType(layout));
  const { getImage } = useSiteImages();

  const lists = [
    { section: content.usDestinations, icon: MapPin },
    { section: content.international, icon: Globe },
  ].filter(({ section }) => section.items.length > 0 || section.intro);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden pt-14">
      <Navbar />

      <CityHero
        image={content.heroImage.src}
        imageAlt={content.heroImage.alt}
        imagePosition={content.heroImage.position}
        label={content.heading}
        badge={content.heroBadge}
        tagline={content.intro}
        overlay="dark"
        textShadow
      />

      <StarTicker items={eventContent.ticker.items} />

      {/* Body text under the hero (same paragraph style as the city intros),
          then the destination lists that have content. */}
      <section className="container mx-auto px-4 py-10 md:py-16">
        <div className={`mx-auto space-y-8 ${lists.length > 1 ? "max-w-5xl" : "max-w-3xl"}`}>
          <p className="text-lg text-muted-foreground leading-relaxed">{content.body}</p>
          {lists.length > 0 && (
            <div className={`grid grid-cols-1 gap-4 md:gap-6 ${lists.length > 1 ? "md:grid-cols-2" : ""}`}>
              {lists.map(({ section, icon }) => (
                <DestinationList key={section.heading} section={section} icon={icon} />
              ))}
            </div>
          )}
        </div>
      </section>

      {content.howItWorks.steps.length > 0 && (
        <section className="container mx-auto px-4 py-8 md:py-12">
          <SectionHeading heading={content.howItWorks.heading} text={content.howItWorks.intro || undefined} />
          <ol className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {content.howItWorks.steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <span className="text-xs font-black font-display uppercase tracking-widest text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-lg font-bold font-display uppercase tracking-tight">{step.title}</h3>
                <p className="mt-2 text-sm md:text-base text-muted-foreground leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {content.photos.images.length > 0 && (
        <section className="container mx-auto px-4 py-8 md:py-12">
          <SectionHeading heading={content.photos.heading} />
          <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {content.photos.images.map((image) => (
              <img
                key={image.src}
                src={image.src}
                alt={image.alt}
                className="aspect-square w-full rounded-2xl border border-white/10 object-cover"
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
        </section>
      )}

      <section id="reviews" className="container mx-auto px-4 py-8 md:py-16">
        <GoogleReviews />
      </section>

      <section className="container mx-auto px-4 py-8 md:py-16">
        <VibeReel />
      </section>

      <MantraSection mantra={eventContent.mantra} />

      <section id="gallery" className="container mx-auto px-4 py-8 md:py-16">
        <GalleryPreview />
      </section>

      {/* Short FAQ, with FAQPage JSON-LD like the other FAQ blocks. */}
      <section id="faq" className="container mx-auto px-4 py-8 md:py-16">
        <FAQ content={content.faq} emitSchema />
      </section>

      <AboutSection about={eventContent.about} image={getImage("about_photo") || DEFAULT_ABOUT_IMAGE} />

      <AlsoServing pages={CITY_HUB_PAGES} />

      <PlanningLinks copy={getPlanningLinks()} />

      <CtaBand copy={content.inquiry} />

      <FooterCTA />

      {/* Bottom spacing clears the fixed FooterCTA bar */}
      <div className="h-16 md:h-24" />
    </div>
  );
}
