import Link from "next/link";
import {
  Briefcase,
  CarFront,
  Home,
  KeyRound,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Users,
} from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site-config";
import { BrandMark } from "@/components/shared/BrandMark";
import { CurrentYear } from "@/components/shared/CurrentYear";

const FOOTER_LINKS = [
  { href: "/", label: "Home", Icon: Home },
  { href: "/about", label: "About Us", Icon: Users },
  { href: "/services", label: "Services", Icon: CarFront },
  { href: "/why-choose-us", label: "Why Choose Us", Icon: ShieldCheck },
  { href: "/careers", label: "Careers", Icon: Briefcase },
  { href: "/contact", label: "Reach Us", Icon: PhoneCall },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-gold/25 bg-charcoal text-ivory">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-0 lg:divide-x lg:divide-ivory/10">
          {/* Segment 1: Brand & Location */}
          <div className="flex flex-col justify-center space-y-3 lg:col-span-4 lg:pr-10">
            <Link href="/" className="inline-block w-fit">
              <BrandMark tone="light" showTagline />
            </Link>
            <p className="flex items-center gap-2 text-xs text-ivory/75">
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-gold"
                aria-hidden="true"
              />
              <span>Coimbatore &amp; Nearby Areas, TN</span>
            </p>
          </div>

          {/* Segment 2: Navigation */}
          <div className="flex flex-col justify-center lg:col-span-5 lg:px-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold/80">
              Navigate
            </p>
            <nav aria-label="Footer navigation" className="mt-3">
              <ul className="grid grid-cols-2 gap-x-5 gap-y-2.5 sm:grid-cols-3">
                {FOOTER_LINKS.map(({ href, label, Icon }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] whitespace-nowrap text-ivory/80 transition-colors hover:text-gold"
                    >
                      <Icon
                        className="h-3.5 w-3.5 shrink-0 text-gold/80 transition-colors group-hover:text-gold"
                        aria-hidden="true"
                      />
                      <span>{label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Segment 3: Direct Contact */}
          <div className="flex flex-col justify-center lg:col-span-3 lg:pl-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold/80">
              Dispatch
            </p>
            <div className="mt-3 space-y-2.5">
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center gap-2.5 text-ivory transition-colors hover:text-gold"
              >
                <PhoneCall
                  className="h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span className="font-mono text-lg font-semibold tracking-wider whitespace-nowrap">
                  {siteConfig.contact.phoneDisplay}
                </span>
              </a>

              <div className="flex items-center gap-5 text-xs font-medium uppercase tracking-[0.14em]">
                <a
                  href={buildWhatsAppUrl(
                    "Hello Drive ON, I would like to book a driver or valet service in Coimbatore."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap text-gold transition-colors hover:text-ivory"
                >
                  <MessageCircle
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>WhatsApp</span>
                </a>

                {siteConfig.contact.emailHref ? (
                  <a
                    href={siteConfig.contact.emailHref}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap text-ivory/85 transition-colors hover:text-gold"
                  >
                    <Mail
                      className="h-3.5 w-3.5 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span>Mail</span>
                  </a>
                ) : (
                  <Link
                    href="/contact#enquiry-form"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap text-ivory/85 transition-colors hover:text-gold"
                  >
                    <Mail
                      className="h-3.5 w-3.5 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span>Enquire</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Slim Diamond Crest Divider */}
        <div className="my-6 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/30 to-gold/30" />
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rotate-45 border border-gold bg-burgundy"
          />
          <div className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/30 to-gold/30" />
        </div>

        {/* Compact Centered Copyright Strip */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-xs text-ivory/55">
          <p>
            © <CurrentYear /> {siteConfig.brand.name} &mdash; Coimbatore.
          </p>
          <span aria-hidden="true" className="hidden text-gold/45 sm:inline">
            &bull;
          </span>
          <p className="inline-flex items-center gap-2 tracking-[0.14em] uppercase text-gold/85">
            <KeyRound className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>Your Car. Our Driver.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
