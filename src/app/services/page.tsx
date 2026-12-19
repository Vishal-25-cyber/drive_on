import type { Metadata } from "next";
import { COIMBATORE_AREAS, SERVICES } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceShowcaseSections } from "@/components/services/ServiceShowcaseSections";
import { CoimbatoreCoverageMap } from "@/components/shared/CoimbatoreCoverageMap";

export const metadata: Metadata = buildPageMetadata({
  title: "Services | Acting Driver & Valet Parking Service Coimbatore",
  description:
    "Explore Drive ON services in Coimbatore: Acting Driver, Night Safe Drive, Outstation Driver, Valet Parking, and Wedding and Event Parking. Start your drive at your place.",
  path: "/services",
  keywords: [
    "acting driver service",
    "valet parking service Coimbatore",
    "night driver",
    "outstation driver",
    "wedding valet",
  ],
  image: "/images/driveon-service-valet.jpg",
});

export default function ServicesPage() {
  return (
    <>
      {/* Editorial Services Hero + Jump Bar */}
      <section className="border-b border-gold/25 bg-charcoal py-10 text-ivory sm:py-12">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="inline-block border-l-2 border-gold pl-3.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
              Drive ON Coimbatore &bull; 5 Core Services
            </p>
            <h1 className="mt-4 font-display text-5xl font-medium tracking-tight text-ivory sm:text-6xl">
              Start your drive at your place.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ivory/80 sm:text-lg">
              Trained acting drivers for your personal car and uniformed valet
              teams for hotels, bars, weddings, and private gatherings across
              Coimbatore.
            </p>
          </div>

          <nav
            aria-label="Jump to service"
            className="mt-7 flex flex-wrap gap-2.5 border-t border-ivory/15 pt-5"
          >
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="inline-flex items-center gap-2 rounded-sm border border-ivory/20 bg-charcoal-soft px-4 py-2 text-xs font-medium text-ivory/90 transition-colors hover:border-gold hover:text-gold"
              >
                <span className="font-mono text-[11px] text-gold">
                  {service.number}
                </span>
                <span>{service.title}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Five Distinct Service Showcases */}
      <ServiceShowcaseSections />

      {/* Dedicated Service-Area Section */}
      <section
        id="area-of-service"
        aria-labelledby="area-of-service-heading"
        className="flex scroll-mt-20 items-center border-t border-charcoal/15 bg-pure py-12 sm:py-16 lg:min-h-[calc(100svh-68px)]"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-burgundy">
              Area of Service
            </p>
            <h2
              id="area-of-service-heading"
              className="mt-2 font-display text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl"
            >
              Serving {COIMBATORE_AREAS.length} Key Coimbatore Locations
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/75 sm:text-base">
              Drivers for your car, valet for your venue, safe drives for your
              nights out, all across Coimbatore:{" "}
              {COIMBATORE_AREAS.map((area) => area.name).join(", ")}.
            </p>
          </div>

          <CoimbatoreCoverageMap />
        </div>
      </section>
    </>
  );
}
