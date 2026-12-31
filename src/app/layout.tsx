import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { MotionProvider } from "@/components/shared/MotionPrimitives";
import { DriveOnChatbot } from "@/components/chat/DriveOnChatbot";
import { getLocalBusinessJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#171719",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.seo.siteUrl),
  title: {
    default: "Acting Driver in Coimbatore | Valet Parking | HAPYRYD",
    template: "%s | HAPYRYD Coimbatore",
  },
  description:
    "Book a professional acting driver for your own car in Coimbatore. Night safe drive, outstation trips, valet parking and wedding parking management. Call now.",
  applicationName: "HAPYRYD",
  authors: [{ name: "HAPYRYD Coimbatore" }],
  creator: "HAPYRYD",
  publisher: "HAPYRYD",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "HAPYRYD",
  },
  verification: {
    google: "RaLv0UhwOUFa2WXU1pKUygFfr5LvxjCBo5xEo8Jw7BQ",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = getLocalBusinessJsonLd();

  return (
    <html
      lang="en-IN"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ivory text-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-burgundy focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-ivory"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <MotionProvider>
          <Navbar />
          <main
            id="main-content"
            className="flex flex-1 flex-col overflow-x-clip pt-[68px]"
          >
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <DriveOnChatbot />
        </MotionProvider>
      </body>
    </html>
  );
}
