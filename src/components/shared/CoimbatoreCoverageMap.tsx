"use client";

import { useState } from "react";
import { preconnect } from "react-dom";
import Link from "next/link";
import { ArrowUpRight, Loader2, MapPin, Phone, RotateCcw } from "lucide-react";
import { COIMBATORE_AREAS } from "@/lib/constants";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const AREA_COORDS: Record<string, { lat: number; lng: number }> = {
  Saravanampatti: { lat: 11.0783, lng: 77.0038 },
  Kalapatti: { lat: 11.0788, lng: 77.037 },
  Ganapathy: { lat: 11.0383, lng: 76.9781 },
  "Saibaba Colony": { lat: 11.0243, lng: 76.9448 },
  Vadavalli: { lat: 11.0253, lng: 76.9051 },
  "RS Puram": { lat: 11.008, lng: 76.9502 },
  Gandhipuram: { lat: 11.0183, lng: 76.9678 },
  Town: { lat: 10.9939, lng: 76.9633 },
  "Race Course": { lat: 11.0011, lng: 76.978 },
  "Avinashi Road": { lat: 11.013, lng: 76.9867 },
  Peelamedu: { lat: 11.0278, lng: 76.9986 },
  Ramanathapuram: { lat: 10.9948, lng: 76.9921 },
  Singanallur: { lat: 11.0029, lng: 77.0235 },
  Neelambur: { lat: 11.0644, lng: 77.0861 },
};

interface CoimbatoreCoverageMapProps {
  variant?: "editorial" | "contact";
}

