import Image from "next/image";
import { Crown } from "lucide-react";
import { images } from "@/config/site";
import { Reveal } from "./motion";

const words = [
  "Strength Training",
  "Powerlifting",
  "Heavy Bag Zone",
  "Turf Conditioning",
  "Fat Loss",
  "Personal Coaching",
  "Cardio Zone",
];

export function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="relative z-10 -mt-6 mb-4 overflow-x-clip py-4" aria-hidden>
      <div className="-mx-6 -rotate-[1.2deg] border-y border-canvas/20 bg-gold py-3.5 text-canvas shadow-lg">
        <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
          {row.map((w, i) => (
            <span
              key={i}
              className="flex items-center gap-8 font-display text-xl font-extrabold tracking-[0.06em] uppercase sm:text-2xl"
            >
              {w}
              <Crown size={15} strokeWidth={2.5} className="shrink-0 opacity-80" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Manifesto() {
  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      <Image
        src={images.manifesto}
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-center grayscale"
      />
      <div className="absolute inset-0 -z-10 bg-canvas/55" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-canvas via-canvas/70 to-transparent" aria-hidden />
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-36">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.3em] text-gold uppercase">The Castle Code</p>
          <blockquote className="mt-6 font-display text-[2.75rem] leading-[0.92] font-extrabold tracking-[-0.01em] uppercase sm:text-7xl">
            No shortcuts.
            <br />
            No ego.
            <br />
            <span className="text-gold">Just the work.</span>
          </blockquote>
          <p className="mt-8 max-w-md text-base leading-relaxed text-muted">
            Show up. Lift with intent. Leave better than you came in. That&apos;s the only rule
            inside these walls.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
