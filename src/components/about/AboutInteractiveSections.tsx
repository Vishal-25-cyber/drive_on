"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CarFront,
  CheckCircle2,
  Clock,
  ReceiptText,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { CORE_VALUES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const VALUE_META = [
  { Icon: ShieldCheck, tag: "Core Discipline" },
  { Icon: CarFront, tag: "Vehicle Care" },
  { Icon: ReceiptText, tag: "Upfront Transparency" },
  { Icon: Clock, tag: "Reliable Dispatch" },
] as const;

const INDIVIDUAL_SCENARIOS = [
  { label: "Outings", href: "/services#acting-driver" },
  { label: "Office Travel", href: "/services#acting-driver" },
  { label: "Airport Trips", href: "/services#acting-driver" },
  { label: "Outstation Trips", href: "/services#outstation-driver" },
  { label: "Senior Citizens", href: "/services#acting-driver" },
  { label: "Night Drives", href: "/services#night-safe-drive" },
] as const;

const VENUE_SCENARIOS = [
  { label: "Valet Parking", href: "/services#valet-parking" },
  { label: "Guest Parking Help", href: "/services#valet-parking" },
  { label: "Wedding Parking", href: "/services#wedding-event-parking" },
  { label: "Event Coordination", href: "/services#wedding-event-parking" },
] as const;

export function AboutValuesInteractive() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentValue = CORE_VALUES[activeIndex] ?? CORE_VALUES[0];
  const currentMeta = VALUE_META[activeIndex] ?? VALUE_META[0];
  const ActiveIcon = currentMeta.Icon;

  return (
    <section
      aria-labelledby="values-heading"
      className="flex items-center border-t border-charcoal/10 bg-pure py-12 sm:py-14 lg:min-h-[calc(100svh-68px)]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left: Interactive 4-Principle Selector */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold-dark" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark">
                What We Stand For
              </span>
            </div>

            <h2
              id="values-heading"
              className="mt-3 font-display text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl"
            >
              Four Pillars Behind Every Handover
            </h2>

            <div className="mt-7 space-y-2.5">
              {CORE_VALUES.map((value, idx) => {
                const Icon = VALUE_META[idx]?.Icon ?? ShieldCheck;
                const selected = idx === activeIndex;
                return (
                  <button
                    key={value.title}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={selected}
                    className={cn(
                      "flex w-full items-center justify-between gap-4 border px-5 py-4 text-left transition-all duration-150",
                      selected
                        ? "border-gold bg-charcoal text-ivory shadow-md"
                        : "border-charcoal/15 bg-ivory/75 text-charcoal hover:border-gold hover:bg-ivory"
                    )}
                  >
                    <span className="flex items-center gap-3.5">
                      <span
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border",
                          selected
                            ? "border-gold bg-gold text-charcoal"
                            : "border-charcoal/15 bg-pure text-gold-dark"
                        )}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>
                        <span
                          className={cn(
                            "block font-mono text-[10px]",
                            selected ? "text-gold" : "text-gold-dark"
                          )}
                        >
                          {value.number}
                        </span>
                        <span className="font-display text-2xl font-medium">
                          {value.title}
                        </span>
                      </span>
                    </span>

                    <ArrowRight
                      className={cn(
                        "h-4 w-4 shrink-0 transition-transform",
                        selected ? "translate-x-0.5 text-gold" : "text-charcoal/35"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Charcoal & Champagne Gold Principle Spotlight */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden border border-gold/40 bg-charcoal p-8 text-ivory shadow-2xl sm:p-10 lg:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(198,163,106,0.18),transparent_60%)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-6 bottom-2 select-none font-display text-[8rem] leading-none font-semibold text-gold/10 sm:text-[10rem]"
              >
                {currentValue.number}
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentValue.number}
                  initial={{ opacity: 0.35, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0.35 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="relative z-10 min-h-[230px]"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 border border-gold/45 bg-charcoal-soft px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                      <ActiveIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{currentMeta.tag}</span>
                    </span>
                    <span className="font-mono text-xs text-gold/80">
                      {currentValue.number} / 04
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-4xl font-medium text-ivory sm:text-5xl">
                    {currentValue.title}
                  </h3>

                  <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
                    {currentValue.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutAudienceWings() {
  return (
    <section
      aria-label="Customers we serve"
      className="flex items-center border-t border-charcoal/10 bg-ivory py-12 sm:py-14 lg:min-h-[calc(100svh-68px)]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark">
              Who We Serve
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
              Car Owners &amp; Venue Hosts
            </h2>
          </div>
          <Link
            href="/why-choose-us"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal hover:text-gold-dark"
          >
            <span>Inspect Safety Process</span>
            <ArrowRight className="h-4 w-4 text-gold-dark" aria-hidden="true" />
          </Link>
        </div>

        {/* Twin Contrasting Wings (Pure White vs Charcoal Black + Gold) */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left Wing: For Individuals */}
          <div className="flex flex-col justify-between border border-charcoal/15 bg-pure p-6 shadow-sm sm:p-8">
            <div>
              <div className="relative aspect-[16/9] overflow-hidden bg-charcoal">
                <Image
                  src="/images/driveon-service-acting.jpg"
                  alt="Drive ON acting driver ready beside a client car on a sunny Coimbatore road"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-2 bg-pure/95 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal">
                  <UserCheck className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                  For Individuals
                </span>
              </div>

              <h3 className="mt-5 font-display text-3xl font-semibold text-charcoal">
                Acting Drivers for Your Own Car
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-charcoal/80">
                Acting drivers for outings, office travel, airport trips,
                outstation trips, senior citizens and night drives.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {INDIVIDUAL_SCENARIOS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 border border-charcoal/15 bg-ivory px-3 py-1.5 text-xs font-medium text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-gold"
                  >
                    <CheckCircle2
                      className="h-3 w-3 text-gold-dark group-hover:text-gold"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-charcoal/10 pt-5">
              <Link
                href="/services#acting-driver"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal hover:text-gold-dark"
              >
                <span>Explore Personal Driver Services</span>
                <ArrowUpRight className="h-4 w-4 text-gold-dark" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Wing: For Venues & Organisers (Charcoal & Champagne Gold) */}
          <div className="flex flex-col justify-between border border-gold/40 bg-charcoal p-6 text-ivory shadow-xl sm:p-8">
            <div>
              <div className="relative aspect-[16/9] overflow-hidden border border-gold/30 bg-charcoal-soft">
                <Image
                  src="/images/driveon-service-valet.jpg"
                  alt="Drive ON valet attendant holding a numbered key tag outside a boutique hotel entrance in Coimbatore"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-2 bg-charcoal/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  For Venues &amp; Organisers
                </span>
              </div>

              <h3 className="mt-5 font-display text-3xl font-semibold text-ivory">
                Valet &amp; Event Parking Teams
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-ivory/85">
                Valet parking, guest parking help, and wedding and event parking
                management.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {VENUE_SCENARIOS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 border border-gold/35 bg-charcoal-soft px-3 py-1.5 text-xs font-medium text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
                  >
                    <CheckCircle2
                      className="h-3 w-3 text-gold transition-colors group-hover:text-charcoal"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-ivory/15 pt-5">
              <Link
                href="/services#valet-parking"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold hover:text-ivory"
              >
                <span>Explore Valet &amp; Event Operations</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
