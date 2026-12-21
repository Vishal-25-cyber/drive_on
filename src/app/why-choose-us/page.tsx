import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  KeyRound,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { DRIVER_RULES, VALET_SAFETY_PROTOCOL } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";
import { SafetyWorkflowInteractive } from "@/components/safety/SafetyWorkflowInteractive";
import { Reveal } from "@/components/shared/MotionPrimitives";
import { CallButton } from "@/components/shared/ActionButtons";

export const metadata: Metadata = buildPageMetadata({
  title: "Why Choose Us | Safe Driver Service Coimbatore | Drive ON",
  description:
    "Safety Is Our Process at Drive ON Coimbatore. Review our 6-step acting driver workflow, safe night drop protocol, valet key control, and driver conduct rules.",
  path: "/why-choose-us",
  keywords: [
    "safe driver service Coimbatore",
    "night driver",
    "drop home safely",
    "Drive ON safety process",
  ],
  image: "/images/driveon-safety-inspection.jpg",
});

export default function WhyChooseUsPage() {
  return (
    <>
      {/* Home-Inspired Warm Ivory & Obsidian Charcoal Safety Hero */}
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
            {/* Left Minimal Narrative */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-gold-dark" />
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rotate-45 bg-burgundy"
                />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark sm:text-xs">
                  Why Choose Drive ON &bull; Coimbatore
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-charcoal sm:text-5xl lg:text-[3.75rem] xl:text-[4.35rem]">
                Safety Is{" "}
                <span className="mt-1 block italic text-gold-dark">
                  Our Process.
                </span>
              </h1>

              <p className="mt-6 max-w-lg border-l-2 border-gold/70 pl-5 text-base leading-[1.75] text-charcoal/80 sm:text-[17px]">
                Clear steps before ignition, disciplined conduct on the road,
                controlled valet key handling, and safe doorstep drop after
                every night drive.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <a
                  href="#safety-workflow"
                  className="group inline-flex items-center gap-3 rounded-sm bg-burgundy px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory shadow-lg shadow-charcoal/15 transition-colors hover:bg-burgundy-deep sm:text-[13px]"
                >
                  <span>6-Step Process</span>
                  <ArrowDown
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 border-b border-charcoal/40 pb-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors hover:border-gold-dark hover:text-gold-dark sm:text-[13px]"
                >
                  <span>Reach Us</span>
                  <ArrowRight
                    className="h-4 w-4 text-gold-dark transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Right Clean Unobstructed Pre-Trip Inspection Photograph */}
            <div className="lg:col-span-7">
              <div className="relative mx-auto max-w-2xl lg:ml-auto lg:max-w-[680px]">
                <div className="relative bg-pure p-2.5 shadow-2xl shadow-charcoal/25 ring-1 ring-gold/60 sm:p-3.5">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-charcoal">
                    <Image
                      src="/images/driveon-safety-inspection.jpg"
                      alt="Uniformed Drive ON acting driver performing a careful pre-trip vehicle condition check while holding keys beside a client sedan"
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
        </div>
      </section>

      {/* Section 2: Interactive 6-Step Safety Stage (Charcoal Canvas) */}
      <section
        id="safety-workflow"
        aria-labelledby="safety-workflow-heading"
        className="scroll-mt-[68px] border-t border-gold/25 bg-charcoal py-12 text-ivory sm:py-16"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <SafetyWorkflowInteractive />
        </div>
      </section>

      {/* Section 3: Compact 1-Viewport Valet Key Custody & Driver Conduct */}
      <section className="border-t border-charcoal/10 bg-ivory py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
          {/* Header Row with Direct Actions */}
          <div className="flex flex-col justify-between gap-4 border-b border-charcoal/15 pb-6 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2.5 text-burgundy">
                <KeyRound className="h-4 w-4" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
                  Valet Custody &amp; Driver Discipline
                </span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl lg:text-[2.65rem]">
                Controlled Key Handling &amp; Code of Conduct
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-sm bg-burgundy px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-burgundy-deep"
              >
                <span>Reach Us</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <CallButton label="Call 86672 99454" variant="outline-dark" />
            </div>
          </div>

          {/* 12-Col Architectural Split: Photo Wing Left | Dual Custody & Conduct Plate Right */}
          <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left Framed Valet Key-Tag Photography */}
            <Reveal direction="left" className="lg:col-span-5">
              <div className="h-full bg-pure p-2 shadow-xl shadow-charcoal/15 ring-1 ring-gold/55 sm:p-2.5">
                <div className="relative aspect-[4/3] h-full w-full overflow-hidden bg-charcoal lg:aspect-auto lg:min-h-[340px]">
                  <Image
                    src="/images/driveon-service-valet.jpg"
                    alt="Uniformed Drive ON valet attendant holding a numbered brass key tag beside a guest sedan"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-[center_26%]"
                  />
                </div>
              </div>
            </Reveal>

            {/* Right Contrasting Pure-White & Obsidian-Charcoal Twin Ledger */}
            <Reveal direction="right" className="lg:col-span-7">
              <div className="grid h-full overflow-hidden border border-gold/45 shadow-xl sm:grid-cols-2">
                {/* Valet Safety Protocol (Pure White Column) */}
                <div className="flex flex-col bg-pure p-6 sm:p-7">
                  <div>
                    <div className="flex items-center gap-2 text-burgundy">
                      <KeyRound className="h-4 w-4" aria-hidden="true" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                        Valet Safety
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-charcoal sm:text-3xl">
                      Key &amp; Vehicle Control
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-charcoal/70">
                      Four custody steps every valet desk follows from car
                      receiving to return.
                    </p>
                  </div>

                  <ul className="mt-5 divide-y divide-charcoal/10 border-t border-charcoal/10">
                    {VALET_SAFETY_PROTOCOL.map((item) => (
                      <li key={item.number} className="flex items-baseline gap-3 py-3">
                        <span className="font-mono text-xs font-semibold text-burgundy">
                          {item.number}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-charcoal">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-snug text-charcoal/65">
                            {item.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Driver Rules (Obsidian Charcoal Column) */}
                <div className="flex flex-col bg-charcoal p-6 text-ivory sm:p-7">
                  <div>
                    <div className="flex items-center gap-2 text-gold">
                      <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                        Driver Rules
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-ivory sm:text-3xl">
                      Strict Code of Conduct
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ivory/70">
                      Every acting driver and valet attendant upholds these
                      standards on every duty.
                    </p>
                  </div>

                  <ul className="mt-5 divide-y divide-ivory/10 border-t border-ivory/15">
                    {DRIVER_RULES.map((rule, index) => {
                      const details = [
                        "Strict sobriety before and throughout every assignment.",
                        "Courteous, calm conduct with your family and guests.",
                        "Your personal routes, plans, and conversations stay private.",
                        "In-car belongings remain untouched and checked back at drop.",
                      ];
                      return (
                        <li
                          key={rule}
                          className="flex items-baseline gap-3 py-3"
                        >
                          <span className="font-mono text-xs font-semibold text-gold">
                            0{index + 1}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-ivory">
                              {rule}
                            </p>
                            <p className="mt-0.5 text-xs leading-snug text-ivory/65">
                              {details[index]}
                            </p>
                          </div>
                          <ShieldCheck
                            className="h-3.5 w-3.5 shrink-0 self-center text-gold/70"
                            aria-hidden="true"
                          />
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
