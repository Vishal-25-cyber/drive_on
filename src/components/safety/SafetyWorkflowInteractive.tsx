"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { SAFETY_WORKFLOW_STEPS } from "@/lib/constants";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface StepVisualMeta {
  image: string;
  imageAlt: string;
  objectPosition: string;
  stageTag: string;
  focusLabel: string;
}

const STEP_VISUALS: Record<number, StepVisualMeta> = {
  1: {
    image: "/images/driveon-hero-chauffeur.jpg",
    imageAlt:
      "Uniformed Drive ON chauffeur waiting beside an open client sedan ready for scheduled pickup in Coimbatore",
    objectPosition: "object-center",
    stageTag: "Booking Confirmed",
    focusLabel: "Pickup, drop, schedule & clear charges agreed upfront.",
  },
  2: {
    image: "/images/driveon-service-acting.jpg",
    imageAlt:
      "Drive ON acting driver standing beside a client car with confirmed dispatch details",
    objectPosition: "object-[center_24%]",
    stageTag: "Driver Shared Ahead",
    focusLabel: "Driver name and mobile number sent before arrival.",
  },
  3: {
    image: "/images/driveon-careers-team.jpg",
    imageAlt:
      "Drive ON uniformed acting drivers and valet supervisors standing beside sedans in Coimbatore",
    objectPosition: "object-[center_22%]",
    stageTag: "Licence & Readiness",
    focusLabel: "Valid LMV driving licence and fit-for-duty verification.",
  },
  4: {
    image: "/images/driveon-safety-inspection.jpg",
    imageAlt:
      "Drive ON chauffeur holding key fob while checking vehicle condition beside a client sedan",
    objectPosition: "object-center",
    stageTag: "Pre-Trip Walk-Around",
    focusLabel: "Exterior condition and fuel check together before ignition.",
  },
  5: {
    image: "/images/driveon-about-cockpit.jpg",
    imageAlt:
      "Drive ON acting driver steering smoothly along a tree-lined Coimbatore avenue",
    objectPosition: "object-[center_40%]",
    stageTag: "Disciplined Driving",
    focusLabel: "Traffic rules, seat belts, zero phone distraction, your route.",
  },
  6: {
    image: "/images/driveon-service-night.jpg",
    imageAlt:
      "Drive ON night driver guiding a personal vehicle safely to the client's doorstep at night",
    objectPosition: "object-[center_32%]",
    stageTag: "Safe Doorstep Drop",
    focusLabel: "Keys returned, belongings checked, safe doorstep finish.",
  },
};

