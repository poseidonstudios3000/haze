import { BookOpen, Camera, CloudFog, Mic, Package, Phone, Rotate3d, Sparkles, Speaker } from "lucide-react";
import { CITY_HUB_PAGES } from "@shared/seo";
import { Navbar } from "@/components/Navbar";
import { FooterCTA } from "@/components/FooterCTA";
import { CityHero } from "@/components/CityHero";
import { AlsoServing, StarTicker } from "@/components/EventSections";
import { CtaBand } from "@/components/PageSections";
import { EditorialFeature } from "@/components/HomeShowcase";
import { EquipmentIncluded } from "@/components/EquipmentIncluded";
import { VibeReel } from "@/components/VibeReel";
import { GoogleReviews } from "@/components/GoogleReviews";
import { GalleryPreview } from "@/components/GalleryPreview";
import { useTheme } from "@/context/ThemeContext";
import { useEventContent, layoutToEventType } from "@/hooks/use-event-content";
import { usePageTitle } from "@/hooks/use-page-title";
import { useReveal } from "@/hooks/use-reveal";
import { eventRentalsContent as content, type RentalItem } from "@/content/event-rentals";
import { homeContent } from "@/content/home";
import { cn } from "@/lib/utils";

// /event-rentals: the hub hero with the booking form, the rental cards, then
// the sections the event pages use (Production Included, reel, reviews,
// gallery), the homepage's Event Resources block and the closing CTA band.
// Each item has an optional photo (client/src/content/event-rentals.ts).
// Without one the card is compact: icon, title and text, no empty image area.
// With one it shows the photo on top. Cards sit in a centered flex-wrap row,
// so a short last row is centered instead of hanging on the left.

const RENTAL_ICONS: Record<string, typeof Speaker> = {
  "sound-systems": Speaker,
  microphones: Mic,
  "audio-guestbook": Phone,
  "360-photo-booth": Rotate3d,
  "classic-photo-booth": Camera,
  "photo-booth-add-ons": Sparkles,
  "co2-cannons": CloudFog,
};

// Column widths for the wrap row (1, 2, 3, then 4 columns). Each width takes
// off its share of the row gap: gap-4 (1rem) below md, gap-6 (1.5rem) from md.
const CARD_WIDTH =
  "w-full sm:w-[calc((100%-1rem)/2)] md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] xl:w-[calc((100%-4.5rem)/4)]";
const CARD_BASE = "scroll-mt-20 flex flex-col rounded-2xl border border-white/10 bg-white/5";

function RentalCard({ item }: { item: RentalItem }) {
  const Icon = RENTAL_ICONS[item.id] ?? Package;
  const title = (
    <h2 className="text-lg md:text-xl font-bold font-display uppercase tracking-tight">{item.title}</h2>
  );
  const text = item.text ? (
    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{item.text}</p>
  ) : null;

  if (item.image) {
    return (
      <article id={item.id} data-reveal className={cn(CARD_BASE, CARD_WIDTH, "overflow-hidden")} data-testid={`card-rental-${item.id}`}>
        <div className="relative aspect-[4/3] overflow-hidden border-b border-white/10 bg-zinc-900/60">
          <img
            src={item.image.src}
            alt={item.image.alt}
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="flex flex-1 flex-col gap-2 p-6">
          {title}
          {text}
        </div>
      </article>
    );
  }

  // Compact card: icon beside the title on phones, above it once cards sit in columns.
  return (
    <article
      id={item.id}
      data-reveal
      className={cn(CARD_BASE, CARD_WIDTH, "gap-3 p-6 sm:gap-2")}
      data-testid={`card-rental-${item.id}`}
    >
      <div className="flex items-center gap-4 sm:flex-col sm:items-start">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-black/40">
          <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
        </span>
        {title}
      </div>
      {text}
    </article>
  );
}

export default function EventRentals() {
  usePageTitle("/event-rentals");
  const { layout } = useTheme();
  const { content: eventContent } = useEventContent(layoutToEventType(layout));
  const cardsRef = useReveal<HTMLElement>();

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

      {/* Intro note (same paragraph style as the city intros), then the cards. */}
      <section className="container mx-auto px-4 pt-10 md:pt-16 pb-4">
        <div className="max-w-3xl mx-auto">
          <p className="text-lg text-muted-foreground leading-relaxed">{content.introNote}</p>
        </div>
      </section>

      <section ref={cardsRef} className="container mx-auto px-4 pt-6 pb-10 md:pb-16">
        <div className="max-w-6xl xl:max-w-7xl mx-auto flex flex-wrap justify-center gap-4 md:gap-6">
          {content.items.map((item) => (
            <RentalCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <EquipmentIncluded />

      <section className="container mx-auto px-4 py-8 md:py-16">
        <VibeReel />
      </section>

      <section id="reviews" className="container mx-auto px-4 py-8 md:py-16">
        <GoogleReviews />
      </section>

      <section id="gallery" className="container mx-auto px-4 py-8 md:py-16">
        <GalleryPreview />
      </section>

      <div className="container mx-auto px-4 py-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <EditorialFeature copy={homeContent.resources} icon={BookOpen} imageSide="right" testId="link-rentals-resources" />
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
