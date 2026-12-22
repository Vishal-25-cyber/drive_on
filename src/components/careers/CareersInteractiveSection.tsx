"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  FileCheck2,
  Loader2,
  Mail,
  Phone,
} from "lucide-react";
import {
  CAREER_DOCUMENTS,
  CAREER_EXPECTATIONS,
  CAREER_ROLES,
  COIMBATORE_AREAS,
} from "@/lib/constants";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site-config";
import { validateCareerApplication } from "@/lib/validation";
import type { ApiSubmissionResponse } from "@/types";
import { cn, focusFirstErrorField } from "@/lib/utils";
import { Reveal } from "@/components/shared/MotionPrimitives";
import { WhatsAppIcon } from "@/components/shared/ActionButtons";

const CAREER_FIELD_IDS: Record<string, string> = {
  fullName: "career-fullName",
  mobileNumber: "career-mobile",
  area: "career-area",
  position: "career-position",
  drivingExperience: "career-experience",
  message: "career-message",
};

export function CareersInteractiveSection() {
  const [selectedPosition, setSelectedPosition] = useState<string>(
    CAREER_ROLES[0].title
  );
  const [checkedDocs, setCheckedDocs] = useState<string[]>([]);

  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [area, setArea] = useState("");
  const [drivingExperience, setDrivingExperience] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const formStartedAtRef = useRef<number>(0);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ApiSubmissionResponse | null>(null);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  const handleChooseRole = (roleTitle: string, scrollToForm = false) => {
    setSelectedPosition(roleTitle);
    setErrors((prev) => ({ ...prev, position: "" }));
    if (scrollToForm) {
      const formEl = document.getElementById("career-application-form");
      if (formEl) {
        formEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const toggleDocReady = (doc: string) => {
    setCheckedDocs((prev) =>
      prev.includes(doc) ? prev.filter((item) => item !== doc) : [...prev, doc]
    );
  };

  const clearFieldError = (field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleFieldBlur = (field: keyof typeof CAREER_FIELD_IDS) => {
    const check = validateCareerApplication({
      fullName,
      mobileNumber,
      area,
      position: selectedPosition,
      drivingExperience,
      message,
      website,
      formStartedAt: formStartedAtRef.current,
    });
    const nextMessage = check.errors[field];
    setErrors((prev) => {
      if (nextMessage) return { ...prev, [field]: nextMessage };
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResult(null);

    const payload = {
      fullName,
      mobileNumber,
      area,
      position: selectedPosition,
      drivingExperience,
      message,
      website,
      formStartedAt: formStartedAtRef.current,
    };

    const clientCheck = validateCareerApplication(payload);
    if (!clientCheck.valid) {
      setErrors(clientCheck.errors);
      focusFirstErrorField(clientCheck.errors, CAREER_FIELD_IDS);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await response.json()) as ApiSubmissionResponse;

      if (json.fieldErrors) {
        setErrors(json.fieldErrors);
        focusFirstErrorField(json.fieldErrors, CAREER_FIELD_IDS);
      }
      setResult(json);

      if (response.ok && json.ok) {
        setFullName("");
        setMobileNumber("");
        setArea("");
        setDrivingExperience("");
        setMessage("");
      }
    } catch {
      setResult({
        ok: false,
        code: "SEND_FAILED",
        message:
          "Network error submitting your application. Please call 86672 99454 directly to apply.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappApplicationSummary = `Hello Drive ON, I would like to apply for ${selectedPosition}. Name: ${fullName || "-"}, Mobile: ${mobileNumber || "-"}, Area: ${area || "-"}, Experience: ${drivingExperience || "-"}. ${message ? `Note: ${message}` : ""}`;

  return (
    <>
      {/* ================================================================= */}
      {/* BAND 1: OBSIDIAN CHARCOAL ARCHITECTURAL 3-ROLE COLUMN STAGE       */}
      {/* ================================================================= */}
      <section
        id="open-positions"
        aria-labelledby="positions-heading"
        className="scroll-mt-[68px] border-t border-gold/25 bg-charcoal py-14 text-ivory sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 border-b border-ivory/15 pb-8 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-px w-7 bg-gold" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
                  Open Positions in Coimbatore
                </span>
              </div>
              <h2
                id="positions-heading"
                className="mt-2.5 font-display text-4xl font-medium tracking-tight text-ivory sm:text-5xl"
              >
                Choose Your Role at Drive ON
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-ivory/75">
              Tap a role to select it for your application below, or call{" "}
              <a
                href={siteConfig.contact.phoneHref}
                className="font-mono font-semibold text-gold underline underline-offset-4 hover:text-ivory"
              >
                {siteConfig.contact.phoneDisplay}
              </a>{" "}
              directly.
            </p>
          </div>

          {/* Connected Architectural 3-Column Divider Table */}
          <div className="mt-10 grid divide-y divide-ivory/15 border border-gold/35 bg-charcoal-soft/45 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {CAREER_ROLES.map((role) => {
              const isSelected = role.title === selectedPosition;
              return (
                <div
                  key={role.id}
                  onClick={() => handleChooseRole(role.title, false)}
                  className={cn(
                    "relative flex cursor-pointer flex-col justify-between p-7 transition-colors sm:p-9",
                    isSelected
                      ? "bg-charcoal-soft"
                      : "hover:bg-charcoal-soft/65"
                  )}
                >
                  {/* Top Active Champagne-Gold Bar */}
                  {isSelected ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 bg-gold"
                    />
                  ) : null}

                  <div>
                    <div className="flex items-center justify-between border-b border-ivory/10 pb-4">
                      <span className="font-mono text-xs font-semibold text-gold">
                        {role.code}
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ivory/55">
                        {role.employmentType}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-3xl font-semibold text-ivory">
                      {role.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                      {role.summary}
                    </p>

                    <div className="mt-6 border-t border-ivory/10 pt-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                        Eligibility
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {role.requirements.map((req) => (
                          <li
                            key={req}
                            className="flex items-start gap-2.5 text-sm font-medium text-ivory/90"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                              aria-hidden="true"
                            />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleChooseRole(role.title, true);
                    }}
                    className={cn(
                      "mt-8 inline-flex w-full items-center justify-center gap-2 rounded-sm px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors",
                      isSelected
                        ? "bg-gold text-charcoal"
                        : "border border-ivory/30 text-ivory hover:border-gold hover:bg-gold hover:text-charcoal"
                    )}
                  >
                    <span>
                      {isSelected
                        ? `Selected: ${role.title}`
                        : `Apply as ${role.title}`}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* BAND 2: STANDARDS & INTERACTIVE DOCUMENT READINESS LEDGER         */}
      {/* ================================================================= */}
      <section className="border-t border-charcoal/10 bg-pure py-14 sm:py-16">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid divide-y divide-charcoal/15 border border-charcoal/15 bg-ivory lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left: What We Expect */}
            <Reveal direction="left" className="p-7 sm:p-10 lg:col-span-6">
              <div className="flex items-center gap-2.5 text-gold-dark">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
                  What We Expect
                </span>
              </div>
              <h2 className="mt-2.5 font-display text-3xl font-semibold text-charcoal sm:text-4xl">
                Professional Standards
              </h2>
              <p className="mt-2 text-sm text-charcoal/75">
                Every team member represents Drive ON at private residences and
                Coimbatore&apos;s hospitality venues.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {CAREER_EXPECTATIONS.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-center justify-between border border-charcoal/15 bg-pure px-4 py-3.5"
                  >
                    <span className="text-sm font-medium text-charcoal">
                      {item}
                    </span>
                    <span className="font-mono text-xs font-semibold text-gold-dark">
                      0{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Right: Interactive Documents Checklist */}
            <Reveal direction="right" className="p-7 sm:p-10 lg:col-span-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-burgundy">
                  <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
                    Keep Ready
                  </span>
                </div>
                <span className="font-mono text-xs text-charcoal/65">
                  {checkedDocs.length}/{CAREER_DOCUMENTS.length} ready
                </span>
              </div>

              <h2 className="mt-2.5 font-display text-3xl font-semibold text-charcoal sm:text-4xl">
                Documents Required
              </h2>
              <p className="mt-2 text-sm text-charcoal/75">
                Tap items below as a quick self-check before onboarding. Keep
                originals and clear copies ready.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {CAREER_DOCUMENTS.map((doc) => {
                  const isReady = checkedDocs.includes(doc);
                  return (
                    <button
                      key={doc}
                      type="button"
                      onClick={() => toggleDocReady(doc)}
                      aria-pressed={isReady}
                      className={cn(
                        "flex items-center justify-between border px-4 py-3.5 text-left transition-colors",
                        isReady
                          ? "border-charcoal bg-charcoal text-ivory"
                          : "border-charcoal/15 bg-pure text-charcoal hover:border-gold"
                      )}
                    >
                      <span className="text-sm font-medium">{doc}</span>
                      <span
                        className={cn(
                          "flex h-5 w-5 items-center justify-center border text-xs transition-colors",
                          isReady
                            ? "border-gold bg-gold text-charcoal"
                            : "border-charcoal/25 text-transparent"
                        )}
                      >
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* BAND 3: FULL-BLEED SPLIT CANDIDATE APPLICATION STUDIO             */}
      {/* ================================================================= */}
      <section
        id="career-application-form"
        aria-labelledby="apply-form-heading"
        className="relative flex min-h-[calc(100dvh-68px)] scroll-mt-[68px] items-stretch overflow-hidden border-t border-gold/35 bg-pure"
      >
        {/* Edge-to-Edge Obsidian Charcoal Left Backdrop (Extended Left of Container) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/2 bg-charcoal lg:block"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px]">
          <div className="grid w-full lg:grid-cols-12 lg:items-stretch">
            {/* Left Dark Candidate Dispatch Panel */}
            <div className="flex flex-col justify-center gap-7 bg-charcoal px-4 py-10 text-ivory sm:px-8 sm:py-12 lg:col-span-5 lg:px-12 lg:py-14">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
                  How to Apply
                </p>
                <h2
                  id="apply-form-heading"
                  className="mt-2.5 font-display text-4xl font-medium tracking-tight text-ivory"
                >
                  Submit Your Application
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ivory/75 sm:text-base">
                  Share your name, mobile number, Coimbatore area, role, and
                  driving experience using the form or apply directly by phone.
                </p>

                {/* Active Selected Position Indicator */}
                <div className="mt-6 border border-gold/35 bg-charcoal-soft px-4 py-3.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                    Selected Role
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold text-ivory">
                    {selectedPosition}
                  </p>
                </div>
              </div>

              <div className="space-y-3 border-t border-ivory/15 pt-6">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex w-full items-center justify-center gap-2.5 rounded-sm bg-gold px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition-colors hover:bg-ivory"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call to Apply: {siteConfig.contact.phoneDisplay}</span>
                </a>

                {siteConfig.contact.emailHref ? (
                  <a
                    href={`${siteConfig.contact.emailHref}?subject=${encodeURIComponent(`Job Application: ${selectedPosition}`)}`}
                    className="flex w-full items-center justify-center gap-2.5 rounded-sm border border-ivory/30 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:border-gold hover:text-gold"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email to Apply</span>
                  </a>
                ) : (
                  <p className="border border-ivory/15 bg-charcoal-soft/75 p-3.5 text-xs text-ivory/75">
                    Email to Apply: Official email pending confirmation — submit
                    the form or call{" "}
                    <span className="font-mono font-semibold text-gold">
                      {siteConfig.contact.phoneDisplay}
                    </span>
                    .
                  </p>
                )}

                <a
                  href={buildWhatsAppUrl(whatsappApplicationSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2.5 rounded-sm border border-gold/40 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:bg-gold hover:text-charcoal"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Apply via WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Clean Application Form */}
            <div className="flex flex-col justify-center bg-pure px-4 py-10 sm:px-8 sm:py-12 lg:col-span-7 lg:px-12 lg:py-14">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-charcoal/10 pb-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy">
                  Candidate Application Details
                </span>
                <span className="text-xs text-charcoal/55">
                  Fields marked * are required
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Honeypot field */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="career-website">Website</label>
                  <input
                    id="career-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="career-fullName"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/80"
                    >
                      Full Name <span className="text-burgundy">*</span>
                    </label>
                    <input
                      id="career-fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      maxLength={100}
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        clearFieldError("fullName");
                      }}
                      onBlur={() => handleFieldBlur("fullName")}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? "career-fullName-err" : undefined}
                      className={cn(
                        "mt-2 w-full rounded-sm border px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:bg-pure focus:outline-none",
                        errors.fullName
                          ? "border-burgundy bg-pure ring-1 ring-burgundy/35"
                          : "border-charcoal/25 bg-ivory/45 focus:border-burgundy"
                      )}
                    />
                    {errors.fullName ? (
                      <p id="career-fullName-err" className="mt-1.5 text-xs text-burgundy" role="alert">
                        {errors.fullName}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="career-mobile"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/80"
                    >
                      Mobile Number <span className="text-burgundy">*</span>
                    </label>
                    <input
                      id="career-mobile"
                      name="mobileNumber"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      maxLength={16}
                      required
                      value={mobileNumber}
                      onChange={(e) => {
                        setMobileNumber(e.target.value);
                        clearFieldError("mobileNumber");
                      }}
                      onBlur={() => handleFieldBlur("mobileNumber")}
                      placeholder="10-digit mobile number"
                      aria-invalid={Boolean(errors.mobileNumber)}
                      aria-describedby={errors.mobileNumber ? "career-mobile-err" : undefined}
                      className={cn(
                        "mt-2 w-full rounded-sm border px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:bg-pure focus:outline-none",
                        errors.mobileNumber
                          ? "border-burgundy bg-pure ring-1 ring-burgundy/35"
                          : "border-charcoal/25 bg-ivory/45 focus:border-burgundy"
                      )}
                    />
                    {errors.mobileNumber ? (
                      <p id="career-mobile-err" className="mt-1.5 text-xs text-burgundy" role="alert">
                        {errors.mobileNumber}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="career-area"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/80"
                    >
                      Area in Coimbatore <span className="text-burgundy">*</span>
                    </label>
                    <input
                      id="career-area"
                      name="area"
                      type="text"
                      list="coimbatore-areas-list"
                      maxLength={80}
                      required
                      value={area}
                      onChange={(e) => {
                        setArea(e.target.value);
                        clearFieldError("area");
                      }}
                      onBlur={() => handleFieldBlur("area")}
                      placeholder="e.g. RS Puram, Peelamedu"
                      aria-invalid={Boolean(errors.area)}
                      aria-describedby={errors.area ? "career-area-err" : undefined}
                      className={cn(
                        "mt-2 w-full rounded-sm border px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:bg-pure focus:outline-none",
                        errors.area
                          ? "border-burgundy bg-pure ring-1 ring-burgundy/35"
                          : "border-charcoal/25 bg-ivory/45 focus:border-burgundy"
                      )}
                    />
                    <datalist id="coimbatore-areas-list">
                      {COIMBATORE_AREAS.map((item) => (
                        <option key={item.name} value={item.name} />
                      ))}
                    </datalist>
                    {errors.area ? (
                      <p id="career-area-err" className="mt-1.5 text-xs text-burgundy" role="alert">
                        {errors.area}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="career-position"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/80"
                    >
                      Applying Position <span className="text-burgundy">*</span>
                    </label>
                    <select
                      id="career-position"
                      name="position"
                      value={selectedPosition}
                      onChange={(e) => {
                        setSelectedPosition(e.target.value);
                        clearFieldError("position");
                      }}
                      aria-invalid={Boolean(errors.position)}
                      aria-describedby={errors.position ? "career-position-err" : undefined}
                      className={cn(
                        "mt-2 w-full rounded-sm border px-4 py-3 text-sm text-charcoal focus:bg-pure focus:outline-none",
                        errors.position
                          ? "border-burgundy bg-pure ring-1 ring-burgundy/35"
                          : "border-charcoal/25 bg-ivory/45 focus:border-burgundy"
                      )}
                    >
                      {CAREER_ROLES.map((role) => (
                        <option key={role.id} value={role.title}>
                          {role.title}
                        </option>
                      ))}
                    </select>
                    {errors.position ? (
                      <p id="career-position-err" className="mt-1.5 text-xs text-burgundy" role="alert">
                        {errors.position}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="career-experience"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/80"
                  >
                    Driving / Hospitality Experience{" "}
                    <span className="text-burgundy">*</span>
                  </label>
                  <input
                    id="career-experience"
                    name="drivingExperience"
                    type="text"
                    maxLength={120}
                    required
                    value={drivingExperience}
                    onChange={(e) => {
                      setDrivingExperience(e.target.value);
                      clearFieldError("drivingExperience");
                    }}
                    onBlur={() => handleFieldBlur("drivingExperience")}
                    placeholder="e.g. 4 years LMV, familiar with automatic and manual cars"
                    aria-invalid={Boolean(errors.drivingExperience)}
                    aria-describedby={errors.drivingExperience ? "career-experience-err" : undefined}
                    className={cn(
                      "mt-2 w-full rounded-sm border px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:bg-pure focus:outline-none",
                      errors.drivingExperience
                        ? "border-burgundy bg-pure ring-1 ring-burgundy/35"
                        : "border-charcoal/25 bg-ivory/45 focus:border-burgundy"
                    )}
                  />
                  {errors.drivingExperience ? (
                    <p id="career-experience-err" className="mt-1.5 text-xs text-burgundy" role="alert">
                      {errors.drivingExperience}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="career-message"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/80"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="career-message"
                    name="message"
                    rows={4}
                    maxLength={1500}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      clearFieldError("message");
                    }}
                    onBlur={() => handleFieldBlur("message")}
                    placeholder="Licence type, automatic/SUV experience, or availability..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "career-message-err" : undefined}
                    className={cn(
                      "mt-2 w-full rounded-sm border px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:bg-pure focus:outline-none",
                      errors.message
                        ? "border-burgundy bg-pure ring-1 ring-burgundy/35"
                        : "border-charcoal/25 bg-ivory/45 focus:border-burgundy"
                    )}
                  />
                  {errors.message ? (
                    <p id="career-message-err" className="mt-1.5 text-xs text-burgundy" role="alert">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                {result ? (
                  <div
                    role="status"
                    className={cn(
                      "border p-4 text-sm",
                      result.ok
                        ? "border-emerald-700/30 bg-emerald-50 text-emerald-950"
                        : "border-burgundy/40 bg-ivory text-charcoal"
                    )}
                  >
                    <div className="flex items-start gap-3">
                      {result.ok ? (
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertTriangle
                          className="mt-0.5 h-5 w-5 shrink-0 text-burgundy"
                          aria-hidden="true"
                        />
                      )}
                      <div className="space-y-3">
                        <p className="leading-relaxed">{result.message}</p>
                        {!result.ok && result.code === "CONFIG_MISSING" ? (
                          <div className="flex flex-wrap gap-2.5">
                            <a
                              href={buildWhatsAppUrl(whatsappApplicationSummary)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-sm bg-charcoal px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ivory hover:bg-burgundy"
                            >
                              <WhatsAppIcon className="h-3.5 w-3.5" />
                              <span>Send Application via WhatsApp</span>
                            </a>
                            <a
                              href={siteConfig.contact.phoneHref}
                              className="inline-flex items-center gap-2 rounded-sm border border-burgundy px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-burgundy hover:bg-burgundy hover:text-ivory"
                            >
                              <Phone className="h-3.5 w-3.5" />
                              <span>Call {siteConfig.contact.phoneDisplay}</span>
                            </a>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-charcoal px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-burgundy disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {submitting ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Submitting Application...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Application</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>

                  <p className="text-xs text-charcoal/60">
                    Valid licence &amp; Aadhaar checked during onboarding.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
