"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { CAREER_ROLES, COIMBATORE_AREAS } from "@/lib/constants";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site-config";
import { validateCareerApplication } from "@/lib/validation";
import type { ApiSubmissionResponse } from "@/types";
import { cn } from "@/lib/utils";

export function CareersInteractiveSection() {
  const [selectedPosition, setSelectedPosition] = useState<string>(
    CAREER_ROLES[0].title
  );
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

  const handleChooseRole = (roleTitle: string) => {
    setSelectedPosition(roleTitle);
    setErrors((prev) => ({ ...prev, position: "" }));
    const formEl = document.getElementById("career-application-form");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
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
    <div className="space-y-14">
      {/* Open Positions Showcase */}
      <section aria-labelledby="positions-heading">
        <div className="flex flex-col justify-between gap-4 border-b border-charcoal/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-burgundy">
              Open Positions in Coimbatore
            </p>
            <h2
              id="positions-heading"
              className="mt-2 font-display text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl"
            >
              Join Our Driver &amp; Valet Team
            </h2>
          </div>
          <p className="max-w-md text-sm text-charcoal/75">
            Select a role to pre-fill the application form below, or call{" "}
            <a
              href={siteConfig.contact.phoneHref}
              className="font-mono font-semibold text-burgundy underline underline-offset-4"
            >
              {siteConfig.contact.phoneDisplay}
            </a>{" "}
            directly.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {CAREER_ROLES.map((role) => {
            const isSelected = role.title === selectedPosition;
            return (
              <div
                key={role.id}
                className={cn(
                  "flex flex-col justify-between border p-7 transition-all",
                  isSelected
                    ? "border-burgundy bg-pure shadow-lg shadow-charcoal/5"
                    : "border-charcoal/15 bg-pure/80 hover:border-charcoal/40"
                )}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-charcoal/10 pb-4">
                    <span className="font-mono text-xs font-semibold text-burgundy">
                      {role.code}
                    </span>
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-charcoal/55">
                      {role.employmentType}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-semibold text-charcoal">
                    {role.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                    {role.summary}
                  </p>

                  <div className="mt-6 border-t border-charcoal/10 pt-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal/60">
                      Eligibility
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {role.requirements.map((req) => (
                        <li
                          key={req}
                          className="flex items-start gap-2.5 text-sm font-medium text-charcoal/85"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-burgundy"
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
                  onClick={() => handleChooseRole(role.title)}
                  className={cn(
                    "mt-8 inline-flex w-full items-center justify-center gap-2 rounded-sm px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors",
                    isSelected
                      ? "bg-burgundy text-ivory hover:bg-burgundy-deep"
                      : "border border-charcoal/25 bg-ivory text-charcoal hover:border-burgundy hover:bg-burgundy hover:text-ivory"
                  )}
                >
                  <span>
                    {isSelected ? `Selected: ${role.title}` : `Apply as ${role.title}`}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Application Form Section */}
      <section
        id="career-application-form"
        aria-labelledby="apply-form-heading"
        className="scroll-mt-24 border border-charcoal/15 bg-pure p-6 shadow-sm sm:p-10 lg:p-12"
      >
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Application Guidance */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-burgundy">
              How to Apply
            </p>
            <h2
              id="apply-form-heading"
              className="mt-2 font-display text-4xl font-semibold tracking-tight text-charcoal"
            >
              Submit Your Application
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/75 sm:text-base">
              Call{" "}
              <a
                href={siteConfig.contact.phoneHref}
                className="font-mono font-semibold text-burgundy underline underline-offset-4"
              >
                {siteConfig.contact.phoneDisplay}
              </a>{" "}
              or submit your name, mobile number, Coimbatore area, applying
              role, and driving experience through this channel.
            </p>

            <div className="mt-8 space-y-3 border-t border-charcoal/15 pt-6">
              <a
                href={siteConfig.contact.phoneHref}
                className="flex w-full items-center justify-center gap-2.5 rounded-sm bg-burgundy px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-burgundy-deep"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call to Apply: {siteConfig.contact.phoneDisplay}</span>
              </a>

              {siteConfig.contact.emailHref ? (
                <a
                  href={`${siteConfig.contact.emailHref}?subject=${encodeURIComponent(`Job Application: ${selectedPosition}`)}`}
                  className="flex w-full items-center justify-center gap-2.5 rounded-sm border border-charcoal/25 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition-colors hover:border-burgundy hover:text-burgundy"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email to Apply</span>
                </a>
              ) : (
                <p className="border border-charcoal/15 bg-ivory p-3.5 text-xs text-charcoal/75">
                  Email to Apply: Official email pending confirmation — submit
                  the form or call{" "}
                  <span className="font-mono font-semibold text-burgundy">
                    {siteConfig.contact.phoneDisplay}
                  </span>
                  .
                </p>
              )}

              <a
                href={buildWhatsAppUrl(whatsappApplicationSummary)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2.5 rounded-sm border border-charcoal/25 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-ivory"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Apply via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className="mt-2 w-full rounded-sm border border-charcoal/25 bg-ivory/45 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-burgundy focus:bg-pure focus:outline-none"
                  />
                  {errors.fullName ? (
                    <p className="mt-1.5 text-xs text-burgundy" role="alert">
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
                    required
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="10-digit mobile number"
                    aria-invalid={Boolean(errors.mobileNumber)}
                    className="mt-2 w-full rounded-sm border border-charcoal/25 bg-ivory/45 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-burgundy focus:bg-pure focus:outline-none"
                  />
                  {errors.mobileNumber ? (
                    <p className="mt-1.5 text-xs text-burgundy" role="alert">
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
                    required
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="e.g. RS Puram, Peelamedu"
                    aria-invalid={Boolean(errors.area)}
                    className="mt-2 w-full rounded-sm border border-charcoal/25 bg-ivory/45 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-burgundy focus:bg-pure focus:outline-none"
                  />
                  <datalist id="coimbatore-areas-list">
                    {COIMBATORE_AREAS.map((item) => (
                      <option key={item.name} value={item.name} />
                    ))}
                  </datalist>
                  {errors.area ? (
                    <p className="mt-1.5 text-xs text-burgundy" role="alert">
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
                    onChange={(e) => setSelectedPosition(e.target.value)}
                    aria-invalid={Boolean(errors.position)}
                    className="mt-2 w-full rounded-sm border border-charcoal/25 bg-ivory/45 px-4 py-3 text-sm text-charcoal focus:border-burgundy focus:bg-pure focus:outline-none"
                  >
                    {CAREER_ROLES.map((role) => (
                      <option key={role.id} value={role.title}>
                        {role.title}
                      </option>
                    ))}
                  </select>
                  {errors.position ? (
                    <p className="mt-1.5 text-xs text-burgundy" role="alert">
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
                  required
                  value={drivingExperience}
                  onChange={(e) => setDrivingExperience(e.target.value)}
                  placeholder="e.g. 4 years LMV, familiar with automatic and manual cars"
                  aria-invalid={Boolean(errors.drivingExperience)}
                  className="mt-2 w-full rounded-sm border border-charcoal/25 bg-ivory/45 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-burgundy focus:bg-pure focus:outline-none"
                />
                {errors.drivingExperience ? (
                  <p className="mt-1.5 text-xs text-burgundy" role="alert">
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
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Licence type, automatic/SUV experience, or availability..."
                  className="mt-2 w-full rounded-sm border border-charcoal/25 bg-ivory/45 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-burgundy focus:bg-pure focus:outline-none"
                />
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
                            <MessageCircle className="h-3.5 w-3.5" />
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

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-charcoal px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-burgundy disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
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
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
