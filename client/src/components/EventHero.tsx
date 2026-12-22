import type { ReactNode } from "react";
import { InquiryForm } from "@/components/InquiryForm";

// Hero of the homepage and the event pages: photo, DJ MISS HAZE lettering, the
// page's H1 and the inquiry form.
//
// Wide screens (xl): lettering bottom left, form on the right, so the form
// covers neither the lettering nor her face (she stands in the center of every
// hero photo). Below that: photo on top with the lettering over its lower edge,
// form underneath. The section grows with the form, so nothing is cut off.
export function EventHero({
  photo,
  backgroundColor,
  children,
}: {
  /** A HeroPhoto that fills its parent. */
  photo: ReactNode;
  /** Shown while the photo loads. */
  backgroundColor: string;
  /** H1 and the lines under it. */
  children: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[60svh] min-h-[400px] xl:h-full" style={{ backgroundColor }}>
        {photo}
        <div className="absolute inset-0 z-[3] bg-gradient-to-t from-background from-5% via-background/30 via-30% to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto grid grid-cols-1 gap-5 px-4 pt-[max(36svh,240px)] pb-10 xl:min-h-[calc(100dvh-56px)] xl:grid-cols-[minmax(0,1fr)_560px] xl:gap-10 xl:pt-4 xl:pb-16">
        <div className="text-center xl:self-end xl:pb-6 xl:text-left">
          {/* Brand lettering: decorative, not the document heading. */}
          <div className="text-[12vw] sm:text-[10vw] md:text-[8vw] xl:text-[min(5.5vw,88px)] leading-none font-black font-display tracking-tighter text-white flex justify-center xl:justify-start gap-[0.03em] uppercase mb-1">
            <span>D</span><span>J</span><span className="ml-[0.08em]">M</span><span>I</span><span>S</span><span>S</span><span className="ml-[0.08em]">H</span><span>A</span><span>Z</span><span>E</span>
          </div>
          {children}
        </div>
        <div className="min-w-0 xl:self-center">
          <InquiryForm />
        </div>
      </div>
    </section>
  );
}
