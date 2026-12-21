import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, Phone } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { ContactEnquiryForm } from "@/components/contact/ContactEnquiryForm";
import { CoimbatoreCoverageMap } from "@/components/shared/CoimbatoreCoverageMap";
import { CallButton } from "@/components/shared/ActionButtons";

export const metadata: Metadata = buildPageMetadata({
  title: "Reach Us | Acting Driver Coimbatore Contact Number | Drive ON",
  description:
    "Call or email Drive ON to book an acting driver, night safe drive or valet parking in Coimbatore. Contact number: 86672 99454.",
  path: "/contact",
  keywords: [
    "acting driver Coimbatore contact number",
    "call acting driver",
    "valet parking Coimbatore contact",
    "Drive ON phone number",
  ],
  image: "/images/driveon-hero-chauffeur.jpg",
});

const BOOKING_FLOW_NOTES = [
  {
    code: "01",
    title: "Select Service & Area",
    detail: "Choose acting driver, night drop, outstation, or event valet.",
  },
  {
    code: "02",
    title: "Confirm Schedule & Charges",
    detail: "Pickup, drop, timing, and clear charges agreed upfront.",
  },
  {
    code: "03",
    title: "Receive Driver Details",
    detail: "Driver name and contact number shared ahead of pickup.",
  },
] as const;

export default function ContactPage() {
  return (
    <>
      {/* Home-Inspired Warm Ivory & Obsidian Charcoal Reach Us Hero */}
      <section className="relative flex min-h-[calc(100dvh-64px)] items-center overflow-hidden bg-ivory text-charcoal">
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
            {/* Left Concierge Intro */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-gold-dark" />
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rotate-45 bg-burgundy"
                />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark sm:text-xs">
                  Reach Us &bull; Coimbatore Dispatch
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-charcoal sm:text-5xl lg:text-[3.75rem] xl:text-[4.35rem]">
                Call, Message, or{" "}
                <span className="mt-1 block italic text-gold-dark">
                  Book Dispatch.
                </span>
              </h1>

              <p className="mt-6 max-w-lg border-l-2 border-gold/70 pl-5 text-base leading-[1.75] text-charcoal/80 sm:text-[17px]">
                Call or email Drive ON to book an acting driver, night safe
                drive or valet parking in Coimbatore.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <CallButton
                  label="Call 86672 99454"
                  variant="primary"
                  size="lg"
                  className="shadow-lg shadow-charcoal/15"
                />
                <a
                  href="#enquiry-form"
                  className="group inline-flex items-center gap-2 border-b border-charcoal/40 pb-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors hover:border-gold-dark hover:text-gold-dark sm:text-[13px]"
                >
                  <span>Book Online Form</span>
                  <ArrowDown
                    className="h-4 w-4 text-gold-dark transition-transform duration-150 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Right Clean Unobstructed Gallery Frame */}
            <div className="lg:col-span-7">
              <div className="relative mx-auto max-w-2xl bg-pure p-2.5 shadow-2xl shadow-charcoal/25 ring-1 ring-gold/60 sm:p-3.5 lg:ml-auto lg:max-w-[680px]">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
                  <Image
                    src="/images/driveon-hero-chauffeur.jpg"
                    alt="Uniformed Drive ON chauffeur ready beside a luxury sedan in Coimbatore"
                    fill
                    preload
                    sizes="(max-width: 1024px) 100vw, 680px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Single-Viewport Dark Theme Quick-Tap Booking Studio */}
      <section
        id="enquiry-form"
        className="flex min-h-[calc(100dvh-68px)] scroll-mt-[68px] items-center border-t border-gold/30 bg-charcoal py-8 text-ivory lg:py-10"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
            {/* Left Dark Concierge Rail */}
            <aside className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-px w-6 bg-gold" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                    Booking &amp; Valet Enquiry
                  </span>
                </div>
                <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-ivory sm:text-4xl lg:text-[2.65rem]">
                  Request a Driver or Valet Team
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ivory/75">
                  Pick your service, select an area, and submit in under a
                  minute.
                </p>

                {/* Ultra-Compact Hairline 3-Step Flow */}
                <div className="mt-5 divide-y divide-ivory/10 border-y border-ivory/15">
                  {BOOKING_FLOW_NOTES.map((step) => (
                    <div
                      key={step.code}
                      className="flex items-baseline gap-3.5 py-3"
                    >
                      <span className="font-mono text-xs font-semibold text-gold">
                        {step.code}
                      </span>
                      <div>
                        <p className="font-display text-xl font-medium text-ivory">
                          {step.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-snug text-ivory/65">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 space-y-2 border border-gold/35 bg-charcoal-soft p-4">
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <p className="text-xs text-ivory/90">
                    Call{" "}
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="font-mono font-semibold text-gold underline underline-offset-4"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>{" "}
                    for Coimbatore dispatch.
                  </p>
                </div>
                <div className="grid gap-1 border-t border-ivory/10 pt-2 text-[11px] text-ivory/70 sm:grid-cols-2">
                  <p>
                    <span className="font-semibold text-ivory/90">Email:</span>{" "}
                    {siteConfig.contact.emailHref ? (
                      <a
                        href={siteConfig.contact.emailHref}
                        className="underline decoration-gold/60 underline-offset-2 hover:text-gold"
                      >
                        {siteConfig.contact.email}
                      </a>
                    ) : (
                      "Pending — use form"
                    )}
                  </p>
                  <p>
                    <span className="font-semibold text-ivory/90">Hours:</span>{" "}
                    {siteConfig.contact.operatingHours ?? "To be confirmed"}
                  </p>
                  <p className="sm:col-span-2">
                    <span className="font-semibold text-ivory/90">Area:</span>{" "}
                    {siteConfig.contact.serviceAreaSummary}
                    {siteConfig.contact.officeAddress
                      ? ` (${siteConfig.contact.officeAddress})`
                      : ""}
                  </p>
                </div>
              </div>
            </aside>

            {/* Right Dark Interactive Booking Form */}
            <div className="flex flex-col lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-full border border-gold/30 bg-charcoal-soft p-6 text-sm text-ivory/70">
                    Loading booking enquiry form...
                  </div>
                }
              >
                <ContactEnquiryForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* Single-Viewport Real Coimbatore Google Maps & Marked Locations */}
      <section
        id="area-of-service"
        className="flex min-h-[calc(100dvh-68px)] scroll-mt-[68px] items-center border-t border-charcoal/10 bg-ivory py-8 sm:py-10"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="mb-5 flex flex-col justify-between gap-2 border-b border-charcoal/15 pb-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                Service Area &amp; Location Map
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-charcoal sm:text-4xl">
                Coimbatore City &amp; Nearby Areas
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-charcoal/75 sm:text-sm">
              Select any Coimbatore area below to drop its live pin on Google
              Maps and pre-fill your pickup location.
            </p>
          </div>

          <CoimbatoreCoverageMap variant="contact" />
        </div>
      </section>
    </>
  );
}
