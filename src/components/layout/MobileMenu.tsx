"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/shared/BrandMark";

interface MobileMenuProps {
  open: boolean;
  pathname: string;
  onClose: () => void;
}

export function MobileMenu({ open, pathname, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-charcoal/80 backdrop-blur-xs"
      />

      <aside className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col justify-between border-l border-gold/25 bg-charcoal px-6 py-6 text-ivory shadow-2xl">
        <div>
          <div className="flex items-center justify-between border-b border-ivory/10 pb-5">
            <Link href="/" onClick={onClose}>
              <BrandMark tone="light" showTagline />
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="mt-8">
            <ul className="space-y-1">
              {NAV_LINKS.map((item, idx) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        "group flex items-center justify-between border-b border-ivory/10 py-3.5 transition-colors",
                        active ? "text-gold" : "text-ivory hover:text-gold"
                      )}
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-[11px] text-gold/70">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-2xl font-medium tracking-tight">
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="border-t border-ivory/10 pt-5">
          <Link
            href="/contact#enquiry-form"
            onClick={onClose}
            className="flex w-full items-center justify-center rounded-sm bg-burgundy px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-burgundy-deep"
          >
            Book a Driver
          </Link>
        </div>
      </aside>
    </div>
  );
}
