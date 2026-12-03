import { Check, MessageCircle } from "lucide-react";
import { inr, plans, site, waLink } from "@/config/site";
import { ButtonLink, MotionCard, Reveal, SectionHeading } from "./motion";

export function Membership() {
  return (
    <section id="membership" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <SectionHeading
          eyebrow="Membership"
          title="Transparent plans. No hidden fees."
          sub="Pick a plan, message us on WhatsApp and start training the same day."
        />

        <div className="grid gap-5 pt-3 md:grid-cols-3 md:items-stretch">
          {plans.map((p, i) => (
            <MotionCard
              key={p.name}
              delay={i * 0.06}
              className={`relative flex flex-col p-6 sm:p-7 ${
                p.popular ? "!border-gold md:-my-3 md:py-10" : ""
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-6 rounded-sm bg-gold px-3 py-1 text-[11px] font-bold tracking-[0.15em] text-canvas uppercase">
                  Most Popular
                </span>
              )}
              <p className="text-xs font-semibold tracking-[0.2em] text-muted uppercase">{p.duration}</p>
              <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight uppercase">{p.name}</h3>
              <div className="mt-5 flex items-end gap-2">
                <span className="font-display text-5xl font-extrabold tracking-tight text-gold">
                  {inr(p.price)}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted">{p.perMonth}</p>

              <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-ink">
                    <Check size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>

              <ButtonLink
                href={waLink(
                  `Hi ${site.name}! I want to join the ${p.name} plan (${inr(p.price)} / ${p.duration}). Please share the next steps.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                variant={p.popular ? "primary" : "steel"}
                className="mt-8 w-full"
              >
                <MessageCircle size={18} aria-hidden />
                Join on WhatsApp
              </ButtonLink>
            </MotionCard>
          ))}
        </div>

        <Reveal className="mt-8 flex flex-col gap-2 rounded-md border border-line bg-surface px-5 py-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            One-time admission fee:{" "}
            <span className="font-semibold text-ink">{inr(site.admissionFee)}</span>{" "}
            <span className="text-muted">(waived on Annual)</span>
          </span>
          <span>Half-yearly plan available at the front desk — ask on WhatsApp.</span>
        </Reveal>
      </div>
    </section>
  );
}
