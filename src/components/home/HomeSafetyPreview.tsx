import Link from "next/link";
import {
  ArrowRight,
  CarFront,
  Clock,
  ReceiptText,
  ShieldCheck,
} from "lucide-react";
import { CORE_VALUES, SAFETY_WORKFLOW_STEPS } from "@/lib/constants";
import { Reveal } from "@/components/shared/MotionPrimitives";

const PILLAR_ICONS = [ShieldCheck, CarFront, ReceiptText, Clock] as const;

export function HomeSafetyPreview() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="flex items-center bg-charcoal py-14 text-ivory sm:py-16 lg:min-h-[calc(100svh-68px)]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Clean Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
              Why Choose Drive ON
            </p>
            <h2
              id="why-choose-heading"
              className="mt-2.5 font-display text-4xl font-medium tracking-tight text-ivory sm:text-5xl"
            >
              Safety Is <span className="italic text-gold">Our Process</span>
            </h2>
          </div>

          <Link
            href="/why-choose-us"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold transition-colors hover:text-ivory"
          >
            <span>See 6-Step Safety Workflow</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Four Clean Commitments */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_VALUES.map((value, idx) => {
            const Icon = PILLAR_ICONS[idx] ?? ShieldCheck;
            return (
              <Reveal key={value.title} delay={idx * 0.04}>
                <div className="h-full bg-charcoal-soft/75 p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium text-gold">
                      {value.number}
                    </span>
                    <Icon
                      className="h-4 w-4 text-gold/80"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-medium text-ivory sm:text-[1.65rem]">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                    {value.detail}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Clean 6-Step Trip Standard */}
        <div className="mt-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory/55">
            Six-Step Trip Standard
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {SAFETY_WORKFLOW_STEPS.map((step) => (
              <div
                key={step.code}
                className="flex items-center gap-3.5 bg-charcoal-soft/45 px-4 py-3.5"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/50 font-mono text-xs text-gold">
                  0{step.stepNumber}
                </span>
                <p className="font-display text-xl font-medium text-ivory">
                  {step.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
