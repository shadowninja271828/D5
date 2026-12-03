import { Clock, MapPin, MessageCircle, Moon, Phone, Sun } from "lucide-react";
import { site, waLink } from "@/config/site";
import { InteractiveMap } from "./InteractiveMap";
import { ButtonLink, Reveal, SectionHeading } from "./motion";

export function Location() {
  const rows = [
    { icon: Sun, label: "Morning", value: site.hours.morning },
    { icon: Moon, label: "Evening", value: site.hours.evening },
    { icon: Clock, label: "Sunday", value: site.hours.sunday },
  ];

  return (
    <section id="location">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading
          index="04"
          eyebrow="Location & Hours"
          title={
            <>
              Find the <span className="text-gold">Castle.</span>
            </>
          }
          sub="Right on Thana Rd — easy to reach from anywhere in Tarakeswar."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {/* Info */}
          <Reveal className="surface-steel flex flex-col rounded-lg border border-line p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <MapPin size={22} className="mt-1 shrink-0 text-gold" aria-hidden />
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight uppercase">{site.name}</h3>
                <p className="mt-1 text-muted">{site.address}</p>
              </div>
            </div>

            <dl className="mt-8 divide-y divide-line border-y border-line">
              {rows.map((r) => (
                <div key={r.label} className="flex items-center justify-between gap-4 py-4">
                  <dt className="flex items-center gap-3 text-sm font-semibold tracking-wide uppercase">
                    <r.icon size={18} className="text-muted" aria-hidden />
                    {r.label}
                  </dt>
                  <dd className="text-right text-sm text-ink">{r.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-muted">{site.hours.holidays}</p>

            <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
              <ButtonLink
                href={waLink(`Hi ${site.name}! I have a question about membership.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} aria-hidden />
                WhatsApp Us
              </ButtonLink>
              <ButtonLink href={`tel:${site.phone}`} variant="secondary">
                <Phone size={18} aria-hidden />
                Call {site.whatsappDisplay}
              </ButtonLink>
            </div>
          </Reveal>

          {/* Interactive Map + In-app browser safe Directions bar */}
          <Reveal delay={0.06}>
            <InteractiveMap />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
