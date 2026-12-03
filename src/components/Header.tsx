"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Crown, Menu, Phone, X } from "lucide-react";
import { site } from "@/config/site";
import { ButtonLink } from "./motion";

const links = [
  { href: "#training", label: "Training" },
  { href: "#membership", label: "Membership" },
  { href: "#location", label: "Location" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function handleMobileNav(e: MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    setOpen(false);
    const id = href.replace(/^#/, "");
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      window.history.replaceState(null, "", href);
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-3" aria-label="The Fitness Castle home">
          <span className="h-7 w-1 shrink-0 rounded-sm bg-gold" aria-hidden />
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-gold/30 bg-gold/[0.12] text-gold">
            <Crown size={18} strokeWidth={2.2} aria-hidden />
          </span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-display text-lg font-extrabold tracking-wide uppercase sm:text-xl">
              The Fitness
            </span>
            <span className="font-display text-[11px] font-bold tracking-[0.28em] text-gold uppercase">
              Castle
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative py-1 text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              {l.label}
              <span
                className="absolute inset-x-0 -bottom-1 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-200 group-hover:scale-x-100"
                aria-hidden
              />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={`tel:${site.phone}`}
            aria-label={`Call ${site.whatsappDisplay}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-gold/60 hover:text-gold"
          >
            <Phone size={16} aria-hidden />
          </a>
          <ButtonLink href="#trial" className="!px-5 !py-2.5 uppercase">
            Free Trial
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-md border border-line bg-surface text-ink transition-colors hover:border-gold/60 active:scale-95 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            {/* Tap-outside backdrop */}
            <motion.div
              aria-hidden
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-x-0 top-18 bottom-0 z-40 bg-canvas/70 md:hidden"
            />

            {/* Floating dropdown panel (does not shift document flow) */}
            <motion.nav
              id="mobile-menu"
              aria-label="Mobile"
              initial={reduce ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full z-50 border-b border-line bg-canvas shadow-2xl md:hidden"
            >
              <div className="flex flex-col gap-1 px-4 py-4">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={(e) => handleMobileNav(e, l.href)}
                    className="rounded-md px-3 py-3 font-display text-lg font-bold tracking-wide text-ink uppercase transition-colors hover:bg-surface hover:text-gold"
                  >
                    {l.label}
                  </a>
                ))}
                <div className="mt-2 grid grid-cols-[auto_1fr] gap-2.5">
                  <a
                    href={`tel:${site.phone}`}
                    aria-label={`Call ${site.whatsappDisplay}`}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-line bg-surface text-ink"
                  >
                    <Phone size={18} aria-hidden />
                  </a>
                  <ButtonLink
                    href="#trial"
                    onClick={(e) => handleMobileNav(e, "#trial")}
                    className="w-full uppercase"
                  >
                    Free Trial
                  </ButtonLink>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
