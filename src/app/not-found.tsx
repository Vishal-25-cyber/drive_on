import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center justify-center bg-ivory px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-xl border border-charcoal/15 bg-pure p-8 text-center shadow-sm sm:p-12">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-burgundy">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-charcoal sm:text-5xl">
          Route Not Found
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-charcoal/75 sm:text-base">
          The page you requested is unavailable. Return to the Drive ON homepage
          or call our Coimbatore dispatch desk directly.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-burgundy"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <a
            href={siteConfig.contact.phoneHref}
            className="inline-flex items-center gap-2 rounded-sm border border-burgundy px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-burgundy transition-colors hover:bg-burgundy hover:text-ivory"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call {siteConfig.contact.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
