import { Camera, CloudFog, Mic, Package, Phone, Rotate3d, Sparkles, Speaker } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FooterCTA } from "@/components/FooterCTA";
import { InquirySection, PageHeader } from "@/components/PageSections";
import { usePageTitle } from "@/hooks/use-page-title";
import { eventRentalsContent as content, type RentalItem } from "@/content/event-rentals";
import { cn } from "@/lib/utils";

// /event-rentals. Each item has an optional photo (client/src/content/event-rentals.ts).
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
      <article id={item.id} className={cn(CARD_BASE, CARD_WIDTH, "overflow-hidden")} data-testid={`card-rental-${item.id}`}>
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

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden pt-14">
      <Navbar />

      <PageHeader heading={content.heading} intro={content.intro} introNote={content.introNote} />

      <section className="container mx-auto px-4 pt-4 pb-4 md:pb-8">
        <div className="max-w-6xl xl:max-w-7xl mx-auto flex flex-wrap justify-center gap-4 md:gap-6">
          {content.items.map((item) => (
            <RentalCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <InquirySection copy={content.inquiry} />

      <FooterCTA />

      {/* Bottom spacing clears the fixed FooterCTA bar */}
      <div className="h-16 md:h-24" />
    </div>
  );
}