export function SafetyWorkflowInteractive() {
  const [activeStep, setActiveStep] = useState(1);

  const handleStepDelta = (delta: number) => {
    const total = SAFETY_WORKFLOW_STEPS.length;
    const next = ((activeStep - 1 + delta + total) % total) + 1;
    setActiveStep(next);
  };

  const currentStep =
    SAFETY_WORKFLOW_STEPS.find((s) => s.stepNumber === activeStep) ??
    SAFETY_WORKFLOW_STEPS[0];
  const currentVisual = STEP_VISUALS[currentStep.stepNumber] ?? STEP_VISUALS[1];

  return (
    <div className="space-y-8">
      {/* Compact Header with Step Counter */}
      <div className="flex flex-col justify-between gap-4 border-b border-ivory/15 pb-6 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-px w-7 bg-gold" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
              Six-Step Trip Process
            </span>
          </div>
          <h2
            id="safety-workflow-heading"
            className="mt-2 font-display text-4xl font-medium tracking-tight text-ivory sm:text-5xl"
          >
            From Booking to Safe Doorstep Drop
          </h2>
        </div>

        <span className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
          Step 0{activeStep} / 06
        </span>
      </div>

      {/* Balanced One-Viewport Architectural Split */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Left: Compact 2x3 Interactive Step Matrix + Transparent Screening Slot */}
        <div className="space-y-4 lg:col-span-6">
          <div className="grid gap-3 sm:grid-cols-2">
            {SAFETY_WORKFLOW_STEPS.map((step) => {
              const isActive = step.stepNumber === activeStep;

              return (
                <button
                  key={step.code}
                  type="button"
                  onClick={() => setActiveStep(step.stepNumber)}
                  className={cn(
                    "group relative flex flex-col justify-between border p-4 text-left transition-colors sm:p-5",
                    isActive
                      ? "border-gold bg-charcoal-soft shadow-lg shadow-black/25"
                      : "border-ivory/15 bg-charcoal-soft/35 hover:border-gold/45 hover:bg-charcoal-soft/60"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="safety-step-bar"
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-1 bg-gold"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                    />
                  ) : null}

                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "inline-flex h-6 w-6 items-center justify-center font-mono text-[11px] font-semibold",
                        isActive
                          ? "bg-gold text-charcoal"
                          : "border border-gold/40 text-gold"
                      )}
                    >
                      0{step.stepNumber}
                    </span>
                    <span
                      className={cn(
                        "font-mono text-[10px] uppercase tracking-[0.14em]",
                        isActive ? "text-gold" : "text-ivory/40"
                      )}
                    >
                      {step.code}
                    </span>
                  </div>

                  <div className="mt-3">
                    <h3 className="font-display text-2xl font-semibold text-ivory">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ivory/75">
                      {step.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Transparent Step 3 Additional Screening Slot */}
          <div className="flex items-start gap-2.5 border border-dashed border-gold/45 bg-charcoal-soft/60 px-4 py-3 text-xs leading-relaxed text-ivory/75">
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-gold"
              aria-hidden="true"
            />
            <p>
              <span className="font-semibold uppercase tracking-[0.12em] text-gold">
                Additional Screening Steps:{" "}
              </span>
              {siteConfig.safety.additionalScreeningSteps
                ? siteConfig.safety.additionalScreeningSteps.join(" • ")
                : "Owner-confirmed verification steps will appear here once finalized."}
            </p>
          </div>
        </div>

        {/* Right: Pure-White Framed Visual Stage */}
        <div className="lg:col-span-6">
          <div className="bg-pure p-2.5 text-charcoal shadow-2xl shadow-black/40 ring-1 ring-gold/60 sm:p-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.stepNumber}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-charcoal">
                  <Image
                    src={currentVisual.image}
                    alt={currentVisual.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className={cn("object-cover", currentVisual.objectPosition)}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-charcoal/55 to-transparent"
                  />
                  <div className="absolute top-3 left-3 inline-flex items-center gap-2 bg-charcoal/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                    <span className="font-mono">0{currentStep.stepNumber}</span>
                    <span>&bull;</span>
                    <span>{currentVisual.stageTag}</span>
                  </div>
                </div>

                <div className="px-3 pt-4 pb-2 sm:px-4">
                  <div className="flex items-start justify-between gap-4 border-b border-charcoal/10 pb-3.5">
                    <div>
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy">
                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {currentStep.code} &bull; {currentStep.title}
                        </span>
                      </p>
                      <p className="mt-1 font-display text-2xl font-semibold text-charcoal">
                        {currentVisual.focusLabel}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleStepDelta(-1)}
                        aria-label="Previous step"
                        className="inline-flex h-8 w-8 items-center justify-center border border-charcoal/20 text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-gold"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="px-1.5 font-mono text-xs text-charcoal/70">
                        0{currentStep.stepNumber}/06
                      </span>
                      <button
                        type="button"
                        onClick={() => handleStepDelta(1)}
                        aria-label="Next step"
                        className="inline-flex h-8 w-8 items-center justify-center border border-charcoal/20 text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-gold"
                      >
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Continuous Progress Bar */}
                  <div className="mt-3.5 h-1 w-full overflow-hidden bg-ivory-deep">
                    <motion.div
                      className="h-full bg-gold-dark"
                      animate={{
                        width: `${(currentStep.stepNumber / SAFETY_WORKFLOW_STEPS.length) * 100}%`,
                      }}
                      transition={{ duration: 0.25 }}
                    />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
