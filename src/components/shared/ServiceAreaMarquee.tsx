import { COIMBATORE_AREAS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface ServiceAreaMarqueeProps {
  tone?: "dark" | "burgundy" | "gold" | "ivory" | "ebony";
}

export function ServiceAreaMarquee({
  tone = "ivory",
}: ServiceAreaMarqueeProps) {
  const items = [...COIMBATORE_AREAS, ...COIMBATORE_AREAS];

  return (
    <div
      aria-label="Coimbatore service locations ticker"
      className={cn(
        "min-h-[60px] overflow-hidden py-4",
        tone === "ivory"
          ? "border-t border-charcoal/10 bg-ivory text-burgundy"
          : tone === "ebony"
            ? "border-y border-gold/45 bg-gradient-to-r from-[#1c1a1d] via-[#2c231f] to-[#1c1a1d] text-[#e6c88f]"
            : tone === "gold"
              ? "bg-gold text-charcoal"
              : tone === "burgundy"
                ? "bg-burgundy text-ivory"
                : "bg-charcoal text-ivory"
      )}
    >
      <div className="animate-marquee items-center gap-8 px-4">
        {items.map((area, idx) => (
          <div
            key={`${area.name}-${idx}`}
            className="flex shrink-0 items-center gap-8"
          >
            <span className="whitespace-nowrap font-display text-lg font-semibold tracking-wide sm:text-xl">
              {area.name}
            </span>
            <span
              aria-hidden="true"
              className={cn(
                "h-1.5 w-1.5 rotate-45",
                tone === "ivory"
                  ? "bg-gold"
                  : tone === "ebony"
                    ? "bg-ivory/75"
                    : tone === "gold"
                      ? "bg-burgundy/85"
                      : "bg-gold/80"
              )}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
