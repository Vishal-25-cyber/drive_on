"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Navigation, Phone } from "lucide-react";
import { COIMBATORE_AREAS } from "@/lib/constants";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface CoimbatoreCoverageMapProps {
  variant?: "editorial" | "contact";
}

export function CoimbatoreCoverageMap({
  variant = "editorial",
}: CoimbatoreCoverageMapProps) {
  const [selectedName, setSelectedName] = useState<string>(
    COIMBATORE_AREAS[7]?.name ?? "Race Course"
  );

  const selectedArea =
    COIMBATORE_AREAS.find((a) => a.name === selectedName) ??
    COIMBATORE_AREAS[0];

  const isContact = variant === "contact";

  return (
    <div
      className={cn(
        "grid gap-8 lg:grid-cols-12 lg:items-stretch",
        isContact ? "rounded-sm border border-charcoal/15 bg-pure p-5 sm:p-8" : ""
      )}
    >
      {/* Interactive SVG Coverage Radar of Coimbatore */}
      <div className="relative overflow-hidden rounded-sm border border-gold/25 bg-charcoal p-5 text-ivory sm:p-7 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ivory/10 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              Interactive Coverage Atlas
            </p>
            <h3 className="mt-1 font-display text-2xl font-medium text-ivory">
              Coimbatore Dispatch Zones
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-sm border border-gold/30 bg-burgundy/60 px-3 py-1 font-mono text-[11px] text-ivory">
            <Navigation className="h-3 w-3 text-gold" aria-hidden="true" />
            14 Key Hubs
          </span>
        </div>

        <div className="relative mt-5 aspect-[16/11] w-full overflow-hidden rounded-sm border border-ivory/10 bg-charcoal-soft">
          {/* Subtle Architectural Grid & Ring Arterials */}
          <svg
            viewBox="0 0 100 90"
            className="h-full w-full"
            role="img"
            aria-label="Interactive Coimbatore service neighborhoods map"
          >
            <defs>
              <radialGradient id="cbGlow" cx="52%" cy="52%" r="55%">
                <stop offset="0%" stopColor="#521526" stopOpacity="0.45" />
                <stop offset="65%" stopColor="#171719" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#171719" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="100" height="90" fill="#1b1b1e" />
            <rect width="100" height="90" fill="url(#cbGlow)" />

            {/* Subtle compass grid */}
            {[20, 40, 60, 80].map((x) => (
              <line
                key={`vx-${x}`}
                x1={x}
                y1="0"
                x2={x}
                y2="90"
                stroke="#F6F1E8"
                strokeOpacity="0.05"
                strokeWidth="0.25"
              />
            ))}
            {[20, 45, 70].map((y) => (
              <line
                key={`hy-${y}`}
                x1="0"
                y1={y}
                x2="100"
                y2={y}
                stroke="#F6F1E8"
                strokeOpacity="0.05"
                strokeWidth="0.25"
              />
            ))}

            {/* Major Coimbatore Corridors (Avinashi Rd, Trichy Rd, Mettupalayam Rd, Sathy Rd) */}
            <path
              d="M 14 46 Q 42 48 92 41"
              stroke="#C6A36A"
              strokeOpacity="0.28"
              strokeWidth="0.5"
              strokeDasharray="1.5 1.2"
              fill="none"
            />
            <path
              d="M 50 47 L 64 16"
              stroke="#C6A36A"
              strokeOpacity="0.24"
              strokeWidth="0.45"
              strokeDasharray="1.5 1.2"
              fill="none"
            />
            <path
              d="M 48 47 L 75 75"
              stroke="#C6A36A"
              strokeOpacity="0.22"
              strokeWidth="0.45"
              strokeDasharray="1.5 1.2"
              fill="none"
            />
            <path
              d="M 50 47 L 34 36"
              stroke="#C6A36A"
              strokeOpacity="0.22"
              strokeWidth="0.45"
              strokeDasharray="1.5 1.2"
              fill="none"
            />

            {/* Concentric City Rings */}
            <circle
              cx="52"
              cy="50"
              r="18"
              stroke="#C6A36A"
              strokeOpacity="0.16"
              strokeWidth="0.3"
              fill="none"
            />
            <circle
              cx="52"
              cy="50"
              r="34"
              stroke="#C6A36A"
              strokeOpacity="0.12"
              strokeWidth="0.3"
              fill="none"
            />

            {COIMBATORE_AREAS.map((area) => {
              const isSelected = area.name === selectedArea.name;
              return (
                <g
                  key={area.name}
                  className="cursor-pointer"
                  onClick={() => setSelectedName(area.name)}
                >
                  {isSelected ? (
                    <circle
                      cx={area.coordinates.x}
                      cy={area.coordinates.y}
                      r="3.8"
                      fill="#C6A36A"
                      fillOpacity="0.22"
                    />
                  ) : null}
                  <circle
                    cx={area.coordinates.x}
                    cy={area.coordinates.y}
                    r={isSelected ? "1.9" : "1.25"}
                    fill={isSelected ? "#C6A36A" : "#F6F1E8"}
                    stroke={isSelected ? "#521526" : "#171719"}
                    strokeWidth="0.45"
                  />
                  <text
                    x={area.coordinates.x}
                    y={area.coordinates.y - 2.6}
                    textAnchor="middle"
                    fill={isSelected ? "#C6A36A" : "#F6F1E8"}
                    fillOpacity={isSelected ? 1 : 0.72}
                    fontSize={isSelected ? "2.8" : "2.15"}
                    fontWeight={isSelected ? "700" : "500"}
                  >
                    {area.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <p className="mt-3 text-xs text-ivory/60">
          Select any locality marker or chip to inspect dispatch coverage across
          Coimbatore city and nearby areas.
        </p>
      </div>

      {/* Selected Neighborhood Details + Location Chips */}
      <div className="flex flex-col justify-between gap-6 lg:col-span-5">
        <div className="rounded-sm border border-charcoal/15 bg-pure p-6 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {selectedArea.zone} Coimbatore
            </span>
            <span className="font-mono text-[11px] text-charcoal/55">
              Active Zone
            </span>
          </div>

          <h4 className="mt-2 font-display text-3xl font-semibold text-charcoal">
            {selectedArea.name}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
            {selectedArea.highlights}. Acting drivers, night safe drives, and
            valet teams dispatch directly to residences, offices, hotels, and
            venues here.
          </p>

          <div className="mt-5 flex flex-wrap gap-3 border-t border-charcoal/10 pt-5">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 rounded-sm bg-burgundy px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-burgundy-deep"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Book for {selectedArea.name}</span>
            </a>
            <Link
              href={`/contact?area=${encodeURIComponent(selectedArea.name)}#enquiry-form`}
              className="inline-flex items-center gap-1.5 rounded-sm border border-charcoal/25 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-charcoal transition-colors hover:border-burgundy hover:text-burgundy"
            >
              <span>Request Dispatch</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal/65">
            All Covered Localities
          </p>
          <div className="flex flex-wrap gap-2">
            {COIMBATORE_AREAS.map((area) => {
              const active = area.name === selectedArea.name;
              return (
                <button
                  key={area.name}
                  type="button"
                  onClick={() => setSelectedName(area.name)}
                  aria-pressed={active}
                  className={cn(
                    "rounded-sm border px-3 py-1.5 text-xs font-medium transition-all",
                    active
                      ? "border-burgundy bg-burgundy text-ivory shadow-sm"
                      : "border-charcoal/15 bg-pure text-charcoal/80 hover:border-gold hover:text-charcoal"
                  )}
                >
                  {area.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
