import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Training } from "@/components/Training";
import { Membership } from "@/components/Membership";
import { TrialSelector } from "@/components/TrialSelector";
import { Location } from "@/components/Location";
import { Manifesto, Marquee } from "@/components/Bands";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { site, waLink } from "@/config/site";

const footerLinks = [
  { href: "#training", label: "Training" },
  { href: "#membership", label: "Membership" },
  { href: "#trial", label: "Free Trial" },
  { href: "#location", label: "Location" },
];

export default function Home() {
  return (
    <>
      <Header />
      <main className="overflow-x-clip">
        <Hero />
        <Marquee />
        <Training />
        <Membership />
        <Manifesto />
        <TrialSelector />
        <Location />
      </main>
      <WhatsAppFab />
      <footer className="overflow-hidden border-t border-line">
        <div className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            <div className="max-w-xs">
              <p className="flex items-center gap-2.5">
                <span className="h-5 w-1.5 rounded-sm bg-gold" aria-hidden />
                <span className="font-display text-xl font-extrabold tracking-tight uppercase">{site.name}</span>
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{site.address}</p>
            </div>
            <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm">
              {footerLinks.map((l) => (
                <a key={l.href} href={l.href} className="text-muted transition-colors hover:text-gold">
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href={waLink(`Hi ${site.name}!`)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition-colors hover:text-gold"
              >
                WhatsApp · {site.whatsappDisplay}
              </a>
              <a
                href={`https://instagram.com/${site.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition-colors hover:text-gold"
              >
                Instagram · @{site.instagram}
              </a>
            </div>
          </div>
        </div>

        <p
          className="text-outline mt-12 text-center font-display text-[17vw] leading-[0.8] font-extrabold tracking-[-0.02em] whitespace-nowrap uppercase select-none lg:text-[13.5rem]"
          aria-hidden
        >
          Fitness Castle
        </p>

        <div className="border-t border-line">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-muted sm:flex-row sm:justify-between sm:px-6">
            <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
            <p>Forged in Tarakeswar.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
