import { Suspense } from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site-config";
import { ContactEnquiryForm } from "@/components/contact/ContactEnquiryForm";
import { CoimbatoreCoverageMap } from "@/components/shared/CoimbatoreCoverageMap";
import { CallButton, EmailOrEnquiryButton } from "@/components/shared/ActionButtons";

export const metadata: Metadata = buildPageMetadata({
  title: "Reach Us | Acting Driver Coimbatore Contact Number | Drive ON",
  description:
    "Call or email Drive ON to book an acting driver, night safe drive or valet parking in Coimbatore. Contact number: 86672 99454.",
  path: "/contact",
  keywords: [
    "acting driver Coimbatore contact number",
    "call acting driver",
    "valet parking Coimbatore contact",
    "Drive ON phone number",
  ],
  image: "/images/driveon-hero-chauffeur.jpg",
});

export default function ContactPage() {
  return (
    <>
      {/* Reach Us Hero */}
      <section className="border-b border-gold/25 bg-charcoal py-10 text-ivory sm:py-14">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="inline-block border-l-2 border-gold pl-3.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
                Reach Us &bull; Coimbatore
              </p>
              <h1 className="mt-4 font-display text-5xl font-medium tracking-tight text-ivory sm:text-6xl">
                Book an Acting Driver or Valet Team
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">
                Call or email Drive ON to book an acting driver, night safe
                drive or valet parking in Coimbatore.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <CallButton label="Call Us" variant="primary" size="lg" />
              <EmailOrEnquiryButton
                label="Mail Us"
                fallbackHref="#enquiry-form"
                fallbackLabel="Send Enquiry"
                variant="outline-light"
                size="lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Directory + Enquiry Form */}
      <section className="bg-ivory py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Verified Contact Card */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="border border-gold/30 bg-charcoal p-7 text-ivory sm:p-9">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                  Official Contact Details
                </p>
                <h2 className="mt-2 font-display text-3xl font-medium text-ivory">
                  Drive ON Dispatch
                </h2>

                <ul className="mt-8 divide-y divide-ivory/10 border-t border-ivory/10">
                  <li className="flex items-start gap-4 py-5">
                    <Phone
                      className="mt-1 h-5 w-5 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory/55">
                        Phone
                      </p>
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="mt-1 block font-mono text-2xl font-medium text-ivory hover:text-gold"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        <a
                          href={siteConfig.contact.phoneHref}
                          className="inline-flex items-center gap-1.5 rounded-sm bg-burgundy px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory hover:bg-burgundy-deep"
                        >
                          <Phone className="h-3 w-3" aria-hidden="true" />
                          <span>Call Us</span>
                        </a>
                        <a
                          href={buildWhatsAppUrl(
                            "Hello Drive ON, I would like to book a driver or valet service in Coimbatore."
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-sm border border-gold/45 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold hover:bg-gold hover:text-charcoal"
                        >
                          <MessageCircle className="h-3 w-3" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-4 py-5">
                    <Mail
                      className="mt-1 h-5 w-5 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory/55">
                        Email
                      </p>
                      {siteConfig.contact.emailHref ? (
                        <>
                          <a
                            href={siteConfig.contact.emailHref}
                            className="mt-1 block break-all text-base text-ivory hover:text-gold"
                          >
                            {siteConfig.contact.email}
                          </a>
                          <a
                            href={siteConfig.contact.emailHref}
                            className="mt-3 inline-flex items-center gap-1.5 rounded-sm border border-ivory/30 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory hover:border-gold hover:text-gold"
                          >
                            <span>Mail Us</span>
                          </a>
                        </>
                      ) : (
                        <p className="mt-1 text-sm text-ivory/75">
                          To be confirmed &mdash; use the enquiry form or call{" "}
                          {siteConfig.contact.phoneDisplay}.
                        </p>
                      )}
                    </div>
                  </li>

                  <li className="flex items-start gap-4 py-5">
                    <Clock
                      className="mt-1 h-5 w-5 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory/55">
                        Hours
                      </p>
                      <p className="mt-1 text-sm text-ivory/80">
                        {siteConfig.contact.operatingHours ??
                          "To be confirmed — call 86672 99454"}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4 pt-5">
                    <MapPin
                      className="mt-1 h-5 w-5 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory/55">
                        Service Area
                      </p>
                      <p className="mt-1 text-sm text-ivory/85">
                        {siteConfig.contact.serviceAreaSummary}
                      </p>
                      {siteConfig.contact.officeAddress ? (
                        <p className="mt-1.5 text-xs text-ivory/70">
                          {siteConfig.contact.officeAddress}
                        </p>
                      ) : null}
                    </div>
                  </li>
                </ul>
              </div>
            </aside>

            {/* Right Interactive Enquiry Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="border border-charcoal/15 bg-pure p-8 text-sm text-charcoal/65">
                    Loading booking enquiry form...
                  </div>
                }
              >
                <ContactEnquiryForm />
              </Suspense>
            </div>
          </div>

          {/* Interactive Coimbatore Coverage Map & Confirmed Office Location Slot */}
          <div id="area-of-service" className="mt-12 scroll-mt-24 space-y-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                Service Area &amp; Location Map
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-charcoal sm:text-4xl">
                Coimbatore City &amp; Nearby Areas
              </h2>
            </div>

            {siteConfig.contact.googleMapsEmbedUrl ? (
              <div className="overflow-hidden border border-charcoal/15 bg-pure shadow-sm">
                <iframe
                  src={siteConfig.contact.googleMapsEmbedUrl}
                  title="Drive ON Coimbatore Confirmed Business Location"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[380px] w-full border-0"
                  allowFullScreen
                />
              </div>
            ) : null}

            <CoimbatoreCoverageMap variant="contact" />
          </div>
        </div>
      </section>
    </>
  );
}
