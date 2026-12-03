"use client";

import { useState } from "react";
import { AtSign, ExternalLink, Layers, MapPin } from "lucide-react";
import { site } from "@/config/site";
import { ButtonLink } from "./motion";

const QUERY = encodeURIComponent("The Fitness Castle, Thana Rd, Tarakeswar, West Bengal");

export function InteractiveMap() {
  const [view, setView] = useState<"map" | "satellite">("map");

  const embedSrc =
    view === "satellite"
      ? `https://maps.google.com/maps?q=${QUERY}&t=k&z=16&ie=UTF8&iwloc=&output=embed`
      : `https://maps.google.com/maps?q=${QUERY}&t=m&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="surface-steel flex h-full min-h-[420px] flex-col overflow-hidden rounded-lg border border-line">
      {/* Interactive map viewport */}
      <div className="relative min-h-[270px] flex-1 bg-canvas">
        <iframe
          key={view}
          title={`${site.name} — ${site.address}`}
          src={embedSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className={`h-full min-h-[270px] w-full border-0 transition-opacity duration-300 ${
            view === "map"
              ? "invert-[92%] hue-rotate-180 brightness-95 contrast-95 saturate-75"
              : "brightness-95 contrast-105"
          }`}
        />

        {/* Top-left floating pin badge */}
        <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 rounded-md border border-line bg-canvas/90 px-3 py-1.5 text-xs font-semibold text-ink shadow-md">
          <MapPin size={14} className="text-gold" aria-hidden />
          <span>{site.shortAddress}</span>
        </div>

        {/* Top-right Map / Satellite switcher */}
        <div
          role="group"
          aria-label="Map view"
          className="absolute top-3 right-3 flex items-center rounded-md border border-line bg-canvas/90 p-1 shadow-md"
        >
          <button
            type="button"
            onClick={() => setView("map")}
            aria-pressed={view === "map"}
            className={`flex items-center gap-1.5 rounded px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase transition-colors ${
              view === "map" ? "bg-gold text-canvas" : "text-muted hover:text-ink"
            }`}
          >
            <Layers size={12} aria-hidden />
            Map
          </button>
          <button
            type="button"
            onClick={() => setView("satellite")}
            aria-pressed={view === "satellite"}
            className={`rounded px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase transition-colors ${
              view === "satellite" ? "bg-gold text-canvas" : "text-muted hover:text-ink"
            }`}
          >
            Satellite
          </button>
        </div>
      </div>

      {/* In-app browser safe action bar */}
      <div className="border-t border-line bg-surface p-5 sm:p-6">
        <p className="text-[11px] font-semibold tracking-[0.2em] text-gold uppercase">Directions</p>
        <p className="mt-1 font-display text-2xl font-extrabold tracking-tight uppercase">
          {site.shortAddress}
        </p>
        <p className="mt-1 text-xs text-muted">
          Pinch or drag to explore the map, or open directly in Google Maps for turn-by-turn navigation.
        </p>
        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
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
    </div>
  );
}
