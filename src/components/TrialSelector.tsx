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
      className={`flex w-full items-center justify-between gap-3 rounded-md border px-4 py-3.5 text-left text-sm font-semibold transition-colors ${
        active
          ? "border-gold bg-gold/[0.12] text-gold"
          : "border-line bg-canvas text-ink hover:border-gold/60"
      }`}
    >
      {children}
      <span
        className={`h-2 w-2 shrink-0 rotate-45 transition-colors ${active ? "bg-gold" : "bg-steel"}`}
        aria-hidden
      />
    </button>
  );
}

function Label({ n, children, htmlFor }: { n: string; children: React.ReactNode; htmlFor?: string }) {
  const cls = "mb-3 flex items-center gap-3 text-[11px] font-semibold tracking-[0.25em] text-muted uppercase";
  const inner = (
    <>
      <span className="font-display text-sm text-gold">{n}</span>
      {children}
    </>
  );
  return htmlFor ? (
    <label htmlFor={htmlFor} className={cls}>
      {inner}
    </label>
  ) : (
    <legend className={cls}>{inner}</legend>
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
  const shiftTime = shifts.find((s) => s.label === shift)?.time;

  return (
    <section id="trial" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading
          index="03"
          eyebrow="Free Trial Pass"
          title={
            <>
              Your first session
              <br />
              <span className="text-gold">is on us.</span>
            </>
          }
          sub="Pick your goal and shift, add your name — your pass is ready to send on WhatsApp."
        />

        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
            {/* Controls */}
            <div className="grid gap-8 sm:grid-cols-2">
              <fieldset>
                <Label n="01">Your Goal</Label>
                <div className="grid gap-2.5">
                  {goals.map((g) => (
                    <Chip key={g} active={goal === g} onClick={() => setGoal(g)}>
                      {g}
                    </Chip>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <Label n="02">Preferred Shift</Label>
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

              <div className="sm:col-span-2">
                <Label n="03" htmlFor="trial-name">
                  Your Name
                </Label>
                <input
                  id="trial-name"
                  type="text"
                  autoComplete="name"
                  maxLength={40}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Das"
                  className="w-full rounded-md border border-line bg-canvas px-4 py-3.5 text-base text-ink placeholder:text-muted/50 focus:border-gold focus:outline-none"
                />
              </div>
            </div>

            {/* Live ticket */}
            <div className="flex flex-col">
              <div className="relative flex overflow-hidden rounded-lg bg-gold text-canvas">
                {/* perforation notches */}
                <span className="absolute top-1/2 -left-3 h-6 w-6 -translate-y-1/2 rounded-full bg-canvas" aria-hidden />
                <span className="absolute top-1/2 -right-3 h-6 w-6 -translate-y-1/2 rounded-full bg-canvas" aria-hidden />

                <div className="flex-1 p-6 sm:p-7">
                  <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.3em] uppercase">
                    <span>Admit One</span>
                    <span>Free Trial</span>
                  </div>
                  <p className="mt-5 font-display text-[11px] font-bold tracking-[0.3em] uppercase opacity-70">
                    Name
                  </p>
                  <p className="mt-1 truncate font-display text-4xl leading-none font-extrabold tracking-[-0.005em] uppercase">
                    {trimmed || "Your Name"}
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-4 border-t border-dashed border-canvas/30 pt-5">
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.25em] uppercase opacity-70">Goal</p>
                      <p className="mt-1 font-display text-lg leading-tight font-bold uppercase">{goal}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.25em] uppercase opacity-70">Shift</p>
                      <p className="mt-1 font-display text-lg leading-tight font-bold uppercase">{shift}</p>
                      <p className="text-xs font-medium opacity-75">{shiftTime}</p>
                    </div>
                  </div>
                </div>

                <div className="hidden w-16 shrink-0 items-center justify-center border-l border-dashed border-canvas/30 sm:flex">
                  <span className="-rotate-90 font-display text-sm font-extrabold tracking-[0.35em] whitespace-nowrap uppercase">
                    The Fitness Castle
                  </span>
                </div>
              </div>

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
                className={`${btnVariants.steel} mt-4 w-full !whitespace-normal text-center sm:!whitespace-nowrap ${
                  trimmed ? "!bg-ink !text-canvas hover:!bg-white" : "cursor-not-allowed opacity-60"
                }`}
              >
                <MessageCircle size={18} className="shrink-0" aria-hidden />
                Send Trial Request on WhatsApp
              </motion.a>
              <p className="mt-3 text-center text-xs text-muted">
                {trimmed ? "Opens WhatsApp with your pass details." : "Add your name to activate the pass."}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
