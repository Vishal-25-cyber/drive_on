import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, UserCheck } from "lucide-react";
import { CORE_VALUES } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";
import { Reveal } from "@/components/shared/MotionPrimitives";
import {
  CallButton,
  EmailOrEnquiryButton,
} from "@/components/shared/ActionButtons";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us | Acting Driver & Valet Parking Company Coimbatore",
  description:
    "Drive ON is a Coimbatore-based acting driver and valet parking company connecting car owners with reliable drivers and venues with professional valet teams.",
  path: "/about",
  keywords: [
    "acting driver and valet parking company Coimbatore",
    "professional drivers",
    "event parking team",
    "Drive ON Coimbatore",
  ],
  image: "/images/driveon-about-cockpit.jpg",
});

export default function AboutPage() {
  return (
    <>
      {/* Full-Viewport Split-Screen Editorial Hero */}
      <section className="grid min-h-[calc(100svh-68px)] bg-charcoal text-ivory lg:grid-cols-12">
        <div className="flex flex-col justify-between px-4 py-12 sm:px-8 lg:col-span-7 lg:px-12 lg:py-16">
          <div>
            <p className="inline-block border-l-2 border-gold pl-3.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
              About Drive ON &bull; Coimbatore
            </p>
            <h1 className="mt-5 max-w-2xl font-display text-4xl font-medium leading-[1.08] tracking-tight text-ivory sm:text-5xl lg:text-6xl">
              Personal calm behind your wheel.{" "}
              <span className="italic text-gold">
                Hospitality precision at your gate.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
              Drive ON is a Coimbatore-based driver and parking service. We
              connect people who need a reliable driver for their own car with
              venues that need professional valet staff.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-ivory/15 pt-7">
            <CallButton label="Call Us" variant="primary" size="lg" />
            <EmailOrEnquiryButton
              label="Mail Us"
              fallbackLabel="Send Enquiry"
              variant="outline-light"
              size="lg"
            />
          </div>
        </div>

        <div className="relative min-h-[360px] overflow-hidden border-t border-gold/20 lg:col-span-5 lg:min-h-full lg:border-t-0 lg:border-l">
          <Image
            src="/images/driveon-about-cockpit.jpg"
            alt="Drive ON professional chauffeur driving a client's sedan along a tree-lined Coimbatore boulevard at dusk"
            fill
            preload
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-charcoal/45 via-transparent to-charcoal/15"
          />
        </div>
      </section>

      {/* What We Stand For */}
      <section
        aria-labelledby="values-heading"
        className="flex items-center border-b border-charcoal/15 bg-ivory py-12 sm:py-16 lg:min-h-[calc(100svh-68px)]"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="border-b border-charcoal/15 pb-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-burgundy">
              What We Stand For
            </p>
            <h2
              id="values-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl"
            >
              Our Core Values
            </h2>
          </div>

          <div className="mt-8 grid gap-px bg-charcoal/15 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((value, idx) => (
              <Reveal
                key={value.title}
                delay={idx * 0.04}
                className="flex flex-col justify-between bg-pure p-6 sm:p-7"
              >
                <div>
                  <span className="inline-block border-b border-gold pb-1 font-mono text-xs font-semibold text-burgundy">
                    {value.number}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-charcoal">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                    {value.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Individuals & Venues */}
      <section aria-label="Customers we serve" className="bg-pure py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1440px] space-y-12 px-4 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <Reveal direction="left" className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden border border-charcoal/15 bg-charcoal">
                <Image
                  src="/images/driveon-service-acting.jpg"
                  alt="Drive ON acting driver ready beside a client car on a sunny Coimbatore road"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 border border-burgundy/25 bg-ivory px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy">
                <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                For Individuals
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
                Acting Drivers for Your Own Car
              </h2>
              <p className="mt-4 text-base leading-relaxed text-charcoal/80">
                Acting drivers for outings, office travel, airport trips,
                outstation trips, senior citizens and night drives.
              </p>

              <div className="mt-6">
                <Link
                  href="/services#acting-driver"
                  className="inline-flex items-center gap-2 rounded-sm bg-charcoal px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-burgundy"
                >
                  <span>Personal Driver Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="editorial-rule" />

          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <Reveal
              direction="left"
              className="order-2 lg:order-1 lg:col-span-6"
            >
              <span className="inline-flex items-center gap-2 border border-gold/40 bg-charcoal px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                For Venues &amp; Organisers
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
                Valet &amp; Event Parking Teams
              </h2>
              <p className="mt-4 text-base leading-relaxed text-charcoal/80">
                Valet parking, guest parking help, and wedding and event parking
                management.
              </p>

              <div className="mt-6">
                <Link
                  href="/services#valet-parking"
                  className="inline-flex items-center gap-2 rounded-sm bg-burgundy px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-burgundy-deep"
                >
                  <span>Explore Valet Operations</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal
              direction="right"
              className="order-1 lg:order-2 lg:col-span-6"
            >
              <div className="relative aspect-[4/3] overflow-hidden border border-charcoal/15 bg-charcoal">
                <Image
                  src="/images/driveon-service-valet.jpg"
                  alt="Drive ON valet attendant holding a numbered key tag outside a boutique hotel entrance in Coimbatore"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
