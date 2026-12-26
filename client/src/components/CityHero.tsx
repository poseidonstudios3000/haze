import { MapPin } from "lucide-react";
import { HeroPhoto } from "@/components/HeroPhoto";
import { InquiryForm } from "@/components/InquiryForm";
import { cn } from "@/lib/utils";
import type { EventLayout } from "@shared/seo";

// The city hub hero (/chicago-dj, /dallas-dj, /denver-dj), shared with the
// resource, destination and rentals pages: a photo band under a dark overlay
// with the DJ MISS HAZE lettering, the page's H1 as a copper label, a
// location badge and a tagline at the bottom of the photo, then the inquiry
// form below the photo on the page background. The form never overlaps the
// photo, and the band is short enough that the top of the form is visible
// without scrolling.
//
// `overlay="dark"` and `textShadow` raise text contrast over busier photos.
// The resource, destination and rentals pages use both; the city pages keep
// the defaults.

export interface CityHeroProps {
  /** Photo in client/public/assets. */
  image: string;
  imageAlt: string;
  /** CSS object-position for the photo, e.g. "50% 30%". Defaults to centered. */
  imagePosition?: string;
  /** The page's single H1, shown as the copper label under the lettering. */
  label: string;
  /** Location badge text, e.g. "Chicago, IL". Shown in caps. */
  badge: string;
  tagline: string;
  /** "dark" makes the photo's overlay slightly darker. Defaults to "default". */
  overlay?: "default" | "dark";
  /** Adds a subtle shadow behind the label, badge and tagline. */
  textShadow?: boolean;
  /** Event page accent for the inquiry form. Defaults to the page theme. */
  accent?: EventLayout;
}

const OVERLAY_CLASSES = {
  default: "from-black/70 via-black/50 to-black/80",
  dark: "from-black/75 via-black/60 to-black/85",
};

const TEXT_SHADOW = "[text-shadow:0_1px_10px_rgba(0,0,0,0.55)]";

export function CityHero({
  image,
  imageAlt,
  imagePosition,
  label,
  badge,
  tagline,
  overlay = "default",
  textShadow = false,
  accent,
}: CityHeroProps) {
  const shadow = textShadow ? TEXT_SHADOW : undefined;

  return (
    <section className="relative">
      <div className="relative h-[56svh] min-h-[440px] max-h-[600px] overflow-hidden sm:h-[58svh] sm:min-h-[460px]">
        <div className={cn("absolute inset-0 bg-gradient-to-b z-10", OVERLAY_CLASSES[overlay])} />
        <HeroPhoto
          key={image}
          src={image}
          alt={imageAlt}
          className="absolute inset-0 w-full h-full object-cover"
          style={imagePosition ? { objectPosition: imagePosition } : undefined}
          fadeIn
        />
        <div className="container relative z-20 mx-auto flex h-full flex-col items-center justify-end px-4 pb-6 text-center sm:pb-7">
          <div className="flex w-full flex-col items-center gap-3 md:gap-4">
            {/* Brand lettering: decorative, not the document heading. */}
            <div className="flex w-full max-w-[98vw] flex-col items-center">
              <div className="flex w-full justify-between font-display text-[13vw] font-black uppercase leading-none tracking-tighter text-white md:text-[11vw] lg:text-[7.5vw]">
                <span>D</span><span>J</span><span className="ml-[0.1em]">M</span><span>I</span><span>S</span><span>S</span><span className="ml-[0.1em]">H</span><span>A</span><span>Z</span><span>E</span>
              </div>
            </div>
            <h1 className={cn("text-xl md:text-2xl font-bold text-primary uppercase tracking-[0.2em]", shadow)}>
              {label}
            </h1>
            <div className="flex justify-center">
              <div className="flex items-center gap-3 rounded-full border border-primary/30 bg-black/50 px-5 py-2 backdrop-blur-md">
                <MapPin className="w-5 h-5 text-primary" />
                <span className={cn("text-base md:text-lg font-bold text-white uppercase tracking-widest", shadow)}>{badge}</span>
              </div>
            </div>
            <p className={cn("mx-auto max-w-xl text-base text-white/80 md:text-lg", shadow)}>
              {tagline}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-background px-4 pb-12 pt-2 sm:px-6 sm:pb-14 md:pb-16">
        <InquiryForm accent={accent} />
      </div>
    </section>
  );
}
