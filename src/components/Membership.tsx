import { Check, MessageCircle } from "lucide-react";
import { inr, plans, site, waLink } from "@/config/site";
import { ButtonLink, MotionCard, Reveal, SectionHeading } from "./motion";

export function Membership() {
  const base = plans[0].price;

  return (
    <section id="membership" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading
          index="02"
          eyebrow="Membership"
          title={
            <>
              Transparent plans.
              <br />
              <span className="text-muted">No hidden fees.</span>
            </>
          }
          sub="Pick a plan, message us on WhatsApp and start training the same day."
        />

        <div className="grid gap-5 pt-3 md:grid-cols-3 md:items-stretch">
          {plans.map((p, i) => {
            const months = parseInt(p.duration, 10);
            const save = Math.round((1 - p.price / (base * months)) * 100);
            return (
              <MotionCard
                key={p.name}
                delay={i * 0.07}
                className={`relative flex flex-col p-6 sm:p-8 ${
                  p.popular ? "!border-gold/70 md:-my-4 md:py-12" : ""
                }`}
              >
                {p.popular && (
                  <>
                    <span className="absolute inset-x-0 top-0 h-1 rounded-t-lg bg-gold" aria-hidden />
                    <span className="absolute -top-3 left-6 rounded-sm bg-gold px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-canvas uppercase sm:left-8">
                      Most Popular
                    </span>
                  </>
                )}

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.25em] text-muted uppercase">{p.duration}</p>
                    <h3 className="mt-2 font-display text-3xl leading-none font-extrabold tracking-[0.01em] uppercase">
                      {p.name}
                    </h3>
                  </div>
                  {save > 0 && (
                    <span className="rounded-sm border border-gold/30 bg-gold/[0.12] px-2 py-1 text-[10px] font-bold tracking-[0.15em] text-gold uppercase">
                      Save {save}%
                    </span>
                  )}
                </div>

                <div className="mt-8 flex items-start">
                  <span className="mt-2 mr-1 font-display text-2xl font-bold text-gold">₹</span>
                  <span className="font-display text-7xl leading-none font-extrabold tracking-[-0.02em] text-ink">
                    {p.price.toLocaleString("en-IN")}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted">
                  Works out to <span className="text-ink">{p.perMonth}</span>
                </p>

                <ul className="mt-8 flex-1 space-y-3.5 border-t border-dashed border-line pt-7">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-ink/90">
                      <Check size={16} className="mt-0.5 shrink-0 text-gold" strokeWidth={2.5} aria-hidden />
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
                  className="mt-9 w-full"
                >
                  <MessageCircle size={18} aria-hidden />
                  Join on WhatsApp
                </ButtonLink>
              </MotionCard>
            );
          })}
        </div>

        <Reveal className="mt-12 grid gap-4 border-y border-line py-6 text-sm text-muted sm:grid-cols-2">
          <p>
            <span className="mr-2 font-display text-xs tracking-[0.2em] text-gold uppercase">Admission</span>
            One-time <span className="font-semibold text-ink">{inr(site.admissionFee)}</span> — waived on Annual.
          </p>
          <p className="sm:text-right">
            <span className="mr-2 font-display text-xs tracking-[0.2em] text-gold uppercase">Half-Yearly</span>
            Available at the front desk — ask on WhatsApp.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
