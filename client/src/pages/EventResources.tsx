import { MapPin, Speaker } from "lucide-react";
import { CITY_HUB_PAGES } from "@shared/seo";
import { Navbar } from "@/components/Navbar";
import { FooterCTA } from "@/components/FooterCTA";
import { CityHero } from "@/components/CityHero";
import { AlsoServing, StarTicker } from "@/components/EventSections";
import { CtaBand } from "@/components/PageSections";
import { EditorialFeature } from "@/components/HomeShowcase";
import { GoogleReviews } from "@/components/GoogleReviews";
import { GalleryPreview } from "@/components/GalleryPreview";
import { useTheme } from "@/context/ThemeContext";
import { useEventContent, layoutToEventType } from "@/hooks/use-event-content";
import { usePageTitle } from "@/hooks/use-page-title";
import { eventResourcesContent as content } from "@/content/event-resources";
import { homeContent } from "@/content/home";

// /event-resources. The three cities are the homepage's image blocks (photo on
// one side, heading and button on the other), alternating sides.

export default function EventResources() {
  usePageTitle("/event-resources");
  const { layout } = useTheme();
  const { content: eventContent } = useEventContent(layoutToEventType(layout));
  // The wedding reviews name venues on these lists (LUXBAR, NYLO Plano, Estes
  // Park Resort, Deer Creek Mountain Camp), so they show whatever the event type.
  const { content: weddingContent } = useEventContent("wedding");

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
        overlay="dark"
        textShadow
      />

      <StarTicker items={eventContent.ticker.items} />

      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="mx-auto max-w-6xl space-y-6 md:space-y-8">
          {content.cards.map((card, index) => (
            <EditorialFeature
              key={card.href}
              copy={{ heading: card.title, text: card.text, cta: content.cardCta, href: card.href, image: card.image }}
              icon={MapPin}
              imageSide={index % 2 === 0 ? "left" : "right"}
              testId={`link-resources-${card.href.split("/").pop()}`}
            />
          ))}
        </div>
      </div>

      <section id="reviews" className="container mx-auto px-4 py-8 md:py-16">
        <GoogleReviews content={weddingContent.reviews} />
      </section>

      <section id="gallery" className="container mx-auto px-4 py-8 md:py-16">
        <GalleryPreview />
      </section>

      <div className="container mx-auto px-4 py-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <EditorialFeature copy={homeContent.rentals} icon={Speaker} imageSide="left" testId="link-resources-rentals" />
        </div>
      </div>

      <AlsoServing pages={CITY_HUB_PAGES} />

      <CtaBand copy={content.inquiry} />

      <FooterCTA />

      {/* Bottom spacing clears the fixed FooterCTA bar */}
      <div className="h-16 md:h-24" />
    </div>
  );
}
