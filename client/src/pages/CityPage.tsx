import { Link } from "wouter";
import { MapPin, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FooterCTA } from "@/components/FooterCTA";
import { InquiryForm } from "@/components/InquiryForm";
import { ClientLogos } from "@/components/ClientLogos";
import { CITY_PAGES, type CityPage as CityPageContent } from "@/content/city-pages";

// Chicago suburb landing page. Content lives in client/src/content/city-pages.ts.
export default function CityPage({ content }: { content: CityPageContent }) {
  const { city } = content;
  const otherSuburbs = CITY_PAGES.filter((page) => page.slug !== content.slug);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden pt-14">
      <Navbar />

      <section className="container mx-auto px-4 pt-12 md:pt-20 pb-6 md:pb-10">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            {city}, Illinois · No travel fee
          </p>
          <h1 className="text-4xl md:text-6xl font-black font-display uppercase tracking-tighter">
            {city} <span className="text-primary italic">DJ &amp; MC</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            {content.tagline}. Weddings, corporate events and private parties , 
            packed floors, polished hosting, booking 2027 to 2029.
          </p>
        </div>
      </section>

      <ClientLogos variant="brands" />

      <section className="container mx-auto px-4 py-10 md:py-14">
        <div className="max-w-3xl mx-auto space-y-6 text-base md:text-lg leading-relaxed text-muted-foreground">
          {content.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-6 md:py-10">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-2xl md:text-4xl font-black font-display uppercase tracking-tighter text-center">
            DJ Services in {city}
          </h2>
          <div className="grid gap-6">
            {[
              { title: `${city} Weddings`, text: content.wedding, href: "/chicago-wedding-dj", label: "Chicago wedding DJ" },
              { title: `${city} Corporate Events`, text: content.corporate, href: "/chicago-corporate-event-dj", label: "Chicago corporate event DJ" },
              { title: `${city} Private Parties`, text: content.privateParty, href: "/private-event-dj", label: "Private event DJ" },
            ].map((service) => (
              <article key={service.title} className="rounded-3xl border border-white/10 bg-zinc-900/50 p-6 md:p-8 space-y-3">
                <h3 className="text-xl md:text-2xl font-black font-display tracking-tight">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.text}</p>
                <Link href={service.href} className="inline-flex items-center gap-1 font-bold text-primary hover:underline">
                  {service.label} <ArrowRight className="w-4 h-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-6 md:py-10">
        <div className="max-w-3xl mx-auto space-y-5">
          <h2 className="text-2xl md:text-3xl font-black font-display uppercase tracking-tighter">
            {city} Venues &amp; Areas Served
          </h2>
          <ul className="space-y-2 text-muted-foreground">
            {content.venues.map((venue) => (
              <li key={venue} className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 text-primary shrink-0" /> {venue}
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground leading-relaxed">
            Gear and backup equipment are kept in the Chicago area, setup is
            complete and tested before guests arrive, and there is no travel
            fee anywhere in {city}. Most clients invest $3,500 to $5,500, quoted
            firm and transparent at first contact.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-6 md:py-10">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-2xl md:text-3xl font-black font-display uppercase tracking-tighter">
            {city} DJ Questions
          </h2>
          {content.faqs.map((faq) => (
            <div key={faq.question} className="space-y-2">
              <h3 className="font-bold text-lg">{faq.question}</h3>
              <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
            </div>
          ))}
          <p className="text-muted-foreground">
            More answers on the <Link href="/faq" className="font-bold text-primary hover:underline">FAQ page</Link> and
            planning advice on the <Link href="/blog" className="font-bold text-primary hover:underline">blog</Link>,
            start with <Link href="/blog/female-djs-in-chicago" className="font-bold text-primary hover:underline">Female DJs in Chicago</Link>.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-10 md:py-14">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-2xl md:text-4xl font-black font-display uppercase tracking-tighter">
            Check Your {city} Date
          </h2>
          <InquiryForm />
        </div>
      </section>

      <section className="container mx-auto px-4 py-6 md:py-10">
        <div className="max-w-4xl mx-auto space-y-5 text-center">
          <h2 className="text-xl md:text-2xl font-black font-display uppercase tracking-tighter">
            Also Serving Chicagoland
          </h2>
          <div className="flex flex-wrap justify-center gap-2">
            <Link href="/chicago-dj" className="px-4 py-2 rounded-full border border-white/15 bg-white/5 font-bold hover:border-primary/40">
              Chicago DJ
            </Link>
            {otherSuburbs.map((page) => (
              <Link
                key={page.slug}
                href={`/${page.slug}-dj`}
                className="px-4 py-2 rounded-full border border-white/15 bg-white/5 font-bold hover:border-primary/40"
              >
                {page.city} DJ
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FooterCTA />
    </div>
  );
}
