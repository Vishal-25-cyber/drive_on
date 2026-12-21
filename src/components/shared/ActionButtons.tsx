import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/**
 * Recognizable WhatsApp emblem (speech balloon containing phone receiver).
 */
export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-4 w-4 shrink-0", className)}
    >
      <path
        d="M12.04 2a9.94 9.94 0 0 0-8.61 14.91L2 22l5.22-1.37A9.95 9.95 0 1 0 12.04 2Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M16.47 14.23c-.22-.11-1.32-.65-1.52-.72-.2-.08-.35-.11-.5.11-.15.22-.58.72-.71.87-.13.15-.26.17-.48.06-.22-.11-.95-.35-1.81-1.12-.67-.6-1.12-1.34-1.25-1.56-.13-.22-.01-.34.1-.45.1-.1.22-.26.33-.39.11-.13.15-.22.22-.37.08-.15.04-.28-.02-.39-.05-.11-.5-1.2-.68-1.64-.18-.43-.36-.37-.5-.38h-.43c-.15 0-.39.06-.59.28-.2.22-.78.76-.78 1.86 0 1.1.8 2.16.91 2.31.11.15 1.57 2.4 3.81 3.36 1.38.6 1.92.65 2.61.55.42-.06 1.29-.53 1.47-1.04.19-.51.19-.95.13-1.04-.05-.09-.2-.15-.43-.26Z"
        fill="currentColor"
      />
    </svg>
  );
}

interface CallButtonProps {
  label?: string;
  variant?: "primary" | "dark" | "outline-light" | "outline-dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function CallButton({
  label = `Call ${siteConfig.contact.phoneDisplay}`,
  variant = "primary",
  size = "md",
  className,
}: CallButtonProps) {
  const styles = {
    primary:
      "bg-burgundy text-ivory hover:bg-burgundy-deep border border-gold/30 shadow-sm",
    dark: "bg-charcoal text-ivory hover:bg-charcoal-soft border border-charcoal",
    "outline-light":
      "border border-ivory/40 text-ivory hover:border-gold hover:text-gold bg-charcoal/40",
    "outline-dark":
      "border border-charcoal/30 text-charcoal hover:border-burgundy hover:text-burgundy bg-transparent",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs tracking-[0.14em]",
    md: "px-5 py-3 text-xs tracking-[0.16em]",
    lg: "px-7 py-4 text-xs tracking-[0.18em]",
  };

  return (
    <a
      href={siteConfig.contact.phoneHref}
      aria-label={`Open phone dialer with ${siteConfig.contact.phoneDisplay}`}
      className={cn(
        "inline-flex items-center justify-center gap-2.5 rounded-sm font-semibold uppercase transition-all duration-200",
        styles[variant],
        sizes[size],
        className
      )}
    >
      <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

interface EmailOrEnquiryButtonProps {
  label?: string;
  fallbackHref?: string;
  fallbackLabel?: string;
  subject?: string;
  variant?: "outline-dark" | "outline-light" | "gold" | "ivory";
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Renders a direct `mailto:` link once `NEXT_PUBLIC_BUSINESS_EMAIL` is configured;
 * otherwise routes cleanly to the live enquiry/application form without fabricating an email.
 */
export function EmailOrEnquiryButton({
  label = "Mail Us",
  fallbackHref = "/contact#enquiry-form",
  fallbackLabel = "Send Enquiry",
  subject,
  variant = "outline-dark",
  size = "md",
  className,
}: EmailOrEnquiryButtonProps) {
  const styles = {
    "outline-dark":
      "border border-charcoal/25 text-charcoal hover:border-burgundy hover:bg-burgundy hover:text-ivory active:bg-burgundy-deep active:text-ivory",
    "outline-light":
      "border border-ivory/35 text-ivory hover:border-gold hover:bg-gold hover:text-charcoal active:bg-gold active:text-charcoal",
    gold: "border border-gold bg-gold text-charcoal",
    ivory:
      "bg-ivory text-charcoal hover:bg-pure border border-charcoal/15 shadow-sm",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs tracking-[0.14em]",
    md: "px-5 py-3 text-xs tracking-[0.16em]",
    lg: "px-7 py-4 text-xs tracking-[0.18em]",
  };

  const baseClass = cn(
    "inline-flex items-center justify-center gap-2.5 rounded-sm font-semibold uppercase transition-all duration-200",
    styles[variant],
    sizes[size],
    className
  );

  if (siteConfig.contact.emailHref) {
    const mailto = subject
      ? `${siteConfig.contact.emailHref}?subject=${encodeURIComponent(subject)}`
      : siteConfig.contact.emailHref;

    return (
      <a href={mailto} className={baseClass}>
        <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <Link href={fallbackHref} className={baseClass}>
      <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{fallbackLabel}</span>
    </Link>
  );
}

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: "dark" | "outline-light" | "outline-dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function WhatsAppButton({
  message = "Hello Drive ON, I would like to enquire about booking a driver / valet service in Coimbatore.",
  label = "WhatsApp Enquiry",
  variant = "outline-dark",
  size = "md",
  className,
}: WhatsAppButtonProps) {
  const styles = {
    dark: "bg-charcoal text-ivory border border-gold/40 hover:bg-burgundy",
    "outline-light":
      "border border-gold/50 text-gold hover:bg-gold hover:text-charcoal",
    "outline-dark":
      "border border-charcoal/25 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs tracking-[0.14em]",
    md: "px-5 py-3 text-xs tracking-[0.16em]",
    lg: "px-7 py-4 text-xs tracking-[0.18em]",
  };

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2.5 rounded-sm font-semibold uppercase transition-all duration-200",
        styles[variant],
        sizes[size],
        className
      )}
    >
      <WhatsAppIcon className="h-3.5 w-3.5" />
      <span>{label}</span>
    </a>
  );
}
