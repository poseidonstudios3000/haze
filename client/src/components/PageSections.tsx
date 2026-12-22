import { Link } from "wouter";
import { ArrowRight, ChevronRight } from "lucide-react";
import { getSeoPage } from "@shared/seo";
import type { PlanningLinksCopy } from "@/content/planning-links";
import { scrollToInquiryForm } from "@/lib/inquiry-form";
import { cn } from "@/lib/utils";

// Building blocks shared by the content pages (resources, destination,
// rentals), the city pages and the homepage's new sections. All copy comes in
// as props; nothing here hard-codes wording.

export function SectionDivider({ className }: { className?: string }) {
  return <div className={cn("h-1 w-24 bg-primary rounded-full mx-auto", className)} />;
}

/** Visible breadcrumb trail, read from the page's breadcrumbs in shared/seo.ts (same source as the BreadcrumbList schema). */
export function Breadcrumbs({ path, align = "center" }: { path: string; align?: "center" | "start" }) {
  const crumbs = getSeoPage(path).breadcrumbs;
  if (!crumbs?.length) return null;
  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={cn(
          "flex flex-wrap items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-muted-foreground",
          align === "center" ? "justify-center" : "justify-start",
        )}
      >
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-1.5">
              {isLast ? (
                <span aria-current="page" className="text-white">
                  {crumb.name}
                </span>
              ) : (
                <>
                  <Link href={crumb.path} className="hover:text-primary transition-colors">
                    {crumb.name}
                  </Link>
                  <ChevronRight className="w-3 h-3" aria-hidden="true" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Centered section heading (h2) with the accent divider and an optional line. */
export function SectionHeading({ heading, text, id }: { heading: string; text?: string; id?: string }) {
  return (
    <div className="max-w-4xl mx-auto text-center space-y-3 mb-8 md:mb-12">
      <h2 id={id} className="text-2xl md:text-4xl font-black font-display uppercase tracking-tighter">
        {heading}
      </h2>
      <SectionDivider />
      {text && (
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">{text}</p>
      )}
    </div>
  );
}

/**
 * CTA band from the city hubs: big heading with the accent-colored last part,
 * an optional line, and an Inquire Now button that scrolls back up to the
 * inquiry form in the hero.
 */
export function CtaBand({
  copy,
  testId = "link-inquire-now-cta",
}: {
  copy: { heading: string; highlight: string; text?: string };
  testId?: string;
}) {
  return (
    <section className="container mx-auto px-4 py-16 md:py-24 text-center">
      <div className="max-w-3xl mx-auto space-y-8 bg-zinc-900/50 p-12 rounded-3xl border border-white/5 backdrop-blur-sm">
        <h2 className="text-4xl md:text-6xl font-black font-display uppercase tracking-tighter">
          {copy.heading} <span className="text-primary italic">{copy.highlight}</span>
        </h2>
        {copy.text && (
          <p className="text-xl text-muted-foreground uppercase tracking-widest font-bold">
            {copy.text}
          </p>
        )}
        <div className="pt-4">
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); scrollToInquiryForm(); }}
            className="inline-block px-12 py-4 bg-primary text-black font-black font-display tracking-tighter text-xl rounded-full hover:scale-105 transition-all shadow-xl shadow-primary/20 beam-effect uppercase"
            data-testid={testId}
          >
            Inquire Now
          </a>
        </div>
      </div>
    </section>
  );
}

/**
 * Small "Planning your event?" block near the end of the city and event type
 * pages: the "Also Serving" heading style with the bordered arrow cards used
 * for "DJ Services in <City>". Plain links (real <a href>), so they are in the
 * prerendered HTML.
 */
export function PlanningLinks({ copy }: { copy: PlanningLinksCopy }) {
  return (
    <section className="container mx-auto px-4 py-8 md:py-12" aria-labelledby="planning-links-heading">
      <div className="max-w-3xl mx-auto space-y-5">
        <h2
          id="planning-links-heading"
          className="text-center text-xs font-black font-display uppercase tracking-widest text-primary"
        >
          {copy.heading}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
          {copy.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex items-center justify-between gap-4 p-5 rounded-2xl border border-white/10 bg-white/5 hover:border-primary/30 transition-colors"
              data-testid={`link-planning-${link.href.slice(1).replace(/\//g, "-")}`}
            >
              <span className="text-base md:text-lg font-bold font-display uppercase text-white group-hover:text-primary transition-colors">
                {link.label}
              </span>
              <ArrowRight className="w-4 h-4 text-primary shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
