import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeServiceHighlights } from "@/components/home/HomeServiceHighlights";
import { HomeSafetyPreview } from "@/components/home/HomeSafetyPreview";
import { HomeAreaDirectory } from "@/components/home/HomeAreaDirectory";
import { ServiceAreaMarquee } from "@/components/shared/ServiceAreaMarquee";

export const metadata: Metadata = buildPageMetadata({
  title: "Acting Driver in Coimbatore | Valet Parking | Drive ON",
  description:
    "Book a professional acting driver for your own car in Coimbatore. Night safe drive, outstation trips, valet parking and wedding parking management. Call now.",
  path: "/",
  keywords: [
    "acting driver in Coimbatore",
    "driver for my own car",
    "valet parking Coimbatore",
    "Drive ON Coimbatore",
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
