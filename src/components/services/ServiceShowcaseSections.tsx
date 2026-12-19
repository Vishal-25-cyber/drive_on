import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Mail, Phone, Shield } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site-config";
import type { ServiceItem } from "@/types";
import { Reveal } from "@/components/shared/MotionPrimitives";

function ServiceActionRow({
  service,
  tone = "light",
}: {
  service: ServiceItem;
  tone?: "light" | "dark";
}) {
  const enquiryHref = `/contact?service=${encodeURIComponent(service.title)}#enquiry-form`;
  const isDark = tone === "dark";

  return (
    <div className="mt-7 flex flex-wrap items-center gap-3">
      <a
        href={siteConfig.contact.phoneHref}
        className={
          isDark
            ? "inline-flex items-center gap-2 rounded-sm bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition-colors hover:bg-ivory"
            : "inline-flex items-center gap-2 rounded-sm bg-burgundy px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-burgundy-deep"
        }
      >
        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Call {siteConfig.contact.phoneDisplay}</span>
      </a>

      {siteConfig.contact.emailHref ? (
        <a
          href={`${siteConfig.contact.emailHref}?subject=${encodeURIComponent(`Drive ON Enquiry: ${service.title}`)}`}
          className={
            isDark
              ? "inline-flex items-center gap-2 rounded-sm border border-ivory/35 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:border-gold hover:text-gold"
              : "inline-flex items-center gap-2 rounded-sm border border-charcoal/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition-colors hover:border-burgundy hover:text-burgundy"
          }
        >
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Mail</span>
        </a>
      ) : (
        <Link
          href={enquiryHref}
          className={
            isDark
              ? "inline-flex items-center gap-2 rounded-sm border border-ivory/35 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:border-gold hover:text-gold"
              : "inline-flex items-center gap-2 rounded-sm border border-charcoal/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition-colors hover:border-burgundy hover:text-burgundy"
          }
        >
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Enquire Now</span>
        </Link>
      )}

      <a
        href={buildWhatsAppUrl(
          `Hello Drive ON, I would like to book ${service.title} in Coimbatore.`
        )}
        target="_blank"
        rel="noopener noreferrer"
        className={
          isDark
            ? "inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold hover:text-ivory"
            : "inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-burgundy hover:text-charcoal"
        }
      >
        <span>WhatsApp</span>
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </div>
  );
}

