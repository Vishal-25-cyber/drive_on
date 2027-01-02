"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export function HomeHero() {
  return (
    <section className="relative flex min-h-[calc(100dvh-64px)] items-center overflow-hidden bg-ivory text-charcoal">
      {/* Bespoke Obsidian-Charcoal & Champagne Gold Architectural Backdrop on Right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[36%] overflow-hidden bg-charcoal lg:block"
      >
        {/* Warm champagne ambient glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_45%,rgba(198,163,106,0.22),transparent_68%)]" />
        {/* Precision architectural hairline geometry */}
        <svg
          className="h-full w-full opacity-20"
          viewBox="0 0 400 800"
          fill="none"
          preserveAspectRatio="none"
        >
          <line x1="80" y1="0" x2="80" y2="800" stroke="#C6A36A" strokeWidth="1" />
          <line x1="200" y1="0" x2="200" y2="800" stroke="#C6A36A" strokeWidth="0.6" strokeDasharray="4 6" />
          <line x1="320" y1="0" x2="320" y2="800" stroke="#C6A36A" strokeWidth="1" />
          <circle cx="260" cy="400" r="240" stroke="#C6A36A" strokeWidth="0.8" />
          <circle cx="260" cy="400" r="340" stroke="#C6A36A" strokeWidth="0.5" />
        </svg>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-[36%] hidden w-px bg-gold/65 lg:block"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Editorial Typography on Warm Ivory */}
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
                Happy Rides. Trusted Drivers.
              </span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.04] tracking-tight text-charcoal sm:text-5xl lg:text-[3.5rem] xl:text-[4.15rem]">
              <span className="block">Acting Driver &amp; Valet</span>{" "}
              <span className="mt-1 block italic text-gold-dark">
                Parking in Coimbatore.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-[1.75] text-charcoal/80 sm:text-[17px]">
              HAPYRYD provides trained acting drivers for your own car—from
              daily local commutes and night safe drives to outstation
              trips—alongside uniformed valet parking for hotels, restaurants,
              weddings, and corporate events in Coimbatore.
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

              <Link
                href="/services"
                className="group inline-flex items-center gap-2 border-b border-charcoal/40 pb-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors hover:border-gold-dark hover:text-gold-dark sm:text-[13px]"
              >
                <span>Explore Services</span>
                <ArrowUpRight
                  className="h-4 w-4 text-gold-dark transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>

          {/* Right Unobstructed 16:9 Luxury Chauffeur Gallery Stage */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative bg-pure p-2.5 shadow-2xl shadow-charcoal/25 ring-1 ring-gold/60 sm:p-3.5">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-charcoal">
                <Image
                  src="/images/driveon-hero-chauffeur.jpg"
                  alt="Uniformed HAPYRYD acting driver opening the rear passenger door of a luxury sedan under warm hotel canopy lighting in Coimbatore"
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
