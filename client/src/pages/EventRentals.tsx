import { useEffect } from "react";
import { BookOpen, Camera, CloudFog, MapPin, Mic, Package, Phone, Rotate3d, Sparkles, Speaker } from "lucide-react";
import { CITY_HUB_PAGES } from "@shared/seo";
import { Navbar } from "@/components/Navbar";
import { FooterCTA } from "@/components/FooterCTA";
import { EventHero } from "@/components/EventHero";
import { HeroPhoto } from "@/components/HeroPhoto";
import { AlsoServing, StarTicker } from "@/components/EventSections";
import { CtaBand } from "@/components/PageSections";
import { EditorialFeature } from "@/components/HomeShowcase";
import { EquipmentIncluded } from "@/components/EquipmentIncluded";
import { VibeReel } from "@/components/VibeReel";
import { GoogleReviews } from "@/components/GoogleReviews";
import { GalleryPreview } from "@/components/GalleryPreview";
import { useTheme } from "@/context/ThemeContext";
import { useEventContent, layoutToEventType } from "@/hooks/use-event-content";
import { useReveal } from "@/hooks/use-reveal";
import { eventRentalsContent as content, type RentalItem } from "@/content/event-rentals";
import { homeContent } from "@/content/home";
import { cn } from "@/lib/utils";

// /event-rentals: styled to match the event pages (wedding/corporate/
// private/other) — the same EventHero photo band with the form below the
// photo, the same section order and typography (ticker, reviews,
// Production Included, reel, gallery), the homepage's Event Resources
// block and the closing CTA band. Rentals is a neutral page, so it uses
// the wedding copper accent like the other neutral pages.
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
const CARD_BASE = "scroll-mt-20 flex flex-col rounded-2xl border border-white/5 bg-zinc-900/50";

function RentalCard({ item }: { item: RentalItem }) {
  const Icon = RENTAL_ICONS[item.id] ?? Package;
  const title = (
    <h3 className="text-lg font-black font-display text-primary uppercase">{item.title}</h3>
  );
  const text = item.text ? (
    <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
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
  const { layout, setLayout } = useTheme();
  const { content: eventContent } = useEventContent(layoutToEventType(layout));
  const cardsRef = useReveal<HTMLElement>();

  // Neutral page: pin the wedding copper accent so the page does not pick
  // up whichever event page the visitor came from.
  useEffect(() => {
    if (layout !== "wedding") setLayout("wedding");
  }, [layout, setLayout]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden pt-14">
      <Navbar />

      <EventHero
        accent="wedding"
        backgroundColor="rgb(140,143,124)"
        photo={
          <HeroPhoto
            src={content.hero.image.src}
            alt={content.hero.image.alt}
            className="absolute z-[2] inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
          />
        }
      >
        {/* The page's single h1, same small tracking style as the event pages. */}
        <h1 className="text-[10px] sm:text-xs md:text-sm lg:text-base font-bold text-primary uppercase tracking-[0.12em] sm:tracking-[0.15em] md:tracking-[0.2em] mb-1">
          {content.heading}
        </h1>

        <p className="text-xs sm:text-sm md:text-base text-white/80 italic mb-2">
          {content.intro}
        </p>

        <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 md:gap-3 text-[8px] sm:text-[10px] md:text-xs lg:text-sm font-bold text-white/80 uppercase tracking-wider md:tracking-widest mb-2 sm:mb-3">
          {["Chicago", "Dallas-Fort Worth", "Denver"].map((location) => (
            <span key={location} className="flex items-center gap-1 sm:gap-1.5">
              <MapPin className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5 text-primary" />
              <span>{location}</span>
            </span>
          ))}
        </div>
      </EventHero>

      <StarTicker items={eventContent.ticker.items} />

      {/* Rental cards, in the event pages' section style: black uppercase
          heading, accent rule, lead paragraph, zinc cards. */}
      <section ref={cardsRef} className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-5xl mx-auto space-y-12">
          <div>
            <h2 className="text-2xl md:text-4xl font-black font-display mb-4 uppercase">Available Add-ons and Rentals</h2>
            <div className="h-1 w-24 bg-primary rounded-full" />
          </div>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl">
            {content.introNote}
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {content.items.map((item) => (
              <RentalCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="container mx-auto px-4 py-8 md:py-16">
        <GoogleReviews />
      </section>

      <EquipmentIncluded />

      <section className="container mx-auto px-4 py-8 md:py-16">
        <VibeReel />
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
