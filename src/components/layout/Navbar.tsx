"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/shared/BrandMark";
import { MobileMenu } from "@/components/layout/MobileMenu";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 h-[68px] border-b border-gold/20 bg-charcoal shadow-md shadow-charcoal/20">
        <div className="flex h-full w-full items-center justify-between gap-6 px-4 sm:px-8 lg:px-12">
          <Link
            href="/"
            aria-label="Drive ON Home"
            className="shrink-0 focus-visible:outline-gold"
          >
            <BrandMark tone="light" showTagline />
          </Link>

          <div className="flex items-center gap-5 lg:gap-7">
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-1 lg:flex"
            >
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "relative px-3.5 py-2 text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-150",
                      active ? "text-gold" : "text-ivory/85 hover:text-ivory"
                    )}
                  >
                    <span>{link.label}</span>
                    {active ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3.5 -bottom-0.5 h-[2px] bg-gold"
                      />
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            <Link
              href="/contact#enquiry-form"
              className="hidden rounded-sm bg-burgundy px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors duration-150 hover:bg-burgundy-deep md:inline-flex"
            >
              Book a Driver
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        pathname={pathname}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
}