export function ServiceShowcaseSections() {
  const [acting, night, outstation, valet, wedding] = SERVICES;

  return (
    <div className="divide-y divide-charcoal/10">
      {/* 01: ACTING DRIVER — Asymmetric Daylight Spread */}
      <section
        id={acting.id}
        className="flex scroll-mt-20 items-center bg-ivory py-12 sm:py-16 lg:min-h-[calc(100svh-68px)]"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <Reveal direction="left" className="lg:col-span-7">
              <div className="group relative aspect-[4/3] overflow-hidden border border-charcoal/15 bg-charcoal shadow-sm">
                <Image
                  src={acting.image}
                  alt={acting.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute top-5 left-5 border border-gold/45 bg-charcoal/85 px-3.5 py-1.5 font-mono text-xs text-gold backdrop-blur-xs">
                  SERVICE {acting.number}
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                {acting.accentLabel}
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
                {acting.title}
              </h2>
              <p className="mt-4 font-display text-2xl font-medium text-charcoal/90">
                {acting.description}
              </p>
              <ul className="mt-6 space-y-3 border-t border-charcoal/15 pt-6">
                {acting.idealFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-charcoal/80"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-burgundy"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <ServiceActionRow service={acting} tone="light" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02: NIGHT SAFE DRIVE — Nocturnal Charcoal Feature */}
      <section
        id={night.id}
        className="flex scroll-mt-20 items-center bg-charcoal py-12 text-ivory sm:py-16 lg:min-h-[calc(100svh-68px)]"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <Reveal
              direction="left"
              className="order-2 lg:order-1 lg:col-span-5"
            >
              <div className="inline-flex items-center gap-2 border border-gold/40 bg-burgundy/60 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Service {night.number} &bull; {night.accentLabel}</span>
              </div>
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ivory sm:text-5xl">
                {night.title}
              </h2>
              <p className="mt-4 font-display text-2xl font-medium text-gold">
                {night.description}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                Enjoy your evening without worrying about driving late or
                leaving your vehicle parked overnight. Night drives conclude with
                a safe drop at your door.
              </p>
              <ul className="mt-6 space-y-3 border-t border-ivory/15 pt-6">
                {night.idealFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ivory/80"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <ServiceActionRow service={night} tone="dark" />
            </Reveal>

            <Reveal
              direction="right"
              className="order-1 lg:order-2 lg:col-span-7"
            >
              <div className="group relative aspect-[4/3] overflow-hidden border border-gold/30 bg-charcoal-soft">
                <Image
                  src={night.image}
                  alt={night.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-charcoal/60 via-transparent to-transparent"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03: OUTSTATION DRIVER — Panoramic Highway Ledger */}
      <section
        id={outstation.id}
        className="flex scroll-mt-20 items-center bg-pure py-12 sm:py-16 lg:min-h-[calc(100svh-68px)]"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <Reveal>
            <div className="group relative aspect-[16/9] max-h-[390px] w-full overflow-hidden border border-charcoal/15 bg-charcoal">
              <Image
                src={outstation.image}
                alt={outstation.imageAlt}
                fill
                sizes="100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 text-ivory sm:p-10">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-gold">
                    Service {outstation.number} &bull; {outstation.accentLabel}
                  </span>
                  <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                    {outstation.title}
                  </h2>
                </div>
                <p className="max-w-md text-sm text-ivory/85 sm:text-base">
                  {outstation.tagline}
                </p>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-8 border-b border-charcoal/15 pb-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="font-display text-3xl font-medium text-charcoal">
                {outstation.description}
              </p>
              <ServiceActionRow service={outstation} tone="light" />
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              {outstation.idealFor.map((item, idx) => (
                <div
                  key={item}
                  className="border border-charcoal/15 bg-ivory p-5"
                >
                  <span className="font-mono text-xs text-burgundy">
                    0{idx + 1}
                  </span>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-charcoal/85">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04: VALET PARKING — Deep Burgundy Hospitality Showcase */}
      <section
        id={valet.id}
        className="flex scroll-mt-20 items-center bg-burgundy py-12 text-ivory sm:py-16 lg:min-h-[calc(100svh-68px)]"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <Reveal direction="left" className="lg:col-span-6">
              <div className="group relative aspect-[4/3] overflow-hidden border border-gold/40 bg-charcoal shadow-2xl">
                <Image
                  src={valet.image}
                  alt={valet.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-6">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-gold">
                Service {valet.number} &bull; {valet.accentLabel}
              </span>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ivory sm:text-5xl">
                {valet.title}
              </h2>
              <p className="mt-4 font-display text-2xl font-medium text-ivory/95">
                {valet.description}
              </p>

              <ul className="mt-6 space-y-3 border-t border-ivory/20 pt-6">
                {valet.idealFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ivory/85"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <ServiceActionRow service={valet} tone="dark" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 05: WEDDING AND EVENT PARKING — Framed Editorial Celebration Feature */}
      <section
        id={wedding.id}
        className="flex scroll-mt-20 items-center bg-ivory py-12 sm:py-16 lg:min-h-[calc(100svh-68px)]"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-10 border border-charcoal/15 bg-pure p-6 shadow-sm sm:p-10 lg:grid-cols-12 lg:items-center">
            <Reveal direction="left" className="lg:col-span-5">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-burgundy">
                Service {wedding.number} &bull; {wedding.accentLabel}
              </span>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
                {wedding.title}
              </h2>
              <p className="mt-4 font-display text-2xl font-medium text-charcoal/90">
                {wedding.description}
              </p>

              <ul className="mt-6 space-y-3 border-t border-charcoal/15 pt-6">
                {wedding.idealFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-charcoal/80"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-burgundy"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <ServiceActionRow service={wedding} tone="light" />
            </Reveal>

            <Reveal direction="right" className="lg:col-span-7">
              <div className="group relative aspect-[16/10] overflow-hidden border border-gold/40 bg-charcoal">
                <Image
                  src={wedding.image}
                  alt={wedding.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
