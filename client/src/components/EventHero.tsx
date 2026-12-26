import type { ReactNode } from "react";
import { InquiryForm } from "@/components/InquiryForm";
import { cn } from "@/lib/utils";
import type { EventLayout } from "@shared/seo";

// Hero of the homepage and the event pages: full-screen photo with everything
// centered at the bottom: DJ MISS HAZE lettering, the page's H1, the lines under
// it and the inquiry form.
//
// On phones the one-column form is taller than the screen. There the photo keeps
// the size of the first screen, the lettering keeps its place on it, and the form
// continues below the photo.
export function EventHero({
  photo,
  backgroundColor,
  raisePhoto = true,
  accent,
  children,
}: {
  /** A HeroPhoto that fills its parent. */
  photo: ReactNode;
  /** Shown while the photo loads. */
  backgroundColor: string;
  /**
   * On low laptop screens, moves the photo up a little so the lettering stays
   * below her face. Turn off for photos without free space above her head.
   */
  raisePhoto?: boolean;
  /** Event page accent for the inquiry form. Defaults to the page theme. */
  accent?: EventLayout;
  /** H1 and the lines under it. */
  children: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[calc(100svh-56px)] sm:h-full" style={{ backgroundColor }}>
        <div className={cn("absolute inset-0", raisePhoto && "lg:[@media(max-height:820px)]:-top-12")}>{photo}</div>
        <div className="absolute inset-0 z-[3] bg-gradient-to-t from-background from-5% via-background/30 via-30% to-transparent sm:via-background/45 sm:via-50%" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-end pt-[max(240px,calc(100svh-364px))] sm:pt-4 sm:min-h-[calc(100dvh-56px)] pb-12 sm:pb-14 md:pb-16 lg:pb-14 px-4 sm:px-6">
        <div className="w-full max-w-2xl lg:max-w-[720px] text-center">
          {/* Brand lettering: decorative, not the document heading. */}
          <div className="text-[12vw] sm:text-[10vw] md:text-[8vw] lg:text-[5.5vw] leading-none lg:[@media(max-height:950px)]:leading-[0.8] font-black font-display tracking-tighter text-white flex justify-center gap-[0.03em] uppercase mb-1">
            <span>D</span><span>J</span><span className="ml-[0.08em]">M</span><span>I</span><span>S</span><span>S</span><span className="ml-[0.08em]">H</span><span>A</span><span>Z</span><span>E</span>
          </div>
          {children}
          <InquiryForm accent={accent} />
        </div>
      </div>
    </section>
  );
}
