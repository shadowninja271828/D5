import Image from "next/image";
import { Dumbbell, Flame, ShieldCheck } from "lucide-react";
import { images, inr, site } from "@/config/site";
import { MotionCard, Reveal, SectionHeading } from "./motion";

const zones = [
  {
    icon: Dumbbell,
    title: "Strength & Power Racks",
    image: images.strength,
    alt: "Loaded barbell on a power rack",
    copy: "Olympic barbells, squat racks, calibrated plates and a full dumbbell run — built for powerlifting and hypertrophy.",
    points: ["Squat & power racks", "Deadlift platform", "Dumbbells to 40 kg"],
  },
  {
    icon: Flame,
    title: "Turf & Heavy Bag Conditioning",
    image: images.conditioning,
    alt: "Boxing gloves next to a heavy bag",
    copy: "Sled pushes, battle ropes, kettlebells and a heavy bag zone for fight-style conditioning that burns fat fast.",
    points: ["Turf strip & sled", "Heavy bag zone", "Kettlebells & ropes"],
    turf: true,
  },
  {
    icon: ShieldCheck,
    title: "Guided Transformation Coaching",
    image: images.coaching,
    alt: "Athlete squatting under a barbell at a rack",
    copy: "Trainers on the floor every shift. Form checks, progressive plans and diet guidance that fits Bengali home food.",
    points: ["Personal training", "Diet guidance", "Monthly progress tracking"],
  },
];

const extras = [
  "Cardio Zone",
  "Women's Batch",
  "Diet Guidance",
  "Body Assessment",
  "Lockers",
  "Two Daily Shifts",
];

export function Training() {
  return (
    <section id="training" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading
          index="01"
          eyebrow="Training Zones"
          title={
            <>
              Everything you need.
              <br />
              <span className="text-muted">Nothing you don&apos;t.</span>
            </>
          }
          sub="Three focused zones on one floor — so every session has a purpose and every rep has a place."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {zones.map((z, i) => (
            <MotionCard key={z.title} delay={i * 0.07} className="flex flex-col overflow-hidden">
              <div className="relative aspect-[4/3] overflow-hidden border-b border-line">
                <Image
                  src={z.image}
                  alt={z.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover grayscale-[55%] transition duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-linear-to-t from-surface via-surface/20 to-transparent" aria-hidden />
                <span className="absolute top-4 right-4 font-display text-5xl leading-none font-extrabold text-ink/90">
                  0{i + 1}
                </span>
                {z.turf && (
                  <span className="absolute top-4 left-4 rounded-sm bg-turf px-2 py-1 text-[10px] font-bold tracking-[0.2em] text-ink uppercase">
                    Turf Zone
                  </span>
                )}
                <span className="absolute bottom-4 left-5 flex h-11 w-11 items-center justify-center rounded-md border border-line bg-canvas/90 text-ink transition-colors group-hover:border-gold/60 group-hover:text-gold">
                  <z.icon size={20} strokeWidth={1.75} aria-hidden />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 pt-5">
                <h3 className="font-display text-[1.65rem] leading-none font-bold tracking-[0.005em] uppercase">
                  {z.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{z.copy}</p>
                <ul className="space-y-2.5 border-t border-line pt-5 mt-6">
                  {z.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm text-ink">
                      <span className="h-px w-3 bg-gold" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </MotionCard>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-col gap-5 border-y border-line py-6 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold tracking-[0.18em] text-muted uppercase">
            {extras.map((e) => (
              <li key={e} className="flex items-center gap-2.5">
                <span className="h-1 w-1 rotate-45 bg-gold" aria-hidden />
                {e}
              </li>
            ))}
          </ul>
          <p className="shrink-0 text-sm text-muted">
            Personal training from{" "}
            <span className="font-display text-lg font-bold text-gold">{inr(site.personalTrainingAddon)}</span>
            <span className="text-muted">/mo</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
