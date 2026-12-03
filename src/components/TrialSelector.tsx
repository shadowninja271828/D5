"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle, Moon, Sun } from "lucide-react";
import { site, waLink } from "@/config/site";
import { btnVariants, Reveal, SectionHeading } from "./motion";

const goals = ["Fat Loss", "Muscle & Strength", "General Fitness"] as const;
const shifts = [
  { label: "Morning", icon: Sun, time: site.hours.morning },
  { label: "Evening", icon: Moon, time: site.hours.evening },
] as const;

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-md border px-4 py-3 text-left text-sm font-semibold transition-colors ${
        active
          ? "border-gold bg-gold/[0.12] text-gold"
          : "border-line bg-canvas text-ink hover:border-gold/60"
      }`}
    >
      {children}
    </button>
  );
}

export function TrialSelector() {
  const [goal, setGoal] = useState<(typeof goals)[number]>("Muscle & Strength");
  const [shift, setShift] = useState<"Morning" | "Evening">("Evening");
  const [name, setName] = useState("");
  const reduce = useReducedMotion();

  const trimmed = name.trim();
  const href = waLink(
    `Hi ${site.name}! I'd like a FREE trial pass.\n\nName: ${trimmed}\nGoal: ${goal}\nPreferred shift: ${shift}`,
  );

  return (
    <section id="trial" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <SectionHeading
          eyebrow="Free Trial Pass"
          title="Your first session is on us."
          sub="Tell us your goal and preferred shift — we'll confirm your slot on WhatsApp."
        />

        <Reveal>
          <div className="grid gap-8 rounded-lg border border-line bg-surface p-5 sm:p-8 lg:grid-cols-[1fr_1fr_0.9fr]">
            <fieldset>
              <legend className="mb-3 text-xs font-semibold tracking-[0.2em] text-muted uppercase">
                01 · Your Goal
              </legend>
              <div className="grid gap-2.5">
                {goals.map((g) => (
                  <Chip key={g} active={goal === g} onClick={() => setGoal(g)}>
                    {g}
                  </Chip>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-3 text-xs font-semibold tracking-[0.2em] text-muted uppercase">
                02 · Preferred Shift
              </legend>
              <div className="grid gap-2.5">
                {shifts.map((s) => (
                  <Chip key={s.label} active={shift === s.label} onClick={() => setShift(s.label)}>
                    <span className="flex items-center gap-3">
                      <s.icon size={18} aria-hidden />
                      <span>
                        {s.label}
                        <span className="block text-xs font-normal text-muted">{s.time}</span>
                      </span>
                    </span>
                  </Chip>
                ))}
              </div>
            </fieldset>

            <div className="flex flex-col">
              <label
                htmlFor="trial-name"
                className="mb-3 text-xs font-semibold tracking-[0.2em] text-muted uppercase"
              >
                03 · Your Name
              </label>
              <input
                id="trial-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rahul Das"
                className="w-full rounded-md border border-line bg-canvas px-4 py-3.5 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
              />
              <p className="mt-4 text-sm leading-relaxed text-muted">
                <span className="text-ink">{goal}</span> · <span className="text-ink">{shift}</span> shift
              </p>
              <motion.a
                href={trimmed ? href : undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={!trimmed}
                whileTap={reduce || !trimmed ? undefined : { scale: 0.98 }}
                onClick={(e) => {
                  if (!trimmed) {
                    e.preventDefault();
                    document.getElementById("trial-name")?.focus();
                  }
                }}
                className={`${btnVariants.primary} mt-auto w-full !whitespace-normal text-center sm:!whitespace-nowrap ${
                  trimmed ? "" : "cursor-not-allowed opacity-50"
                } max-lg:mt-6`}
              >
                <MessageCircle size={18} className="shrink-0" aria-hidden />
                Send Trial Request on WhatsApp
              </motion.a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
