"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

const btnBase =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md px-6 py-3.5 text-sm font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-50";

export const btnVariants = {
  primary: `${btnBase} bg-gold text-canvas hover:bg-gold-hover`,
  secondary: `${btnBase} border border-steel bg-transparent text-ink hover:border-gold/60 hover:text-gold`,
  steel: `${btnBase} bg-steel text-ink hover:bg-[#3a404a]`,
} as const;

type BtnProps = HTMLMotionProps<"a"> & {
  variant?: keyof typeof btnVariants;
  className?: string;
  children: ReactNode;
};

/** Anchor styled as a button with a subtle tap scale. */
export function ButtonLink({ variant = "primary", className = "", children, ...rest }: BtnProps) {
  const reduce = useReducedMotion();
  return (
    <motion.a
      whileTap={reduce ? undefined : { scale: 0.98 }}
      className={`${btnVariants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </motion.a>
  );
}

/** Scroll reveal: 16px rise, fires once when 20% visible. */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Card with scroll reveal + hover lift and gold border highlight. */
export function MotionCard({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`surface-steel group rounded-lg border border-line transition-colors duration-300 hover:border-gold/60 ${className}`}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      whileHover={reduce ? undefined : { y: -3 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  sub,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  sub?: string;
}) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <div className="mb-6 flex items-center gap-4 text-xs font-semibold tracking-[0.25em] uppercase">
        <span className="font-display text-sm tracking-[0.15em] text-gold">{index}</span>
        <span className="h-px flex-1 bg-line" aria-hidden />
        <span className="text-muted">{eyebrow}</span>
      </div>
      <div className="grid gap-5 md:grid-cols-[1.4fr_1fr] md:items-end md:gap-12">
        <h2 className="font-display text-[2.6rem] leading-[0.92] font-extrabold tracking-[-0.01em] uppercase sm:text-6xl">
          {title}
        </h2>
        {sub && <p className="max-w-md text-base leading-relaxed text-muted md:pb-1.5 md:justify-self-end">{sub}</p>}
      </div>
    </Reveal>
  );
}

