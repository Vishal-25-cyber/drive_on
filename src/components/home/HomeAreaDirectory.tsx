"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Compass, MapPin, Phone } from "lucide-react";
import { COIMBATORE_AREAS } from "@/lib/constants";
import { siteConfig } from "@/lib/site-config";
import type { CoimbatoreArea } from "@/types";
import { cn } from "@/lib/utils";

const ZONES: Array<{
  zone: CoimbatoreArea["zone"];
  label: string;
}> = [
  { zone: "Central", label: "Central Hub" },
  { zone: "North", label: "North Corridor" },
  { zone: "East", label: "East & Airport" },
  { zone: "West", label: "West Residential" },
  { zone: "South", label: "South Gateways" },
];

export function HomeAreaDirectory() {
  const [selectedName, setSelectedName] = useState<string>("Race Course");
  const activeArea =
    COIMBATORE_AREAS.find((area) => area.name === selectedName) ??
    COIMBATORE_AREAS[0];

  return (
    <section
      aria-labelledby="coimbatore-areas-heading"
      className="bg-pure py-14 sm:py-16 lg:flex lg:min-h-[calc(100svh-68px)] lg:items-center"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-burgundy sm:text-sm">
              Area of Service
            </p>
            <h2
              id="coimbatore-areas-heading"
              className="mt-2.5 font-display text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl lg:text-[3.25rem]"
            >
              Serving Coimbatore &amp; Nearby Areas
            </h2>
          </div>

          <Link
            href="/services#area-of-service"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-burgundy transition-colors hover:text-charcoal"
          >
            <span>Interactive Coverage Map</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Left: 5-Zone Gazetteer | Right: Selected Locality Panel */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* 5-Zone Architectural Directory */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {ZONES.map((group, idx) => {
              const zoneAreas = COIMBATORE_AREAS.filter(
                (area) => area.zone === group.zone
              );
              const isWide = idx === 3;

              return (
                <div
                  key={group.zone}
                  className={cn("bg-ivory p-6 sm:p-7", isWide ? "lg:col-span-2" : "")}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-burgundy">
                      {group.label}
                    </span>
                    <span className="font-mono text-xs text-charcoal/45">
                      0{idx + 1}
                    </span>
                  </div>

                  <ul
                    className={cn(
                      "mt-4 gap-2.5",
                      isWide ? "grid sm:grid-cols-3" : "flex flex-col"
                    )}
                  >
                    {zoneAreas.map((area) => {
                      const active = area.name === activeArea.name;
                      return (
                        <li key={area.name}>
                          <button
                            type="button"
                            onClick={() => setSelectedName(area.name)}
                            aria-pressed={active}
                            className={cn(
                              "group flex w-full items-center justify-between gap-2 rounded-sm px-3.5 py-2.5 text-left text-sm transition-colors",
                              active
                                ? "bg-charcoal font-medium text-gold"
                                : "bg-pure/85 text-charcoal hover:bg-pure hover:text-burgundy"
                            )}
                          >
                            <span className="inline-flex items-center gap-2 truncate">
                              <MapPin
                                className={cn(
                                  "h-3.5 w-3.5 shrink-0",
                                  active ? "text-gold" : "text-burgundy/65"
                                )}
                                aria-hidden="true"
                              />
                              <span className="truncate">{area.name}</span>
                            </span>
                            <ArrowUpRight
                              className={cn(
                                "h-3.5 w-3.5 shrink-0 transition-transform",
                                active
                                  ? "text-gold"
                                  : "text-charcoal/30 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-burgundy"
                              )}
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Right Side: Selected Area Spotlight */}
          <div className="flex flex-col justify-between bg-charcoal p-8 text-ivory sm:p-10 lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeArea.name}
                initial={{ opacity: 0.35, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0.35 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    <span>{activeArea.zone} Coimbatore</span>
                  </span>
                  <span className="bg-burgundy/80 px-2.5 py-1 font-mono text-[11px] text-ivory">
                    Selected
                  </span>
                </div>

                <h3 className="mt-6 font-display text-4xl font-medium text-ivory sm:text-5xl">
                  {activeArea.name}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-ivory/85 sm:text-base">
                  {activeArea.highlights}. Acting drivers, night safe drives,
                  and valet teams available across {activeArea.name}.
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 space-y-3">
              <Link
                href={`/contact?area=${encodeURIComponent(activeArea.name)}#enquiry-form`}
                className="inline-flex w-full items-center justify-between rounded-sm bg-burgundy px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-burgundy-deep"
              >
                <span>Book for {activeArea.name}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex w-full items-center justify-between rounded-sm border border-gold/40 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:bg-gold hover:text-charcoal"
              >
                <span>Call {siteConfig.contact.phoneDisplay}</span>
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
