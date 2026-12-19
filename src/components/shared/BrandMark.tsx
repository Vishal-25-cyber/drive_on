import { cn } from "@/lib/utils";

interface BrandMarkProps {
  tone?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
}

export function BrandMark({
  tone = "light",
  showTagline = false,
  className,
}: BrandMarkProps) {
  const isLight = tone === "light";

  return (
    <span className={cn("inline-flex items-center gap-3 select-none", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border transition-colors",
          isLight
            ? "border-gold/45 bg-burgundy text-ivory"
            : "border-burgundy/25 bg-charcoal text-gold"
        )}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="h-6 w-6"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="18"
            cy="18"
            r="13"
            stroke="#C6A36A"
            strokeWidth="1.4"
            strokeDasharray="62 18"
            strokeLinecap="round"
          />
          <path
            d="M11 22C13.2 15.5 16.5 12 22.5 12C24.2 12 25.5 12.6 26.2 13.4"
            stroke={isLight ? "#F6F1E8" : "#F6F1E8"}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="18" cy="18" r="2.2" fill="#C6A36A" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-2xl font-semibold tracking-tight",
            isLight ? "text-ivory" : "text-charcoal"
          )}
        >
          Drive <span className="text-gold">ON</span>
        </span>
        {showTagline ? (
          <span
            className={cn(
              "mt-0.5 text-[10px] font-medium uppercase tracking-[0.24em]",
              isLight ? "text-ivory/65" : "text-charcoal/65"
            )}
          >
            Your Car. Our Driver.
          </span>
        ) : null}
      </span>
    </span>
  );
}
