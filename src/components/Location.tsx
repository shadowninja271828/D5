import Image from "next/image";
import { AtSign, Clock, ExternalLink, MapPin, MessageCircle, Moon, Phone, Sun } from "lucide-react";
import { images, site, waLink } from "@/config/site";
import { ButtonLink, Reveal, SectionHeading } from "./motion";

export function Location() {
  const rows = [
    { icon: Sun, label: "Morning", value: site.hours.morning },
    { icon: Moon, label: "Evening", value: site.hours.evening },
    { icon: Clock, label: "Sunday", value: site.hours.sunday },
  ];

  return (
    <section id="location">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <SectionHeading eyebrow="Location & Hours" title="Find the Castle." />

        <div className="grid gap-5 lg:grid-cols-2">
          {/* Info */}
          <Reveal className="rounded-lg border border-line bg-surface p-6 sm:p-8">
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

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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

          {/* Map card (in-app browser safe — no iframe) */}
          <Reveal delay={0.06} className="relative min-h-[340px] overflow-hidden rounded-lg border border-line bg-surface">
            <Image
              src={images.location}
              alt="Inside a strength training gym"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover opacity-40 grayscale"
            />
            <div className="absolute inset-0 bg-linear-to-t from-canvas via-canvas/70 to-canvas/30" aria-hidden />
            {/* subtle grid to suggest a map */}
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(#F5F5F7 1px, transparent 1px), linear-gradient(90deg, #F5F5F7 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
              aria-hidden
            />
            <div className="relative flex h-full min-h-[340px] flex-col justify-end p-6 sm:p-8">
              <span className="mb-auto inline-flex h-12 w-12 items-center justify-center rounded-md bg-gold text-canvas">
                <MapPin size={24} aria-hidden />
              </span>
              <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Directions</p>
              <p className="mt-2 font-display text-3xl font-extrabold tracking-tight uppercase sm:text-4xl">
                Thana Rd, Tarakeswar
              </p>
              <p className="mt-2 max-w-sm text-sm text-muted">
                Near Tarakeswar Police Station. Two-wheeler parking available outside.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
                  Open in Google Maps
                  <ExternalLink size={16} aria-hidden />
                </ButtonLink>
                <ButtonLink
                  href={`https://instagram.com/${site.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  <AtSign size={16} aria-hidden />
                  {site.instagram}
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
