import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Training } from "@/components/Training";
import { Membership } from "@/components/Membership";
import { TrialSelector } from "@/components/TrialSelector";
import { Location } from "@/components/Location";
import { site } from "@/config/site";

export default function Home() {
  return (
    <>
      <Header />
      <main className="overflow-x-clip">
        <Hero />
        <Training />
        <Membership />
        <TrialSelector />
        <Location />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="flex items-center gap-2.5">
            <span className="h-4 w-1 rounded-sm bg-gold" aria-hidden />
            <span className="font-display text-base font-bold tracking-tight text-ink uppercase">
              {site.name}
            </span>
          </p>
          <p>
            © {new Date().getFullYear()} {site.name} · {site.address}
          </p>
        </div>
      </footer>
    </>
  );
}
