import { MapPin } from "lucide-react";
import { CompactBookingForm } from "@/components/CompactBookingForm";
import { HeroPhoto } from "@/components/HeroPhoto";
import { cn } from "@/lib/utils";

// The city hub hero (/chicago-dj, /dallas-dj, /denver-dj), shared with the
// resource, destination and rentals pages: full-screen photo under a dark
// overlay, the DJ MISS HAZE lettering, the page's H1 as a copper label, a
// location badge, a tagline and the booking form.
//
// The section has a minimum (not fixed) full-screen height, so a longer
// tagline makes the hero taller instead of cutting off the lettering or the
// form on small phones. Where the content fits, it looks exactly as before.
//
// `overlay="dark"` and `textShadow` raise text contrast over busier photos.
// The resource, destination and rentals pages use both; the city pages keep
// the defaults, so they render exactly as before.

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
  /** City slug (chicago, dallas, denver) that presets the form's location. */
  defaultLocation?: string;
  /** "dark" makes the photo's overlay slightly darker. Defaults to "default". */
  overlay?: "default" | "dark";
  /** Adds a subtle shadow behind the label, badge and tagline. */
  textShadow?: boolean;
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
  defaultLocation,
  overlay = "default",
  textShadow = false,
}: CityHeroProps) {
  const shadow = textShadow ? TEXT_SHADOW : undefined;

  return (
    <section className="min-h-screen py-12 relative flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className={cn("absolute inset-0 bg-gradient-to-b z-10", OVERLAY_CLASSES[overlay])} />
        <HeroPhoto
          key={image}
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover"
          style={imagePosition ? { objectPosition: imagePosition } : undefined}
          fadeIn
        />
      </div>

      <div className="container relative z-20 px-4 text-center flex flex-col items-center justify-center h-full">
        <div className="space-y-4 md:space-y-6">
          {/* Brand lettering: decorative, not the document heading. */}
          <div className="flex flex-col items-center w-full max-w-[98vw]">
            <div className="text-[13vw] md:text-[11vw] leading-none font-black font-display tracking-tighter text-white w-full flex justify-between uppercase">
              <span>D</span><span>J</span><span className="ml-[0.1em]">M</span><span>I</span><span>S</span><span>S</span><span className="ml-[0.1em]">H</span><span>A</span><span>Z</span><span>E</span>
            </div>
          </div>

          {/* The page's single h1: the descriptive, keyword-rich headline. */}
          <h1 className={cn("text-xl md:text-2xl font-bold text-primary uppercase tracking-[0.2em]", shadow)}>
            {label}
          </h1>

          {/* Location Badge */}
          <div className="flex justify-center">
            <div className="flex items-center gap-3 px-6 py-3 bg-black/50 backdrop-blur-md rounded-full border border-primary/30">
              <MapPin className="w-5 h-5 text-primary" />
              <span className={cn("text-lg md:text-xl font-bold text-white uppercase tracking-widest", shadow)}>{badge}</span>
            </div>
          </div>

          {/* Location Tagline */}
          <p className={cn("text-lg md:text-xl text-white/80 max-w-xl mx-auto", shadow)}>
            {tagline}
          </p>

          {/* Compact Booking Form */}
          <div className="pt-6">
            <CompactBookingForm defaultLocation={defaultLocation} />
          </div>
        </div>
      </div>
    </section>
  );
}
