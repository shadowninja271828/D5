"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, Dumbbell, MessageCircle, Swords } from "lucide-react";
import { images, site, waLink } from "@/config/site";
import { ButtonLink, EASE } from "./motion";

export function Hero() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.08 } },
  };
  const item: Variants = reduce
    ? { hidden: { opacity: 1, y: 0 }, show: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y: 18 },
        show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
      };

  return (
    <section id="top" className="relative border-b border-line">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-14"
      >
        {/* Left column */}
        <div>
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-sm border border-gold/30 bg-gold/[0.12] px-3 py-1.5 text-xs font-semibold tracking-[0.2em] text-gold uppercase"
          >
            Thana Rd • Tarakeswar
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-[3.25rem] leading-[0.9] font-extrabold tracking-tight uppercase sm:text-7xl lg:text-[5.5rem]"
          >
            Build Your
            <br />
            <span className="text-gold">Strength.</span>
            <br />
            Rule Your Body.
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            Heavy iron, honest coaching and zero gimmicks.
            <br className="hidden sm:block" /> Tarakeswar&apos;s home for serious, disciplined training.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href={waLink(`Hi ${site.name}! I'd like to book a FREE trial session.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden />
              Book Free Trial
            </ButtonLink>
            <ButtonLink href="#membership" variant="secondary">
              Explore Plans
              <ArrowRight size={18} aria-hidden />
            </ButtonLink>
          </motion.div>
        </div>

        {/* Right column visual */}
        <motion.div variants={item} className="relative">
          <div className="relative overflow-hidden rounded-lg border border-line bg-surface">
            <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src={images.hero}
                alt="Athlete training with free weights in a dark gym"
                fill
                priority
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover grayscale-[35%]"
              />
              <div
                className="absolute inset-0 bg-linear-to-t from-canvas via-canvas/40 to-canvas/10"
                aria-hidden
              />
              <span className="absolute top-4 left-4 h-8 w-8 border-t-2 border-l-2 border-gold" aria-hidden />
              <span className="absolute top-4 right-4 h-8 w-8 border-t-2 border-r-2 border-gold" aria-hidden />
            </div>

            {/* Stat bar */}
            <div className="grid grid-cols-2 divide-x divide-line border-t border-line bg-surface">
              <div className="flex items-center gap-3 p-4">
                <Dumbbell size={20} className="shrink-0 text-gold" aria-hidden />
                <p className="text-xs leading-tight font-semibold tracking-wide uppercase sm:text-sm">
                  Power Racks &amp; Free Weights
                </p>
              </div>
              <div className="flex items-center gap-3 p-4">
                <Swords size={20} className="shrink-0 text-gold" aria-hidden />
                <p className="text-xs leading-tight font-semibold tracking-wide uppercase sm:text-sm">
                  Turf &amp; Heavy Bag Zone
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
