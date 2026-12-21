import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { CAREER_ROLES } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { CareersInteractiveSection } from "@/components/careers/CareersInteractiveSection";
import { CallButton, EmailOrEnquiryButton } from "@/components/shared/ActionButtons";

export const metadata: Metadata = buildPageMetadata({
  title: "Careers | Driver Jobs Coimbatore & Valet Attendant Jobs",
  description:
    "Explore driver jobs in Coimbatore and valet attendant jobs in Coimbatore with Drive ON. Apply for Acting Driver, Valet Attendant, or Parking Supervisor roles.",
  path: "/careers",
  keywords: [
    "driver jobs Coimbatore",
    "valet attendant jobs Coimbatore",
    "acting driver jobs Coimbatore",
    "parking supervisor Coimbatore",
  ],
  image: "/images/driveon-careers-team.jpg",
});

export default function CareersPage() {
  return (
    <>
      {/* Home-Inspired Warm Ivory & Obsidian Charcoal Recruitment Hero */}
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
            {/* Left Recruitment Narrative */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-gold-dark" />
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rotate-45 bg-burgundy"
                />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark sm:text-xs">
                  Drive ON Recruitment &bull; Coimbatore
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-charcoal sm:text-5xl lg:text-[3.75rem] xl:text-[4.35rem]">
                Drive With{" "}
                <span className="mt-1 block italic text-gold-dark">
                  Pride &amp; Trust.
                </span>
              </h1>

              <p className="mt-6 max-w-lg border-l-2 border-gold/70 pl-5 text-base leading-[1.75] text-charcoal/80 sm:text-[17px]">
                Hiring Acting Drivers, Valet Attendants, and Parking Supervisors
                across Coimbatore. Call{" "}
                <a
                  href={siteConfig.contact.phoneHref}
                  className="font-mono font-semibold text-charcoal underline decoration-gold underline-offset-4 hover:text-burgundy"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>{" "}
                or apply directly online.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <CallButton
                  label="Call to Apply"
                  variant="dark"
                  size="lg"
                  className="shadow-lg shadow-charcoal/15"
                />
                <EmailOrEnquiryButton
                  label="Email to Apply"
                  fallbackHref="#career-application-form"
                  fallbackLabel="Apply Online"
                  variant="gold"
                  size="lg"
                />
              </div>
            </div>

            {/* Right Framed Team Portrait + Quick Role Index Bar */}
            <div className="lg:col-span-7">
              <div className="relative mx-auto max-w-2xl lg:ml-auto lg:max-w-[700px]">
                <div className="relative bg-pure p-2.5 shadow-2xl shadow-charcoal/25 ring-1 ring-gold/60 sm:p-3">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-charcoal">
                    <Image
                      src="/images/driveon-careers-team.jpg"
                      alt="Drive ON uniformed acting drivers and valet supervisors standing beside sedans in Coimbatore"
                      fill
                      preload
                      sizes="(max-width: 1024px) 100vw, 700px"
                      className="object-cover object-[center_22%]"
                    />
                  </div>

                  {/* Integrated 3-Role Preview Bar */}
                  <div className="grid divide-y divide-charcoal/10 border-t border-charcoal/10 bg-pure pt-3 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                    {CAREER_ROLES.map((role, index) => (
                      <a
                        key={role.id}
                        href="#open-positions"
                        className="group flex items-center justify-between px-3 py-2.5 transition-colors hover:bg-ivory"
                      >
                        <div>
                          <span className="font-mono text-[10px] font-semibold text-gold-dark">
                            0{index + 1}
                          </span>
                          <p className="font-display text-lg font-semibold text-charcoal">
                            {role.title}
                          </p>
                        </div>
                        <ArrowDownRight
                          className="h-4 w-4 text-gold-dark transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-charcoal"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions + Interactive Readiness + Split Application Studio */}
      <CareersInteractiveSection />
    </>
  );
}
