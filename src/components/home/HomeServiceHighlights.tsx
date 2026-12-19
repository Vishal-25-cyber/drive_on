import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HOME_HIGHLIGHTS } from "@/lib/constants";
import { Reveal } from "@/components/shared/MotionPrimitives";

export function HomeServiceHighlights() {
  return (
    <section
      aria-labelledby="highlights-heading"
      className="flex flex-col justify-center border-t border-charcoal/10 bg-pure py-12 sm:py-16 lg:min-h-[calc(100svh-68px)]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-charcoal/15 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
              Core Capabilities
            </p>
            <h2
              id="highlights-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl lg:text-5xl"
            >
              Acting Drivers &amp; Valet Hospitality in Coimbatore
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-burgundy transition-colors hover:text-charcoal"
          >
            <span>View All Five Services</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_HIGHLIGHTS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.04}>
              <Link
                href={item.href}
                className="group flex h-full flex-col justify-between overflow-hidden border border-charcoal/15 bg-ivory transition-all duration-200 hover:-translate-y-1 hover:border-burgundy/60 hover:shadow-lg hover:shadow-charcoal/5"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-3 left-3 bg-charcoal/85 px-2.5 py-1 font-mono text-[11px] font-medium text-gold">
                      {item.code}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-2xl font-semibold text-charcoal">
                        {item.title}
                      </h3>
                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 text-charcoal/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-burgundy"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="border-t border-charcoal/10 px-6 py-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy group-hover:underline group-hover:underline-offset-4">
                    Explore Service
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