export function CoimbatoreCoverageMap({
  variant = "contact",
}: CoimbatoreCoverageMapProps) {
  preconnect("https://maps.google.com");
  preconnect("https://maps.googleapis.com");
  preconnect("https://maps.gstatic.com");

  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [showConfirmedOffice, setShowConfirmedOffice] = useState(false);
  const [isLoadingMap, setIsLoadingMap] = useState(true);

  const switchMapFocus = (nextName: string | null, officeMode = false) => {
    if (nextName !== selectedName || officeMode !== showConfirmedOffice) {
      setIsLoadingMap(true);
    }
    setShowConfirmedOffice(officeMode);
    setSelectedName(nextName);
  };

  const selectedArea = selectedName
    ? COIMBATORE_AREAS.find((a) => a.name === selectedName) ?? null
    : null;

  const isConfirmedOfficeActive = Boolean(
    showConfirmedOffice && siteConfig.contact.googleMapsEmbedUrl
  );

  const selectedCoords = selectedArea ? AREA_COORDS[selectedArea.name] : null;

  const embedSrc = isConfirmedOfficeActive
    ? siteConfig.contact.googleMapsEmbedUrl!
    : selectedCoords
      ? `https://maps.google.com/maps?q=${selectedCoords.lat},${selectedCoords.lng}&ll=${selectedCoords.lat},${selectedCoords.lng}&z=15&t=m&output=embed`
      : `https://maps.google.com/maps?q=${encodeURIComponent("Coimbatore, Tamil Nadu, India")}&z=12&t=m&output=embed`;

  const externalMapsHref = selectedCoords
    ? `https://www.google.com/maps/search/?api=1&query=${selectedCoords.lat},${selectedCoords.lng}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Coimbatore, Tamil Nadu, India")}`;

  return (
    <div
      className={cn(
        "grid gap-5 lg:grid-cols-12 lg:items-stretch",
        variant === "contact"
          ? "border border-gold/45 bg-pure p-3 shadow-lg sm:p-5"
          : ""
      )}
    >
      {/* Left: Real Interactive Google Map of Coimbatore Alone */}
      <div className="flex flex-col overflow-hidden border border-charcoal/20 bg-charcoal lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-charcoal px-4 py-2.5 text-ivory">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              {isConfirmedOfficeActive
                ? "HAPYRYD Office Pin"
                : selectedArea
                  ? `${selectedArea.name}, Coimbatore`
                  : "Coimbatore City Map"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {siteConfig.contact.googleMapsEmbedUrl ? (
              <button
                type="button"
                onClick={() =>
                  switchMapFocus(selectedName, !isConfirmedOfficeActive)
                }
                className={cn(
                  "rounded-sm border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors",
                  isConfirmedOfficeActive
                    ? "border-gold bg-gold text-charcoal"
                    : "border-ivory/25 text-ivory/80 hover:border-gold hover:text-gold"
                )}
              >
                {isConfirmedOfficeActive ? "Office Pin Active" : "Show Office Pin"}
              </button>
            ) : null}

            <a
              href={externalMapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-sm border border-ivory/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ivory/85 transition-colors hover:border-gold hover:text-gold"
            >
              <span>Google Maps</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="relative h-[300px] w-full flex-1 bg-ivory-deep sm:h-[360px] lg:min-h-[410px]">
          <iframe
            src={embedSrc}
            title={
              isConfirmedOfficeActive
                ? "HAPYRYD Confirmed Office Location on Google Maps"
                : selectedArea
                  ? `${selectedArea.name}, Coimbatore on Google Maps`
                  : "Coimbatore City Map on Google Maps"
            }
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            onLoad={() => setIsLoadingMap(false)}
            className="h-full w-full border-0"
          />

          {isLoadingMap ? (
            <div
              aria-live="polite"
              className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-2 rounded-sm border border-gold/45 bg-charcoal/90 px-3 py-1.5 text-[11px] font-medium text-gold shadow-md backdrop-blur-xs"
            >
              <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
              <span>Updating map...</span>
            </div>
          ) : null}
        </div>
      </div>

      {/* Right: Compact Location Marker Selector & Active Area Dispatch Card */}
      <div className="flex flex-col gap-4 lg:col-span-5">
        {/* Active Locality Details Card */}
        <div className="border border-charcoal/15 bg-ivory p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {selectedArea
                ? `${selectedArea.zone} Coimbatore`
                : "14 Key Coimbatore Locations"}
            </span>

            {selectedArea ? (
              <button
                type="button"
                onClick={() => switchMapFocus(null, false)}
                className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal/65 hover:text-burgundy"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>All City</span>
              </button>
            ) : null}
          </div>

          <h3 className="mt-1.5 font-display text-3xl font-semibold text-charcoal">
            {selectedArea ? selectedArea.name : "Coimbatore Dispatch"}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-charcoal/75">
            {selectedArea
              ? `${selectedArea.highlights}. Direct pickup & valet team coverage here.`
              : "Tap any Coimbatore neighborhood below to drop a marker pin directly on the Google Map."}
          </p>

          <div className="mt-4 flex flex-wrap gap-2.5 border-t border-charcoal/10 pt-4">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 rounded-sm bg-burgundy px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-burgundy-deep"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {selectedArea ? `Book for ${selectedArea.name}` : `Call ${siteConfig.contact.phoneDisplay}`}
              </span>
            </a>

            <Link
              href={
                selectedArea
                  ? `/contact?area=${encodeURIComponent(selectedArea.name)}#enquiry-form`
                  : "#enquiry-form"
              }
              className="inline-flex items-center gap-1.5 rounded-sm border border-charcoal/25 bg-pure px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-gold"
            >
              <span>Request Dispatch</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* All 14 Marked Coimbatore Localities */}
        <div className="flex-1 border border-charcoal/15 bg-ivory/45 p-4 sm:p-5">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal/70">
            Mark Location on Coimbatore Map ({COIMBATORE_AREAS.length})
          </p>
          <div className="flex flex-wrap gap-1.5">
            {COIMBATORE_AREAS.map((area) => {
              const active = area.name === selectedName && !isConfirmedOfficeActive;
              return (
                <button
                  key={area.name}
                  type="button"
                  onClick={() => switchMapFocus(area.name, false)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-sm border px-2.5 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "border-burgundy bg-burgundy text-ivory shadow-sm"
                      : "border-charcoal/15 bg-pure text-charcoal/85 hover:border-gold hover:text-charcoal"
                  )}
                >
                  <MapPin
                    className={cn(
                      "h-3 w-3 shrink-0",
                      active ? "text-gold" : "text-gold-dark"
                    )}
                    aria-hidden="true"
                  />
                  <span>{area.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
