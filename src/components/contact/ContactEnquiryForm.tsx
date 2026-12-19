"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Phone,
} from "lucide-react";
import { COIMBATORE_AREAS, SERVICES } from "@/lib/constants";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site-config";
import { validateContactEnquiry } from "@/lib/validation";
import type { ApiSubmissionResponse } from "@/types";
import { cn } from "@/lib/utils";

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
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceType, setServiceType] = useState(initialService);
  const [pickupArea, setPickupArea] = useState(initialArea);
  const [preferredDateTime, setPreferredDateTime] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const formStartedAtRef = useRef<number>(0);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ApiSubmissionResponse | null>(null);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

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
      }
      setResult(json);

      if (response.ok && json.ok) {
        setFullName("");
        setPhone("");
        setEmail("");
        setPreferredDateTime("");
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
    <div
      id="enquiry-form"
      className="scroll-mt-24 border border-charcoal/15 bg-pure p-6 shadow-sm sm:p-10"
    >
      <div className="border-b border-charcoal/10 pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
          Booking &amp; Valet Enquiry
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-charcoal sm:text-4xl">
          Request a Driver or Valet Team
        </h2>
        <p className="mt-2 text-sm text-charcoal/75">
          Share pickup, drop, schedule, and service details. For immediate
          dispatches, call{" "}
          <a
            href={siteConfig.contact.phoneHref}
            className="font-mono font-semibold text-burgundy underline underline-offset-4"
          >
            {siteConfig.contact.phoneDisplay}
          </a>
          .
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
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

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-fullName"
              className="block text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/80"
            >
              Your Name <span className="text-burgundy">*</span>
            </label>
            <input
              id="contact-fullName"
              name="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Full name"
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
              htmlFor="contact-phone"
              className="block text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/80"
            >
              Mobile Number <span className="text-burgundy">*</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10-digit mobile number"
              aria-invalid={Boolean(errors.phone)}
              className="mt-2 w-full rounded-sm border border-charcoal/25 bg-ivory/45 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-burgundy focus:bg-pure focus:outline-none"
            />
            {errors.phone ? (
              <p className="mt-1.5 text-xs text-burgundy" role="alert">
                {errors.phone}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-serviceType"
              className="block text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/80"
            >
              Service Needed <span className="text-burgundy">*</span>
            </label>
            <select
              id="contact-serviceType"
              name="serviceType"
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              aria-invalid={Boolean(errors.serviceType)}
              className="mt-2 w-full rounded-sm border border-charcoal/25 bg-ivory/45 px-4 py-3 text-sm text-charcoal focus:border-burgundy focus:bg-pure focus:outline-none"
            >
              {SERVICES.map((service) => (
                <option key={service.id} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>
            {errors.serviceType ? (
              <p className="mt-1.5 text-xs text-burgundy" role="alert">
                {errors.serviceType}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-pickupArea"
              className="block text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/80"
            >
              Pickup Area / Venue <span className="text-burgundy">*</span>
            </label>
            <input
              id="contact-pickupArea"
              name="pickupArea"
              type="text"
              list="contact-areas-list"
              required
              value={pickupArea}
              onChange={(e) => setPickupArea(e.target.value)}
              placeholder="e.g. Race Course, RS Puram"
              aria-invalid={Boolean(errors.pickupArea)}
              className="mt-2 w-full rounded-sm border border-charcoal/25 bg-ivory/45 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-burgundy focus:bg-pure focus:outline-none"
            />
            <datalist id="contact-areas-list">
              {COIMBATORE_AREAS.map((area) => (
                <option key={area.name} value={area.name} />
              ))}
            </datalist>
            {errors.pickupArea ? (
              <p className="mt-1.5 text-xs text-burgundy" role="alert">
                {errors.pickupArea}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/80"
            >
              Your Email (Optional)
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              className="mt-2 w-full rounded-sm border border-charcoal/25 bg-ivory/45 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-burgundy focus:bg-pure focus:outline-none"
            />
            {errors.email ? (
              <p className="mt-1.5 text-xs text-burgundy" role="alert">
                {errors.email}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-dateTime"
              className="block text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/80"
            >
              Preferred Date &amp; Time (Optional)
            </label>
            <input
              id="contact-dateTime"
              name="preferredDateTime"
              type="text"
              value={preferredDateTime}
              onChange={(e) => setPreferredDateTime(e.target.value)}
              placeholder="e.g. Tonight 9:30 PM or Tomorrow 7 AM"
              className="mt-2 w-full rounded-sm border border-charcoal/25 bg-ivory/45 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-burgundy focus:bg-pure focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/80"
          >
            Trip or Event Details <span className="text-burgundy">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share pickup & drop points, car type (manual/automatic), or expected guest car count for valet..."
            aria-invalid={Boolean(errors.message)}
            className="mt-2 w-full rounded-sm border border-charcoal/25 bg-ivory/45 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-burgundy focus:bg-pure focus:outline-none"
          />
          {errors.message ? (
            <p className="mt-1.5 text-xs text-burgundy" role="alert">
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
                      href={buildWhatsAppUrl(whatsappSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm bg-charcoal px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ivory hover:bg-burgundy"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Send Details via WhatsApp</span>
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

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-burgundy px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-burgundy-deep disabled:cursor-not-allowed disabled:opacity-60"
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
            className="inline-flex items-center gap-2 rounded-sm border border-charcoal/25 px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-ivory"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Send via WhatsApp</span>
          </a>
        </div>
      </form>
    </div>
  );
}
