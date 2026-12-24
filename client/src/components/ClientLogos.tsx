import { SiNike, SiBmw, SiHyundai } from "react-icons/si";
import type { IconType } from "react-icons";
import { useTheme } from "@/context/ThemeContext";

type CorporateClient = {
  name: string;
  icon: IconType | null;
  img?: string;
  imgClassName?: string;
};

const corporateClients: CorporateClient[] = [
  { name: "BMW", icon: SiBmw },
  { name: "BUICK", icon: null },
  { name: "CONVERSE", icon: null },
  { name: "CYERA", icon: null, img: "/assets/cyera-logo-white.png", imgClassName: "h-5 md:h-6" },
  { name: "DENVER ART MUSEUM", icon: null },
  { name: "GAMESQUARE", icon: null },
  { name: "Hyundai", icon: SiHyundai },
  { name: "JAGUAR", icon: null, img: "/assets/jaguar-logo-white.png", imgClassName: "h-4 md:h-5" },
  { name: "JE DUNN", icon: null },
  { name: "MACY'S", icon: null },
  { name: "NEIMAN MARCUS", icon: null },
  { name: "Nike", icon: SiNike },
  { name: "RANE", icon: null },
  { name: "STRUCTURE TONE", icon: null },
  { name: "THE NORTH FACE", icon: null },
  { name: "UNIVERSITY OF CHICAGO", icon: null },
];

const weddingPublications = [
  { name: "CARATS & CAKE" },
  { name: "ENGAGED LIFE" },
  { name: "SOCIÉTÉ PRIVÉE" },
];

// By default the strip follows the event theme (wedding pages show "As Seen In").
// Pass a variant to pin it, e.g. the homepage always shows the brands.
export function ClientLogos({ variant }: { variant?: "brands" | "publications" } = {}) {
  const { layout } = useTheme();
  const isWedding = variant ? variant === "publications" : layout === "wedding";
  const clients = isWedding ? weddingPublications : corporateClients;
  const title = isWedding ? "As Seen In" : "Trusted by Leading Brands";

  if (isWedding) {
    return (
      <section className="py-8 md:py-12 bg-zinc-900/30 border-y border-white/5">
        <div className="container mx-auto px-4 mb-6">
          <p className="text-center text-sm md:text-base font-bold text-muted-foreground uppercase tracking-widest">
            {title}
          </p>
        </div>
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center gap-8 md:gap-16 flex-wrap">
            {weddingPublications.map((pub, index) => (
              <span 
                key={index}
                className="text-lg md:text-xl font-bold text-white/60 hover:text-primary transition-colors whitespace-nowrap uppercase tracking-wider"
              >
                {pub.name}
              </span>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 md:py-12 overflow-hidden bg-zinc-900/30 border-y border-white/5">
      <div className="container mx-auto px-4 mb-6">
        <p className="text-center text-sm md:text-base font-bold text-muted-foreground uppercase tracking-widest">
          {title}
        </p>
      </div>
      
      <div className="relative flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee">
          {corporateClients.map((client, index) => (
            <div
              key={`a-${index}`}
              className="flex items-center justify-center mx-8 md:mx-12"
            >
              {client.img ? (
                <img
                  src={client.img}
                  alt={client.name}
                  className={`${client.imgClassName ?? "h-8 md:h-10"} w-auto opacity-60 hover:opacity-100 transition-opacity`}
                />
              ) : client.icon ? (
                <client.icon className="h-8 md:h-10 w-auto text-white/60 hover:text-primary transition-colors" />
              ) : (
                <span className="text-lg md:text-xl font-bold text-white/60 hover:text-primary transition-colors whitespace-nowrap uppercase tracking-wider">
                  {client.name}
                </span>
              )}
            </div>
          ))}
        </div>
        <div className="flex shrink-0 animate-marquee" aria-hidden="true">
          {corporateClients.map((client, index) => (
            <div
              key={`b-${index}`}
              className="flex items-center justify-center mx-8 md:mx-12"
            >
              {client.img ? (
                <img
                  src={client.img}
                  alt={client.name}
                  className={`${client.imgClassName ?? "h-8 md:h-10"} w-auto opacity-60 hover:opacity-100 transition-opacity`}
                />
              ) : client.icon ? (
                <client.icon className="h-8 md:h-10 w-auto text-white/60 hover:text-primary transition-colors" />
              ) : (
                <span className="text-lg md:text-xl font-bold text-white/60 hover:text-primary transition-colors whitespace-nowrap uppercase tracking-wider">
                  {client.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
