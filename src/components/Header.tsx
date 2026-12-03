"use client";

import { useEffect, useState } from "react";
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
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-canvas md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-3 font-display text-lg font-bold tracking-wide text-ink uppercase hover:bg-surface"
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
                <ButtonLink href="#trial" onClick={() => setOpen(false)} className="w-full uppercase">
                  Free Trial
                </ButtonLink>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
