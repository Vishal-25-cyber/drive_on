"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Phone,
} from "lucide-react";
import { COIMBATORE_AREAS, SERVICES } from "@/lib/constants";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site-config";
import { validateContactEnquiry } from "@/lib/validation";
import type { ApiSubmissionResponse } from "@/types";
import { cn, focusFirstErrorField } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/shared/ActionButtons";

const TIMING_OPTIONS = [
  "Right Now",
  "Within 1 Hour",
  "Today Evening",
  "Tonight",
  "Tomorrow Morning",
  "Tomorrow Evening",
  "This Weekend",
  "Flexible",
] as const;

const CONTACT_FIELD_IDS: Record<string, string> = {
  fullName: "contact-fullName",
  phone: "contact-phone",
  pickupArea: "contact-pickupArea",
  preferredDateTime: "contact-dateTime",
  email: "contact-email",
  message: "contact-message",
};

export function ContactEnquiryForm() {
  const searchParams = useSearchParams();
  const paramService = searchParams.get("service") || SERVICES[0].title;
  const paramArea = searchParams.get("area") || "";

  return (
    <ContactEnquiryFormFields
      key={`${paramService}::${paramArea}`}
      initialService={paramService}
      initialArea={paramArea}
    />
  );
}

function ContactEnquiryFormFields({
  initialService,
  initialArea,
}: {
  initialService: string;
  initialArea: string;
}) {
  const isPresetArea =
    !initialArea ||
    COIMBATORE_AREAS.some((areaItem) => areaItem.name === initialArea);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceType, setServiceType] = useState(initialService);
  const [areaSelection, setAreaSelection] = useState(
    isPresetArea ? initialArea : "__OTHER__"
  );
  const [customArea, setCustomArea] = useState(isPresetArea ? "" : initialArea);
  const [timingSelection, setTimingSelection] = useState("");
  const [customTiming, setCustomTiming] = useState("");
  const [openDropdown, setOpenDropdown] = useState<"area" | "timing" | null>(
    null
  );
  const areaDropdownRef = useRef<HTMLDivElement>(null);
  const timingDropdownRef = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const formStartedAtRef = useRef<number>(0);

  const pickupArea = areaSelection === "__OTHER__" ? customArea : areaSelection;
  const preferredDateTime =
    timingSelection === "__CUSTOM__" ? customTiming : timingSelection;

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ApiSubmissionResponse | null>(null);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (!openDropdown) return;
    const handleOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const inArea = areaDropdownRef.current?.contains(target);
      const inTiming = timingDropdownRef.current?.contains(target);
      if (!inArea && !inTiming) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenDropdown(null);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [openDropdown]);

  const clearFieldError = (field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleFieldBlur = (field: keyof typeof CONTACT_FIELD_IDS) => {
    const check = validateContactEnquiry({
      fullName,
      phone,
      email,
      serviceType,
      pickupArea,
      preferredDateTime,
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
      phone,
      email,
      serviceType,
      pickupArea,
      preferredDateTime,
      message,
      website,
      formStartedAt: formStartedAtRef.current,
    };

    const clientCheck = validateContactEnquiry(payload);
    if (!clientCheck.valid) {
      setErrors(clientCheck.errors);
      focusFirstErrorField(clientCheck.errors, CONTACT_FIELD_IDS);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await response.json()) as ApiSubmissionResponse;

      if (json.fieldErrors) {
        setErrors(json.fieldErrors);
        focusFirstErrorField(json.fieldErrors, CONTACT_FIELD_IDS);
      }
      setResult(json);

      if (response.ok && json.ok) {
        setFullName("");
        setPhone("");
        setEmail("");
        setTimingSelection("");
        setCustomTiming("");
        setMessage("");
      }
    } catch {
      setResult({
        ok: false,
        code: "SEND_FAILED",
        message:
          "Network error submitting your enquiry. Please call 86672 99454 directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappSummary = `Hello Drive ON, booking enquiry for ${serviceType}. Name: ${fullName || "-"}, Mobile: ${phone || "-"}, Pickup Area: ${pickupArea || "-"}, Preferred Time: ${preferredDateTime || "Flexible"}. Details: ${message || "-"}`;

  return (
    <div className="flex h-full flex-col justify-center border border-gold/35 bg-charcoal-soft p-5 text-ivory shadow-2xl sm:p-7">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-ivory/10 pb-3">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
          Trip &amp; Valet Booking Details
        </span>
        <span className="text-xs text-ivory/55">
          Fields marked * are required
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Honeypot anti-spam field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        {/* Service Selection Pills */}
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory/80">
            1. Select Service Needed <span className="text-gold">*</span>
          </label>
          <div
            role="group"
            aria-label="Select Drive ON service"
            className="mt-2 flex flex-wrap gap-1.5"
          >
            {SERVICES.map((service) => {
              const selected = serviceType === service.title;
              return (
                <button
                  key={service.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setServiceType(service.title);
                    clearFieldError("serviceType");
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-semibold transition-colors",
                    selected
                      ? "border-gold bg-gold text-charcoal shadow-sm"
                      : "border-ivory/20 bg-charcoal text-ivory/85 hover:border-gold hover:text-gold"
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[10px]",
                      selected ? "text-charcoal" : "text-gold"
                    )}
                  >
                    {service.number}
                  </span>
                  <span>{service.title}</span>
                </button>
              );
            })}
          </div>
          {errors.serviceType ? (
            <p className="mt-1 text-xs text-red-400" role="alert">
              {errors.serviceType}
            </p>
          ) : null}
        </div>

        {/* Name & Mobile */}
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-fullName"
              className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory/80"
            >
              Your Name <span className="text-gold">*</span>
            </label>
            <input
              id="contact-fullName"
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
              placeholder="Full name"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "contact-fullName-err" : undefined}
              className={cn(
                "mt-1.5 w-full rounded-sm border bg-charcoal px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory/35 focus:outline-none",
                errors.fullName
                  ? "border-red-400 ring-1 ring-red-400/40"
                  : "border-ivory/20 focus:border-gold"
              )}
            />
            {errors.fullName ? (
              <p id="contact-fullName-err" className="mt-1 text-xs text-red-400" role="alert">
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory/80"
            >
              Mobile Number <span className="text-gold">*</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              maxLength={16}
              required
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                clearFieldError("phone");
              }}
              onBlur={() => handleFieldBlur("phone")}
              placeholder="10-digit mobile number"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "contact-phone-err" : undefined}
              className={cn(
                "mt-1.5 w-full rounded-sm border bg-charcoal px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory/35 focus:outline-none",
                errors.phone
                  ? "border-red-400 ring-1 ring-red-400/40"
                  : "border-ivory/20 focus:border-gold"
              )}
            />
            {errors.phone ? (
              <p id="contact-phone-err" className="mt-1 text-xs text-red-400" role="alert">
                {errors.phone}
              </p>
            ) : null}
          </div>
        </div>

        {/* Compact Popover Area Picker & Timing Dropdown */}
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div ref={areaDropdownRef} className="relative">
            <label
              htmlFor="contact-pickupArea"
              className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory/80"
            >
              Pickup Area / Venue <span className="text-gold">*</span>
            </label>
            <button
              id="contact-pickupArea"
              type="button"
              aria-haspopup="listbox"
              aria-expanded={openDropdown === "area"}
              aria-describedby={errors.pickupArea ? "contact-pickupArea-err" : undefined}
              onClick={() =>
                setOpenDropdown((prev) => (prev === "area" ? null : "area"))
              }
              className={cn(
                "mt-1.5 flex w-full items-center justify-between rounded-sm border bg-charcoal px-3.5 py-2.5 text-left text-sm focus:outline-none",
                areaSelection ? "text-ivory" : "text-ivory/45",
                errors.pickupArea
                  ? "border-red-400 ring-1 ring-red-400/40"
                  : openDropdown === "area"
                    ? "border-gold"
                    : "border-ivory/20 hover:border-ivory/40 focus:border-gold"
              )}
            >
              <span className="truncate">
                {areaSelection === "__OTHER__"
                  ? "Other Nearby Area / Venue"
                  : areaSelection || "Select Coimbatore area..."}
              </span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 text-gold transition-transform duration-150",
                  openDropdown === "area" && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>

            {openDropdown === "area" ? (
              <div
                role="listbox"
                aria-label="Covered Coimbatore Areas"
                className="absolute left-0 z-30 mt-1.5 w-full min-w-[290px] border border-gold/55 bg-charcoal p-2 shadow-2xl sm:w-[340px]"
              >
                <div className="grid grid-cols-2 gap-1">
                  {COIMBATORE_AREAS.map((area) => {
                    const selected = areaSelection === area.name;
                    return (
                      <button
                        key={area.name}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          setAreaSelection(area.name);
                          setOpenDropdown(null);
                          clearFieldError("pickupArea");
                        }}
                        className={cn(
                          "rounded-sm px-2.5 py-1.5 text-left text-xs font-medium transition-colors",
                          selected
                            ? "bg-gold font-semibold text-charcoal"
                            : "text-ivory/85 hover:bg-charcoal-soft hover:text-gold"
                        )}
                      >
                        {area.name}
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAreaSelection("__OTHER__");
                    setOpenDropdown(null);
                    clearFieldError("pickupArea");
                  }}
                  className={cn(
                    "mt-1.5 w-full border-t border-ivory/10 px-2.5 pt-2 pb-1 text-left text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors",
                    areaSelection === "__OTHER__"
                      ? "text-gold"
                      : "text-gold/80 hover:text-ivory"
                  )}
                >
                  + Other Area / Venue
                </button>
              </div>
            ) : null}

            {areaSelection === "__OTHER__" ? (
              <input
                id="contact-customArea"
                name="customArea"
                type="text"
                maxLength={80}
                required
                value={customArea}
                onChange={(e) => {
                  setCustomArea(e.target.value);
                  clearFieldError("pickupArea");
                }}
                onBlur={() => handleFieldBlur("pickupArea")}
                placeholder="Enter street, hotel, or venue name"
                aria-invalid={Boolean(errors.pickupArea)}
                className="mt-2 w-full rounded-sm border border-gold/45 bg-charcoal px-3.5 py-2 text-sm text-ivory placeholder:text-ivory/35 focus:border-gold focus:outline-none"
              />
            ) : null}

            {errors.pickupArea ? (
              <p id="contact-pickupArea-err" className="mt-1 text-xs text-red-400" role="alert">
                {errors.pickupArea}
              </p>
            ) : null}
          </div>

          <div ref={timingDropdownRef} className="relative">
            <label
              htmlFor="contact-dateTime"
              className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory/80"
            >
              Date &amp; Time (Optional)
            </label>
            <button
              id="contact-dateTime"
              type="button"
              aria-haspopup="listbox"
              aria-expanded={openDropdown === "timing"}
              aria-describedby={
                errors.preferredDateTime ? "contact-dateTime-err" : undefined
              }
              onClick={() =>
                setOpenDropdown((prev) => (prev === "timing" ? null : "timing"))
              }
              className={cn(
                "mt-1.5 flex w-full items-center justify-between rounded-sm border bg-charcoal px-3.5 py-2.5 text-left text-sm focus:outline-none",
                timingSelection ? "text-ivory" : "text-ivory/45",
                errors.preferredDateTime
                  ? "border-red-400 ring-1 ring-red-400/40"
                  : openDropdown === "timing"
                    ? "border-gold"
                    : "border-ivory/20 hover:border-ivory/40 focus:border-gold"
              )}
            >
              <span className="truncate">
                {timingSelection === "__CUSTOM__"
                  ? "Custom Date & Time"
                  : timingSelection || "Select timing..."}
              </span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 text-gold transition-transform duration-150",
                  openDropdown === "timing" && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>

            {openDropdown === "timing" ? (
              <div
                role="listbox"
                aria-label="Preferred Dispatch Timing"
                className="absolute right-0 z-30 mt-1.5 w-full min-w-[260px] border border-gold/55 bg-charcoal p-2 shadow-2xl sm:w-[310px]"
              >
                <div className="grid grid-cols-2 gap-1">
                  {TIMING_OPTIONS.map((slot) => {
                    const selected = timingSelection === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          setTimingSelection(slot);
                          setOpenDropdown(null);
                          clearFieldError("preferredDateTime");
                        }}
                        className={cn(
                          "rounded-sm px-2.5 py-1.5 text-left text-xs font-medium transition-colors",
                          selected
                            ? "bg-gold font-semibold text-charcoal"
                            : "text-ivory/85 hover:bg-charcoal-soft hover:text-gold"
                        )}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-1.5 flex items-center justify-between border-t border-ivory/10 px-2.5 pt-2 pb-1">
                  <button
                    type="button"
                    onClick={() => {
                      setTimingSelection("__CUSTOM__");
                      setOpenDropdown(null);
                      clearFieldError("preferredDateTime");
                    }}
                    className={cn(
                      "text-left text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors",
                      timingSelection === "__CUSTOM__"
                        ? "text-gold"
                        : "text-gold/80 hover:text-ivory"
                    )}
                  >
                    + Custom Date &amp; Time
                  </button>
                  {timingSelection ? (
                    <button
                      type="button"
                      onClick={() => {
                        setTimingSelection("");
                        setCustomTiming("");
                        setOpenDropdown(null);
                        clearFieldError("preferredDateTime");
                      }}
                      className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ivory/50 hover:text-ivory"
                    >
                      Clear
                    </button>
                  ) : null}
                </div>
              </div>
            ) : null}

            {timingSelection === "__CUSTOM__" ? (
              <input
                id="contact-customDateTime"
                name="customDateTime"
                type="text"
                maxLength={80}
                value={customTiming}
                onChange={(e) => {
                  setCustomTiming(e.target.value);
                  clearFieldError("preferredDateTime");
                }}
                onBlur={() => handleFieldBlur("preferredDateTime")}
                placeholder="e.g. Saturday 9:30 PM"
                aria-invalid={Boolean(errors.preferredDateTime)}
                className="mt-2 w-full rounded-sm border border-gold/45 bg-charcoal px-3.5 py-2 text-sm text-ivory placeholder:text-ivory/35 focus:border-gold focus:outline-none"
              />
            ) : null}

            {errors.preferredDateTime ? (
              <p id="contact-dateTime-err" className="mt-1 text-xs text-red-400" role="alert">
                {errors.preferredDateTime}
              </p>
            ) : null}
          </div>
        </div>

        {/* Optional Email + Trip Details */}
        <div className="grid gap-3.5 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <label
              htmlFor="contact-email"
              className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory/80"
            >
              Your Email (Optional)
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={120}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearFieldError("email");
              }}
              onBlur={() => handleFieldBlur("email")}
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-err" : undefined}
              className={cn(
                "mt-1.5 w-full rounded-sm border bg-charcoal px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory/35 focus:outline-none",
                errors.email
                  ? "border-red-400 ring-1 ring-red-400/40"
                  : "border-ivory/20 focus:border-gold"
              )}
            />
            {errors.email ? (
              <p id="contact-email-err" className="mt-1 text-xs text-red-400" role="alert">
                {errors.email}
              </p>
            ) : null}
          </div>

          <div className="sm:col-span-7">
            <label
              htmlFor="contact-message"
              className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory/80"
            >
              Trip or Venue Details <span className="text-gold">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={2}
              maxLength={1500}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                clearFieldError("message");
              }}
              onBlur={() => handleFieldBlur("message")}
              placeholder="Pickup/drop points, car transmission, or guest count..."
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "contact-message-err" : undefined}
              className={cn(
                "mt-1.5 w-full rounded-sm border bg-charcoal px-3.5 py-2 text-sm text-ivory placeholder:text-ivory/35 focus:outline-none",
                errors.message
                  ? "border-red-400 ring-1 ring-red-400/40"
                  : "border-ivory/20 focus:border-gold"
              )}
            />
            {errors.message ? (
              <p id="contact-message-err" className="mt-1 text-xs text-red-400" role="alert">
                {errors.message}
              </p>
            ) : null}
          </div>
        </div>

        {result ? (
          <div
            role="status"
            className={cn(
              "border p-3.5 text-xs sm:text-sm",
              result.ok
                ? "border-emerald-500/40 bg-emerald-950/60 text-emerald-100"
                : "border-gold/50 bg-charcoal text-ivory"
            )}
          >
            <div className="flex items-start gap-3">
              {result.ok ? (
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
              ) : (
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
              )}
              <div className="space-y-2.5">
                <p className="leading-relaxed">{result.message}</p>
                {!result.ok && result.code === "CONFIG_MISSING" ? (
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={buildWhatsAppUrl(whatsappSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-sm bg-gold px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal hover:bg-ivory"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-ivory/30 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory hover:border-gold hover:text-gold"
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

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-ivory disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2
                  className="h-4 w-4 animate-spin"
                  aria-hidden="true"
                />
                <span>Sending Enquiry...</span>
              </>
            ) : (
              <>
                <span>Send Enquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>

          <a
            href={buildWhatsAppUrl(whatsappSummary)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-ivory/25 bg-charcoal px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Send via WhatsApp</span>
          </a>
        </div>
      </form>
    </div>
  );
}
