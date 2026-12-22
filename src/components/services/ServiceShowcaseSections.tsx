"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Car,
  Mail,
  Phone,
} from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site-config";
import type { ServiceItem } from "@/types";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/shared/MotionPrimitives";
import { WhatsAppIcon } from "@/components/shared/ActionButtons";

type CategoryFilter = "All" | ServiceItem["category"];

const CATEGORY_TABS: { value: CategoryFilter; label: string }[] = [
  { value: "All", label: "All Services (5)" },
  { value: "Personal Chauffeur", label: "For Your Car" },
  { value: "Hospitality & Events", label: "Venues & Events" },
];

function ZigzagActions({
  service,
  tone = "light",
}: {
  service: ServiceItem;
  tone?: "light" | "dark";
}) {
  const enquiryHref = `/contact?service=${encodeURIComponent(service.title)}#enquiry-form`;
  const isDark = tone === "dark";

  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      {siteConfig.contact.emailHref ? (
        <a
          href={`${siteConfig.contact.emailHref}?subject=${encodeURIComponent(`Drive ON Enquiry: ${service.title}`)}`}
          className={cn(
            "inline-flex items-center gap-2 rounded-sm px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors",
            isDark
              ? "bg-gold text-charcoal hover:bg-ivory"
              : "bg-burgundy text-ivory hover:bg-burgundy-deep"
          )}
        >
          <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Book / Enquire</span>
        </a>
      ) : (
        <Link
          href={enquiryHref}
          className={cn(
            "inline-flex items-center gap-2 rounded-sm px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors",
            isDark
              ? "bg-gold text-charcoal hover:bg-ivory"
              : "bg-burgundy text-ivory hover:bg-burgundy-deep"
          )}
        >
          <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Book / Enquire</span>
        </Link>
      )}

      <a
        href={siteConfig.contact.phoneHref}
        className={cn(
          "inline-flex items-center gap-2 rounded-sm border px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors",
          isDark
            ? "border-ivory/35 text-ivory hover:border-gold hover:text-gold"
            : "border-charcoal/25 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory"
        )}
      >
        <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Call {siteConfig.contact.phoneDisplay}</span>
      </a>

      <a
        href={buildWhatsAppUrl(
          `Hello Drive ON, I would like to book ${service.title} in Coimbatore.`
        )}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex items-center gap-1 px-2 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors",
          isDark
            ? "text-gold hover:text-ivory"
            : "text-burgundy hover:text-charcoal"
        )}
      >
        <WhatsAppIcon className="h-3.5 w-3.5" />
        <span>WhatsApp</span>
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </div>
  );
}

