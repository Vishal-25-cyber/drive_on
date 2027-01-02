import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeServiceHighlights } from "@/components/home/HomeServiceHighlights";
import { HomeSafetyPreview } from "@/components/home/HomeSafetyPreview";
import { HomeAreaDirectory } from "@/components/home/HomeAreaDirectory";
import { ServiceAreaMarquee } from "@/components/shared/ServiceAreaMarquee";

export const metadata: Metadata = buildPageMetadata({
  title: "Acting Driver & Valet Parking in Coimbatore | HAPYRYD",
  description:
    "Book acting drivers in Coimbatore for night safe drives and outstation trips, plus valet parking for weddings and corporate events. Call 86672 99454.",
  path: "/",
  keywords: [
    "acting driver in Coimbatore",
    "driver for my own car",
    "night safe drive Coimbatore",
    "outstation driver Coimbatore",
    "valet parking Coimbatore",
    "wedding and corporate event valet parking Coimbatore",
    "HAPYRYD Coimbatore",
  ],
  image: "/images/driveon-hero-chauffeur.jpg",
});

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <HomeServiceHighlights />

      <ServiceAreaMarquee tone="ivory" />

      <HomeSafetyPreview />

      <HomeAreaDirectory />
    </>
  );
}
