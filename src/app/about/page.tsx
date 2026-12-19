import type { Metadata } from "next";
import Image from "next/image";
import { buildPageMetadata } from "@/lib/seo";
import {
  CallButton,
  EmailOrEnquiryButton,
} from "@/components/shared/ActionButtons";
import {
  AboutAudienceWings,
  AboutValuesInteractive,
} from "@/components/about/AboutInteractiveSections";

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
      {/* Warm Ivory & Obsidian Charcoal Architectural Hero */}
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

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left Editorial Narrative */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-gold-dark" />
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rotate-45 bg-gold-dark"
                />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark sm:text-xs">
                  About Drive ON &bull; Coimbatore
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-charcoal sm:text-5xl lg:text-[3.5rem] xl:text-[4rem]">
                Personal calm behind your wheel.{" "}
                <span className="block italic text-gold-dark">
                  Precision at your gate.
                </span>
              </h1>

              <p className="mt-6 max-w-lg border-l-2 border-gold/70 pl-5 text-base leading-[1.75] text-charcoal/80 sm:text-[17px]">
                Drive ON is a Coimbatore-based driver and parking service. We
                connect people who need a reliable driver for their own car
                with venues that need professional valet staff.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <CallButton
                  label="Call Us"
                  variant="dark"
                  size="lg"
                  className="shadow-lg shadow-charcoal/15"
                />
                <EmailOrEnquiryButton
                  label="Mail Us"
                  fallbackLabel="Send Enquiry"
                  variant="gold"
                  size="lg"
                  className="hover:border-charcoal hover:bg-charcoal hover:text-ivory"
                />
              </div>
            </div>

            {/* Right Balanced Pure-White Gallery Framed Cockpit Image */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-xl lg:ml-auto lg:max-w-[620px]">
                <div className="relative bg-pure p-2.5 shadow-2xl shadow-charcoal/25 ring-1 ring-gold/60 sm:p-3">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
                    <Image
                      src="/images/driveon-about-cockpit.jpg"
                      alt="Drive ON professional chauffeur driving a client's sedan along a tree-lined Coimbatore boulevard at dusk"
                      fill
                      preload
                      sizes="(max-width: 1024px) 100vw, 620px"
                      className="object-cover object-[center_42%]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Four Principles Section */}
      <AboutValuesInteractive />

      {/* Contrasting Dual-Audience Wings */}
      <AboutAudienceWings />
    </>
  );
}