export function ServiceShowcaseSections() {
  const [filter, setFilter] = useState<CategoryFilter>("All");

  const visibleServices =
    filter === "All"
      ? SERVICES
      : SERVICES.filter((service) => service.category === filter);

  // Ensure deep-links (/services#valet-parking etc.) stay unhidden even if filtered
  useEffect(() => {
    const syncHashVisibility = () => {
      const hashId = window.location.hash.replace(/^#/, "");
      if (SERVICES.some((service) => service.id === hashId)) {
        setFilter("All");
      }
    };
    syncHashVisibility();
    window.addEventListener("hashchange", syncHashVisibility);
    return () => window.removeEventListener("hashchange", syncHashVisibility);
  }, []);

  return (
    <>
      {/* ================================================================= */}
      {/* HERO: MATCHES HOME HERO PROPORTIONS — CLEAN EDITORIAL SPLIT       */}
      {/* ================================================================= */}
      <section className="relative flex min-h-[calc(100dvh-68px)] items-center overflow-hidden bg-ivory text-charcoal">
        {/* Obsidian Charcoal & Champagne Gold Architectural Backdrop on Right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[36%] overflow-hidden bg-charcoal lg:block"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_45%,rgba(198,163,106,0.22),transparent_68%)]" />
          <svg
            className="h-full w-full opacity-20"
            viewBox="0 0 400 800"
            fill="none"
            preserveAspectRatio="none"
          >
            <line x1="80" y1="0" x2="80" y2="800" stroke="#C6A36A" strokeWidth="1" />
            <line
              x1="200"
              y1="0"
              x2="200"
              y2="800"
              stroke="#C6A36A"
              strokeWidth="0.6"
              strokeDasharray="4 6"
            />
            <line x1="320" y1="0" x2="320" y2="800" stroke="#C6A36A" strokeWidth="1" />
            <circle cx="260" cy="400" r="240" stroke="#C6A36A" strokeWidth="0.8" />
            <circle cx="260" cy="400" r="340" stroke="#C6A36A" strokeWidth="0.5" />
          </svg>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-[36%] hidden w-px bg-gold/65 lg:block"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left Minimal Narrative — Strictly What Drive ON Offers */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-gold-dark" />
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rotate-45 bg-burgundy"
                />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark sm:text-xs">
                  Coimbatore &bull; Our Services
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-charcoal sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem]">
                Start your drive{" "}
                <span className="mt-1 block italic text-gold-dark">
                  at your place.
                </span>
              </h1>

              <p className="mt-6 max-w-lg border-l-2 border-gold/70 pl-5 text-base leading-[1.75] text-charcoal/80 sm:text-[17px]">
                Trained acting drivers for your own car and uniformed valet
                teams for hotels, restaurants, weddings, and events in
                Coimbatore.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <Link
                  href="/contact#enquiry-form"
                  className="group inline-flex items-center gap-3 rounded-sm bg-burgundy px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory shadow-lg shadow-charcoal/15 transition-colors hover:bg-burgundy-deep sm:text-[13px]"
                >
                  <span>Book a Driver</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <a
                  href="#services-zigzag"
                  className="group inline-flex items-center gap-2 border-b border-charcoal/40 pb-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors hover:border-gold-dark hover:text-gold-dark sm:text-[13px]"
                >
                  <span>View Our 5 Services</span>
                  <ArrowDown
                    className="h-4 w-4 text-gold-dark transition-transform duration-150 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </motion.div>

            {/* Right Clean Unobstructed Pure-White Gallery Frame */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="relative mx-auto max-w-2xl lg:ml-auto lg:max-w-[680px]">
                <div className="relative bg-pure p-2.5 shadow-2xl shadow-charcoal/25 ring-1 ring-gold/60 sm:p-3.5">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
                    <Image
                      src="/images/driveon-service-valet.jpg"
                      alt="Uniformed Drive ON valet attendant receiving a guest car under warm hospitality lights in Coimbatore"
                      fill
                      preload
                      sizes="(max-width: 1024px) 100vw, 680px"
                      className="object-cover object-[center_26%]"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* ZIGZAG SERVICE TIMELINE — FIVE SERVICES ONLY, UNIQUE EDITORIAL    */}
      {/* ================================================================= */}
      <section
        id="services-zigzag"
        aria-labelledby="services-zigzag-heading"
        className="scroll-mt-[68px] border-t border-charcoal/10 bg-pure py-14 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
          {/* Header + Clean Category Filter */}
          <div className="flex flex-col justify-between gap-6 border-b border-charcoal/15 pb-8 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-px w-6 bg-gold-dark" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-burgundy">
                  Available Services
                </span>
              </div>
              <h2
                id="services-zigzag-heading"
                className="mt-2.5 font-display text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl"
              >
                Five Specialized Services
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter services by customer type"
              className="inline-flex flex-wrap gap-1.5 border border-charcoal/15 bg-ivory p-1"
            >
              {CATEGORY_TABS.map((tab) => {
                const selected = filter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setFilter(tab.value)}
                    className={cn(
                      "px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors",
                      selected
                        ? "bg-charcoal text-gold"
                        : "text-charcoal/75 hover:bg-pure hover:text-charcoal"
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Architectural Alternating Zigzag with Central Champagne-Gold Thread */}
          <div className="relative mt-14 space-y-14 sm:space-y-16 lg:space-y-20">
            {/* Desktop Central Connecting Spine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-10 bottom-10 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-gold/20 via-gold/65 to-gold/20 lg:block"
            />

            {visibleServices.map((service, index) => {
              const isPhotoLeft = index % 2 === 0;
              const isCharcoalCard = index % 2 === 1;
              const isPersonal = service.category === "Personal Chauffeur";

              return (
                <Reveal key={service.id} direction="up">
                  <article
                    id={service.id}
                    className="relative grid scroll-mt-24 gap-8 lg:grid-cols-12 lg:items-center lg:gap-0"
                  >
                    {/* Centered Desktop Milestone Node Along Spine */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-1/2 z-20 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-ivory font-mono text-xs font-semibold text-charcoal shadow-md lg:flex"
                    >
                      {service.number}
                    </div>

                    {/* Photo Wing */}
                    <div
                      className={cn(
                        "order-1 lg:col-span-6",
                        isPhotoLeft
                          ? "lg:order-1 lg:pr-14"
                          : "lg:order-2 lg:pl-14"
                      )}
                    >
                      <div className="group relative bg-ivory p-2.5 shadow-xl shadow-charcoal/10 ring-1 ring-gold/55 sm:p-3">
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
                          <Image
                            src={service.image}
                            alt={service.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 46vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 bg-charcoal/90 px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.16em] text-gold">
                            <span>{service.number}</span>
                            <span aria-hidden="true">&bull;</span>
                            <span>{service.category}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Narrative Wing */}
                    <div
                      className={cn(
                        "order-2 lg:col-span-6",
                        isPhotoLeft
                          ? "lg:order-2 lg:pl-14"
                          : "lg:order-1 lg:pr-14"
                      )}
                    >
                      <div
                        className={cn(
                          "relative p-7 sm:p-9",
                          isCharcoalCard
                            ? "border border-gold/45 bg-charcoal text-ivory shadow-xl"
                            : "border border-charcoal/15 bg-ivory text-charcoal"
                        )}
                      >
                        <div className="flex items-center justify-between gap-4">
                          <span
                            className={cn(
                              "inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em]",
                              isCharcoalCard ? "text-gold" : "text-burgundy"
                            )}
                          >
                            {isPersonal ? (
                              <Car className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Building2
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            )}
                            <span>{service.accentLabel}</span>
                          </span>

                          <span
                            className={cn(
                              "font-display text-3xl font-semibold leading-none",
                              isCharcoalCard
                                ? "text-gold/30"
                                : "text-charcoal/15"
                            )}
                          >
                            {service.number}
                          </span>
                        </div>

                        <h3
                          className={cn(
                            "mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl",
                            isCharcoalCard ? "text-ivory" : "text-charcoal"
                          )}
                        >
                          {service.title}
                        </h3>

                        <p
                          className={cn(
                            "mt-3 border-l-2 pl-4 text-base leading-relaxed sm:text-lg",
                            isCharcoalCard
                              ? "border-gold/70 text-ivory/85"
                              : "border-gold text-charcoal/80"
                          )}
                        >
                          {service.description}
                        </p>

                        <ZigzagActions
                          service={service}
                          tone={isCharcoalCard ? "dark" : "light"}
                        />
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
