import Image from "next/image";
import {
  Activity,
  Apple,
  Dumbbell,
  Flame,
  HeartPulse,
  ShieldCheck,
  Timer,
  Trophy,
  Users,
} from "lucide-react";
import { images, inr, site } from "@/config/site";
import { MotionCard, SectionHeading } from "./motion";

const zones = [
  {
    icon: Dumbbell,
    title: "Strength & Power Racks",
    image: images.strength,
    alt: "Loaded barbell on a power rack",
    copy: "Olympic barbells, squat racks, calibrated plates and a full dumbbell run up to heavy loads — built for powerlifting and hypertrophy.",
    points: ["Squat & power racks", "Bench, deadlift platform", "Dumbbells to 40 kg"],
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
    alt: "Coach guiding an athlete through a lift",
    copy: "Certified trainers on the floor every shift. Form checks, progressive plans and diet guidance that fits Bengali home food.",
    points: ["Personal training", "Diet guidance", "Monthly progress tracking"],
  },
];

const extras = [
  { icon: HeartPulse, label: "Cardio Zone" },
  { icon: Users, label: "Women's Batch" },
  { icon: Apple, label: "Diet Guidance" },
  { icon: Timer, label: "Two Daily Shifts" },
  { icon: Trophy, label: "Personal Training" },
  { icon: Activity, label: "Body Assessment" },
];

export function Training() {
  return (
    <section id="training" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <SectionHeading
          eyebrow="Training Zones"
          title="Everything you need. Nothing you don't."
          sub="Three focused zones on one floor — so every session has a purpose."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {zones.map((z, i) => (
            <MotionCard key={z.title} delay={i * 0.06} className="flex flex-col overflow-hidden">
              <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
                <Image
                  src={z.image}
                  alt={z.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover grayscale-[40%]"
                />
                <div className="absolute inset-0 bg-linear-to-t from-surface to-transparent" aria-hidden />
                {z.turf && (
                  <span className="absolute top-3 left-3 rounded-sm bg-turf px-2 py-1 text-[11px] font-semibold tracking-wider text-ink uppercase">
                    Turf Zone
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <z.icon size={26} className="text-ink" strokeWidth={1.75} aria-hidden />
                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight uppercase">{z.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{z.copy}</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-5">
                  {z.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm text-ink">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </MotionCard>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {extras.map((e) => (
            <div
              key={e.label}
              className="flex items-center gap-2.5 rounded-md border border-line bg-surface px-3 py-3"
            >
              <e.icon size={18} className="shrink-0 text-gold" strokeWidth={1.75} aria-hidden />
              <span className="text-xs font-semibold tracking-wide text-ink uppercase">{e.label}</span>
            </div>
          ))}
        </div>

        <p className="mt-6 text-sm text-muted">
          Personal training add-on from{" "}
          <span className="font-semibold text-gold">{inr(site.personalTrainingAddon)}/month</span>.
        </p>
      </div>
    </section>
  );
}
