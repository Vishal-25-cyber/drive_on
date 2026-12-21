/**
 * Centralized Business & Environment Configuration for Drive ON.
 *
 * Confirmed details are sourced directly from `website_driveon - Google Docs.pdf`.
 * Unconfirmed items are intentionally typed as `string | null` (never fabricated)
 * and wired to environment variables so the business owner can supply them
 * cleanly prior to production launch.
 */

const rawEmail = process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim() || "";
const rawHours = process.env.NEXT_PUBLIC_OPERATING_HOURS?.trim() || "";
const rawAddress = process.env.NEXT_PUBLIC_BUSINESS_ADDRESS?.trim() || "";
const rawMapsEmbed = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL?.trim() || "";
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://driveon-coimbatore.vercel.app";
const rawWhatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "918667299454";

export const siteConfig = {
  brand: {
    name: "Drive ON",
    tagline: "Your Car. Our Driver.",
    city: "Coimbatore",
    state: "Tamil Nadu",
    country: "India",
    countryCode: "IN",
  },
  contact: {
    phoneDisplay: "86672 99454",
    phoneInternationalDisplay: "+91 86672 99454",
    phoneHref: "tel:+918667299454",
    /**
     * Verified Indian mobile number (+91 86672 99454).
     * Confirm active WhatsApp Business status on this number prior to launch,
     * or override via NEXT_PUBLIC_WHATSAPP_NUMBER.
     */
    whatsappNumber: rawWhatsapp,
    whatsappConfigured: Boolean(rawWhatsapp),
    /**
     * Email in PDF is "[your-email]" (not yet supplied).
     * Set NEXT_PUBLIC_BUSINESS_EMAIL in environment variables once available.
     */
    email: rawEmail || null,
    emailHref: rawEmail ? `mailto:${rawEmail}` : null,
    /**
     * Operating hours in PDF are "[24 hours / ___ to ___]" (not yet confirmed).
     * Set NEXT_PUBLIC_OPERATING_HOURS once finalized.
     */
    operatingHours: rawHours || null,
    /**
     * Exact street address is not yet supplied in the PDF.
     * Set NEXT_PUBLIC_BUSINESS_ADDRESS and NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL when ready.
     */
    officeAddress: rawAddress || null,
    googleMapsEmbedUrl: rawMapsEmbed || null,
    serviceAreaSummary: "Coimbatore city and nearby areas",
  },
  safety: {
    /**
     * Placeholder for "[Add your screening steps.]" from the source PDF.
     * Keep null until the business owner approves exact background/medical screening steps.
     */
    additionalScreeningSteps: null as string[] | null,
  },
  careers: {
    /**
     * Retained from PDF bracketed notes "[2+ years]" and "[1+ years]".
     * Confirm exact minimum experience policies before launch.
     */
    actingDriverMinExperience: "2+ years",
    parkingSupervisorMinExperience: "1+ years",
  },
  seo: {
    siteUrl: rawSiteUrl.replace(/\/+$/, ""),
  },
} as const;

export function buildWhatsAppUrl(prefilledMessage: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, "");
  return `https://api.whatsapp.com/send?phone=${digits}&text=${encodeURIComponent(prefilledMessage)}`;
}
