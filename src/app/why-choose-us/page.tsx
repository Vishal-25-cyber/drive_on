import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, KeyRound, ShieldAlert, ShieldCheck } from "lucide-react";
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
  image: "/images/driveon-service-night.jpg",
});

export default function WhyChooseUsPage() {
  return (
    <>
      {/* Editorial Safety Hero */}
      <section className="border-b border-gold/25 bg-charcoal py-10 text-ivory sm:py-14">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="inline-block border-l-2 border-gold pl-3.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
                Why Choose Drive ON &bull; Coimbatore
              </p>
              <h1 className="mt-4 font-display text-5xl font-medium tracking-tight text-ivory sm:text-6xl">
                Safety Is Our Process
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">
                Trust is built through clear procedures before, during, and
                after every ride. Follow our six-step acting driver workflow and
                valet key-control standards.
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 rounded-sm bg-burgundy px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory ring-1 ring-gold/35 transition-colors hover:bg-burgundy-deep"
              >
                <span>Reach Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 6-Step Workflow */}
      <section
        aria-label="Six-step driver workflow"
        className="bg-ivory py-10 sm:py-14"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <SafetyWorkflowInteractive />
        </div>
      </section>

      {/* Valet Safety & Driver Rules Split Section */}
      <section className="flex items-center border-t border-charcoal/15 bg-pure py-12 sm:py-16 lg:min-h-[calc(100svh-68px)]">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Valet Safety */}
            <Reveal direction="left" className="lg:col-span-7">
              <div className="flex items-center gap-3 text-burgundy">
                <KeyRound className="h-5 w-5" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
                  Valet Safety Protocol
                </span>
              </div>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-charcoal">
                Controlled Key &amp; Vehicle Custody
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-charcoal/75 sm:text-base">
                Every hotel, restaurant, bar, and wedding parking bay follows
                four non-negotiable custody checkpoints.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {VALET_SAFETY_PROTOCOL.map((item) => (
                  <div
                    key={item.number}
                    className="border border-charcoal/15 bg-ivory p-6"
                  >
                    <span className="font-mono text-xs font-semibold text-burgundy">
                      TAG {item.number}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Driver Rules */}
            <Reveal direction="right" className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between border border-gold/35 bg-charcoal p-8 text-ivory sm:p-10">
                <div>
                  <div className="flex items-center gap-3 text-gold">
                    <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
                      Driver Rules
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-3xl font-semibold text-ivory sm:text-4xl">
                    Zero-Compromise Code of Conduct
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                    Every Drive ON acting driver and valet attendant operates
                    under strict behavioural standards.
                  </p>

                  <ul className="mt-8 divide-y divide-ivory/10 border-y border-ivory/15">
                    {DRIVER_RULES.map((rule, index) => (
                      <li
                        key={rule}
                        className="flex items-center gap-4 py-4 text-sm font-medium text-ivory sm:text-base"
                      >
                        <ShieldCheck
                          className="h-4 w-4 shrink-0 text-gold"
                          aria-hidden="true"
                        />
                        <span>{rule}</span>
                        <span className="ml-auto font-mono text-xs text-ivory/40">
                          0{index + 1}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 pt-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-ivory"
                  >
                    <span>Reach Us</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <CallButton
                    label="Call 86672 99454"
                    variant="outline-light"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
