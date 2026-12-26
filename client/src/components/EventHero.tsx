import type { ReactNode } from "react";
import { InquiryForm } from "@/components/InquiryForm";
import type { EventLayout } from "@shared/seo";

// Hero of the homepage and the event pages: a photo band with the DJ MISS
// HAZE lettering, the page's H1 and the lines under it at the bottom of the
// photo, then the inquiry form below the photo on the page background. The
// form never overlaps the photo. The photo band is short enough that the top
// of the form is visible without scrolling on desktop and phones.
export function EventHero({
  photo,
  backgroundColor,
  accent,
  children,
}: {
  /** A HeroPhoto that fills its parent. */
  photo: ReactNode;
  /** Shown while the photo loads. */
  backgroundColor: string;
  /**
   * Kept for call-site compatibility; the shorter photo band no longer
   * needs the photo raised on low laptop screens.
   */
  raisePhoto?: boolean;
  /** Event page accent for the inquiry form. Defaults to the page theme. */
  accent?: EventLayout;
  /** H1 and the lines under it. */
  children: ReactNode;
}) {
  return (
    <section className="relative">
      <div
        className="relative h-[52svh] min-h-[380px] max-h-[560px] overflow-hidden sm:h-[56svh] sm:min-h-[420px]"
        style={{ backgroundColor }}
      >
        <div className="absolute inset-0">{photo}</div>
        <div className="absolute inset-0 z-[3] bg-gradient-to-t from-black/70 via-black/20 via-35% to-transparent" />
        <div className="relative z-10 flex h-full flex-col items-center justify-end px-4 pb-5 text-center sm:px-6 sm:pb-6">
          <div className="w-full max-w-2xl lg:max-w-[720px]">
            {/* Brand lettering: decorative, not the document heading. */}
            <div className="mb-1 flex justify-center gap-[0.03em] font-display text-[12vw] font-black uppercase leading-none tracking-tighter text-white sm:text-[10vw] md:text-[8vw] lg:text-[5.5vw]">
              <span>D</span><span>J</span><span className="ml-[0.08em]">M</span><span>I</span><span>S</span><span>S</span><span className="ml-[0.08em]">H</span><span>A</span><span>Z</span><span>E</span>
            </div>
            {children}
          </div>
        </div>
      </div>

      <div className="bg-background px-4 pb-12 pt-2 sm:px-6 sm:pb-14 md:pb-16">
        <InquiryForm accent={accent} />
      </div>
    </section>
  );
}
