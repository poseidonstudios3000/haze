import { Navbar } from "@/components/Navbar";

// Privacy policy for djmisshaze.com, the website inquiry form, Meta instant
// lead forms, Calendly scheduling and the Stan Store. Contact email and
// effective date confirmed Dec 24, 2026. Analytics: the site loads Google
// Analytics 4 (gtag.js in client/index.html, events via lib/analytics.ts).
const SECTIONS: { heading: string; paragraphs: string[]; bullets?: string[]; closing?: string }[] = [
  {
    heading: "Information collected",
    paragraphs: [
      "When you submit an inquiry through djmisshaze.com, a Meta (Facebook or Instagram) instant lead form, email, phone, text, or social media message, DJ Miss Haze may collect:",
      "If you purchase a digital product or consultation through the DJ Miss Haze Stan Store, your order and payment information is processed by Stan and its payment providers under their own privacy policies. DJ Miss Haze receives the information needed to deliver your purchase or consultation.",
      "djmisshaze.com uses Google Analytics to understand how visitors use the site, such as which pages are viewed and which links are clicked. Google Analytics uses cookies and similar technologies and collects information such as your device type, browser, approximate location, and pages visited. You can control or delete cookies through your browser settings, and you can opt out of Google Analytics using Google's opt-out browser add-on.",
    ],
    bullets: [
      "Your name",
      "Email address and phone number",
      "Event date, venue name and location, guest count, event type, and budget range",
      "Details you share about your event, music preferences, and planning needs",
      "Scheduling information if you book a connect call through Calendly",
    ],
  },
  {
    heading: "How information is used",
    paragraphs: ["Your information is used to:"],
    closing: "DJ Miss Haze does not sell your personal information.",
    bullets: [
      "Check availability for your event date and respond to your inquiry",
      "Prepare quotes, proposals, contracts, and event planning materials",
      "Schedule and hold connect calls and consultations",
      "Deliver products or services you purchase",
      "Send follow-up messages about your inquiry by email, phone, or text",
      "Keep business, tax, and event records",
    ],
  },
  {
    heading: "Sharing",
    paragraphs: [
      "Your information may be shared with service providers that help operate the business, such as website hosting, email, scheduling (Calendly), lead-form and advertising platforms (Meta), digital storefront and payment providers (Stan and its processors), analytics (Google), and event-planning tools. These providers may use your information only to provide their services.",
      "Information may also be disclosed if required by law, or to protect the rights, safety, or property of DJ Miss Haze, clients, or others. Event details may be shared with your venue or other event vendors when needed to perform services you booked, or with your permission.",
    ],
  },
  {
    heading: "Texts and marketing",
    paragraphs: [
      "If you provide your phone number in an inquiry, DJ Miss Haze may contact you about that inquiry by phone or text. Message and data rates may apply. Reply STOP to opt out of texts. You can unsubscribe from marketing emails using the link in those emails, if any, or by contacting DJ Miss Haze directly.",
    ],
  },
  {
    heading: "Retention",
    paragraphs: [
      "Inquiry and client information is kept for as long as needed to respond to you, perform booked services, and meet legal, tax, and business record requirements. You may ask for your inquiry information to be deleted, subject to those requirements.",
    ],
  },
  {
    heading: "Your choices",
    paragraphs: [
      "You may ask to access, correct, or delete the personal information DJ Miss Haze holds about you, or ask DJ Miss Haze to stop contacting you about an inquiry. Use the contact email below.",
    ],
  },
  {
    heading: "Children",
    paragraphs: [
      "DJ Miss Haze services and this website are intended for adults planning events. Personal information is not knowingly collected from children under 13.",
    ],
  },
  {
    heading: "Security",
    paragraphs: [
      "Reasonable measures are used to protect your information, but no method of transmission or storage is completely secure.",
    ],
  },
  {
    heading: "Changes",
    paragraphs: [
      "This policy may be updated from time to time. The effective date above will change when it is.",
    ],
  },
];

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden pt-14">
      <Navbar />

      <section className="container mx-auto px-4 pt-12 md:pt-20 pb-16 md:pb-24">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-black font-display uppercase tracking-tighter">
            Privacy <span className="text-primary italic">Policy</span>
          </h1>
          <p className="mt-6 font-bold text-white">
            Haze Entertainment Group LLC, doing business as DJ Miss Haze
          </p>
          <p className="mt-1 text-muted-foreground">
            Effective date: December 24, 2026
          </p>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            DJ Miss Haze provides wedding and corporate DJ and MC services in
            Chicago, Dallas Fort Worth, and Denver. This policy explains what
            information is collected when you contact DJ Miss Haze or check
            your event date, and how that information is used.
          </p>

          {SECTIONS.map((section) => (
            <div key={section.heading} className="mt-10">
              <h2 className="text-2xl md:text-3xl font-black font-display tracking-tight">
                {section.heading}
              </h2>
              {section.paragraphs.slice(0, 1).map((paragraph, i) => (
                <p
                  key={i}
                  className="mt-4 text-muted-foreground leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && section.heading === "Information collected" && (
                <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground leading-relaxed">
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.paragraphs.slice(1).map((paragraph, i) => (
                <p
                  key={i}
                  className="mt-4 text-muted-foreground leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && section.heading !== "Information collected" && (
                <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground leading-relaxed">
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.closing && (
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {section.closing}
                </p>
              )}
            </div>
          ))}

          <div className="mt-10">
            <h2 className="text-2xl md:text-3xl font-black font-display tracking-tight">
              Contact
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Questions about this policy or your information:{" "}
              <a
                href="mailto:info@djmisshaze.com"
                className="font-bold text-primary hover:underline underline-offset-4"
                data-testid="link-privacy-email"
              >
                info@djmisshaze.com
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
