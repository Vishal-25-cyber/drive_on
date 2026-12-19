"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { AlertCircle, CheckCircle2, ChevronRight } from "lucide-react";
import { SAFETY_WORKFLOW_STEPS } from "@/lib/constants";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function SafetyWorkflowInteractive() {
  const [activeStep, setActiveStep] = useState(1);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const stepNum = Number(entry.target.getAttribute("data-step"));
            if (stepNum) setActiveStep(stepNum);
          }
        });
      },
      {
        rootMargin: "-30% 0px -45% 0px",
        threshold: 0.25,
      }
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const jumpToStep = (stepNumber: number) => {
    setActiveStep(stepNumber);
    const el = stepRefs.current[stepNumber - 1];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="space-y-12">
      {/* Visual Flow Schematic Diagram ("diagram mari varanum") */}
      <div className="border border-gold/30 bg-charcoal p-6 text-ivory shadow-xl sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory/10 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              Visual Trip Workflow Diagram
            </p>
            <h2 className="mt-1 font-display text-2xl font-medium text-ivory sm:text-3xl">
              From Booking to Safe Doorstep Drop
            </h2>
          </div>
          <span className="font-mono text-xs text-gold">
            Active: Step 0{activeStep} / 06
          </span>
        </div>

        {/* Connected Flow Nodes */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {SAFETY_WORKFLOW_STEPS.map((step, index) => {
            const isActive = step.stepNumber === activeStep;
            const isCompleted = step.stepNumber < activeStep;
            return (
              <button
                key={step.code}
                type="button"
                onClick={() => jumpToStep(step.stepNumber)}
                className={cn(
                  "group relative flex flex-col justify-between rounded-sm border p-4 text-left transition-all",
                  isActive
                    ? "border-gold bg-burgundy text-ivory shadow-lg"
                    : isCompleted
                      ? "border-gold/40 bg-charcoal-soft text-ivory"
                      : "border-ivory/15 bg-charcoal-soft/60 text-ivory/75 hover:border-gold/45 hover:text-ivory"
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-sm font-mono text-xs font-semibold",
                      isActive
                        ? "bg-gold text-charcoal"
                        : "border border-gold/40 text-gold"
                    )}
                  >
                    0{step.stepNumber}
                  </span>
                  {index < SAFETY_WORKFLOW_STEPS.length - 1 ? (
                    <ChevronRight
                      className="hidden h-4 w-4 text-gold/55 lg:block"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>

                <div className="mt-4">
                  <p className="font-display text-xl font-semibold">
                    {step.title}
                  </p>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-ivory/70">
                    {step.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Scroll-Highlighted Vertical Timeline */}
      <div className="relative pl-4 sm:pl-8">
        {/* Vertical Spine */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-4 w-px bg-charcoal/15 sm:left-8"
        />

        <div className="space-y-6">
          {SAFETY_WORKFLOW_STEPS.map((step, index) => {
            const isActive = step.stepNumber === activeStep;

            return (
              <motion.div
                key={step.code}
                ref={(el) => {
                  stepRefs.current[index] = el;
                }}
                data-step={step.stepNumber}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setActiveStep(step.stepNumber)}
                className={cn(
                  "relative ml-6 cursor-pointer border p-6 transition-all duration-300 sm:ml-8 sm:p-8",
                  isActive
                    ? "border-burgundy bg-pure shadow-lg shadow-charcoal/5"
                    : "border-charcoal/15 bg-ivory/70 hover:border-charcoal/35 hover:bg-pure"
                )}
              >
                {/* Node Indicator on Timeline Spine */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-8 -left-[35px] flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors sm:-left-[43px]",
                    isActive
                      ? "border-gold bg-burgundy ring-4 ring-gold/25"
                      : "border-charcoal/30 bg-ivory"
                  )}
                />

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-burgundy">
                      {step.code} &ndash; {step.title}
                    </span>
                    <h3 className="mt-2 font-display text-3xl font-semibold text-charcoal">
                      {step.title}
                    </h3>
                  </div>

                  <span
                    className={cn(
                      "self-start rounded-sm border px-3 py-1 font-mono text-xs",
                      isActive
                        ? "border-burgundy bg-burgundy text-ivory"
                        : "border-charcoal/15 bg-pure text-charcoal/60"
                    )}
                  >
                    Step {step.stepNumber} of 6
                  </span>
                </div>

                <p className="mt-4 text-base leading-relaxed text-charcoal/85 sm:text-lg">
                  {step.description}
                </p>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {step.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-charcoal/75"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-burgundy"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* Screening Steps Placeholder for Step 3 */}
                {step.hasPendingConfigSlot ? (
                  <div className="mt-6 border border-dashed border-gold-dark/60 bg-ivory p-4">
                    <div className="flex items-start gap-3">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-burgundy"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-burgundy">
                          Additional Driver Screening Steps
                        </p>
                        {siteConfig.safety.additionalScreeningSteps ? (
                          <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-charcoal/80">
                            {siteConfig.safety.additionalScreeningSteps.map(
                              (item) => (
                                <li key={item}>{item}</li>
                              )
                            )}
                          </ul>
                        ) : (
                          <p className="mt-1 text-xs leading-relaxed text-charcoal/75 sm:text-sm">
                            Additional screening steps will be listed here once
                            confirmed by Drive ON.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ) : null}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
