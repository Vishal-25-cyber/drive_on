import type { Metadata } from "next";
import Image from "next/image";
import { Award, CheckSquare, FileCheck2 } from "lucide-react";
import { CAREER_DOCUMENTS, CAREER_EXPECTATIONS } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";
import { CareersInteractiveSection } from "@/components/careers/CareersInteractiveSection";
import { Reveal } from "@/components/shared/MotionPrimitives";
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
      {/* Recruitment Hero */}
      <section className="border-b border-gold/25 bg-charcoal text-ivory">
        <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-4 py-10 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12 lg:py-14">
          <div className="lg:col-span-6">
            <p className="inline-block border-l-2 border-gold pl-3.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
              Drive ON Recruitment &bull; Coimbatore
            </p>
            <h1 className="mt-4 font-display text-4xl font-medium leading-[1.08] tracking-tight text-ivory sm:text-5xl">
              Careers at Drive ON
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory/80">
              Apply for Acting Driver, Valet Attendant, and Parking Supervisor
              roles in Coimbatore. Call 86672 99454 or submit your details
              below.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <CallButton label="Call to Apply" variant="primary" size="lg" />
              <EmailOrEnquiryButton
                label="Email to Apply"
                fallbackHref="#career-application-form"
                fallbackLabel="Apply Online"
                variant="outline-light"
                size="lg"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden border border-gold/35 bg-charcoal-soft shadow-2xl">
              <Image
                src="/images/driveon-careers-team.jpg"
                alt="Drive ON uniformed drivers and valet supervisors standing beside sedans in Coimbatore"
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Careers Content */}
      <section className="bg-ivory py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1440px] space-y-14 px-4 sm:px-8 lg:px-12">
          {/* Standards & Document Checklist */}
          <div className="grid gap-8 lg:grid-cols-12">
            <Reveal
              direction="left"
              className="border border-gold/30 bg-burgundy p-8 text-ivory sm:p-10 lg:col-span-6"
            >
              <div className="flex items-center gap-2.5 text-gold">
                <Award className="h-5 w-5" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
                  What We Expect
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold text-ivory sm:text-4xl">
                Professional Standards
              </h2>
              <p className="mt-2 text-sm text-ivory/80">
                Every team member represents Drive ON at private residences and
                Coimbatore&apos;s hospitality venues.
              </p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {CAREER_EXPECTATIONS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 border border-ivory/15 bg-charcoal/35 px-4 py-3 text-sm font-medium text-ivory"
                  >
                    <CheckSquare
                      className="h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal
              direction="right"
              className="border border-charcoal/15 bg-pure p-8 sm:p-10 lg:col-span-6"
            >
              <div className="flex items-center gap-2.5 text-burgundy">
                <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
                  Keep Ready
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal sm:text-4xl">
                Documents Required
              </h2>
              <p className="mt-2 text-sm text-charcoal/75">
                Keep originals and clear copies ready during verification and
                onboarding.
              </p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {CAREER_DOCUMENTS.map((doc, idx) => (
                  <li
                    key={doc}
                    className="flex items-center justify-between border border-charcoal/15 bg-ivory px-4 py-3.5 text-sm font-medium text-charcoal"
                  >
                    <span>{doc}</span>
                    <span className="font-mono text-xs text-burgundy">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <CareersInteractiveSection />
        </div>
      </section>
    </>
  );
}
