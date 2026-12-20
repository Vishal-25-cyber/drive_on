import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceShowcaseSections } from "@/components/services/ServiceShowcaseSections";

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
  return <ServiceShowcaseSections />;
}
