"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, Dumbbell, MessageCircle, Star, Swords, Users } from "lucide-react";
import { images, site, waLink } from "@/config/site";
import { ButtonLink, EASE } from "./motion";

const stats = [
  { label: "Google Rating", value: "4.9", star: true },
  { label: "Members", value: "650+" },
  { label: "Training Zones", value: "3" },
];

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
    <section id="top" className="hero-stripes relative isolate overflow-hidden pt-10 pb-20 md:pt-16 md:pb-28">
      {/* Subtle ambient overhead amber wash */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[480px]"
        style={{
          background:
            "radial-gradient(55% 65% at 72% 0%, rgba(245,183,0,0.09) 0%, rgba(245,183,0,0.02) 48%, transparent 76%)",
        }}
        aria-hidden
      />

      {/* Giant subtle background watermark */}
      <p
        className="pointer-events-none absolute bottom-6 left-1/2 -z-10 -translate-x-1/2 font-display text-[26vw] leading-none font-extrabold tracking-[0.04em] whitespace-nowrap text-ink/[0.03] uppercase select-none lg:text-[20rem]"
        aria-hidden
      >
        CASTLE
      </p>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.08fr_1fr] lg:gap-14"
      >
        {/* Left Column */}
        <div>
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2.5 rounded-sm border border-gold/30 bg-gold/[0.12] px-3 py-1.5 text-xs font-semibold tracking-[0.22em] text-gold uppercase"
          >
            Thana Rd • Tarakeswar
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-[3.5rem] leading-[0.88] font-extrabold tracking-[-0.015em] uppercase sm:text-[5.25rem] lg:text-[6.25rem]"
          >
            Build Real
            <br />
            <span className="text-gold">Strength.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            Tarakeswar&apos;s raw strength &amp; conditioning floor. Power racks, heavy bags, turf work and
            certified coaches who build a plan around <strong className="font-semibold text-ink">your</strong> body
            and <strong className="font-semibold text-ink">your</strong> schedule.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href={waLink(`Hi ${site.name}! I'd like to book a FREE trial session.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="uppercase"
            >
              <MessageCircle size={18} aria-hidden />
              Book Free Trial
            </ButtonLink>
            <ButtonLink href="#membership" variant="secondary" className="uppercase">
              Explore Plans
              <ArrowRight size={18} aria-hidden />
            </ButtonLink>
          </motion.div>

          {/* 3-Column Metrics Bar */}
          <motion.dl
            variants={item}
            className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-7"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">{s.label}</dt>
                <dd className="mt-1.5 flex items-center gap-1.5 font-display text-3xl leading-none font-extrabold tracking-tight text-ink sm:text-4xl">
                  {s.value}
                  {s.star && <Star size={20} className="fill-gold text-gold" aria-hidden />}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Right Column Visual with tilted accent wireframe + floating ivory stat card */}
        <motion.div variants={item} className="relative mx-auto w-full max-w-lg lg:max-w-none">
          {/* Tilted wireframe border behind image */}
          <div
            className="pointer-events-none absolute -inset-2 hidden rotate-2 rounded-2xl border border-gold/30 sm:block"
            aria-hidden
          />

          <div className="relative overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="relative aspect-[4/4.6] sm:aspect-[5/4.4] lg:aspect-[4/4.4]">
              <Image
                src={images.hero}
                alt="Strength athlete lifting weights in a dark industrial gym"
                fill
                priority
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover object-[60%_25%] grayscale-[30%] contrast-[1.06]"
              />
              <div className="absolute inset-0 bg-linear-to-t from-canvas via-canvas/25 to-transparent" aria-hidden />
            </div>

            {/* Bottom Facility Stat Bar */}
            <div className="grid grid-cols-2 divide-x divide-line border-t border-line bg-surface">
              <div className="flex items-center gap-2.5 p-4">
                <Dumbbell size={18} className="shrink-0 text-gold" aria-hidden />
                <p className="text-[11px] leading-tight font-semibold tracking-[0.1em] uppercase sm:text-xs">
                  Power Racks &amp; Free Weights
                </p>
              </div>
              <div className="flex items-center gap-2.5 p-4">
                <Swords size={18} className="shrink-0 text-gold" aria-hidden />
                <p className="text-[11px] leading-tight font-semibold tracking-[0.1em] uppercase sm:text-xs">
                  Turf &amp; Heavy Bag Zone
                </p>
              </div>
            </div>
          </div>

          {/* Floating high-contrast off-white stat card */}
          <div className="relative z-10 -mt-6 ml-auto mr-3 w-56 rounded-xl bg-[#F4F1EA] p-4 text-canvas shadow-2xl sm:absolute sm:right-0 sm:bottom-20 sm:mt-0 sm:-mr-4 sm:w-60 sm:p-5">
            <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] text-canvas/70 uppercase">
              <Users size={13} aria-hidden />
              This Month
            </p>
            <p className="mt-1 font-display text-4xl leading-none font-extrabold tracking-tight text-canvas">
              64 new
            </p>
            <p className="mt-1.5 text-xs leading-snug font-medium text-canvas/70">
              members started their journey
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
