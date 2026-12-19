import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

interface BuildMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords: string[];
  image?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  image = "/images/driveon-hero-chauffeur.jpg",
}: BuildMetadataInput): Metadata {
  const canonicalUrl = `${siteConfig.seo.siteUrl}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.brand.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: image,
          width: 1600,
          height: 900,
          alt: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function getLocalBusinessJsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.brand.name,
    slogan: siteConfig.brand.tagline,
    description:
      "Drive ON provides professional acting drivers for customers' own vehicles and valet parking services for hotels, restaurants, weddings and events in Coimbatore.",
    url: siteConfig.seo.siteUrl,
    telephone: siteConfig.contact.phoneInternationalDisplay,
    areaServed: {
      "@type": "City",
      name: "Coimbatore",
      containedInPlace: {
        "@type": "State",
        name: "Tamil Nadu",
      },
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.brand.city,
      addressRegion: siteConfig.brand.state,
      addressCountry: siteConfig.brand.countryCode,
      ...(siteConfig.contact.officeAddress
        ? { streetAddress: siteConfig.contact.officeAddress }
        : {}),
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Drive ON Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Acting Driver",
            description:
              "A trained driver for your own car: outings, office, airport.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Night Safe Drive",
            description:
              "A driver takes you and your car home after a party or dinner.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Outstation Driver",
            description:
              "Experienced driver for long trips in your own car.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Valet Parking",
            description:
              "Receive, park and return guest vehicles for hotels, bars and events.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Wedding and Event Parking",
            description:
              "Valet staff and parking coordination for weddings and functions.",
          },
        },
      ],
    },
  };

  if (siteConfig.contact.email) {
    data.email = siteConfig.contact.email;
  }

  return data;
}
