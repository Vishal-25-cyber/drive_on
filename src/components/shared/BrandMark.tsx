import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  tone?: "light" | "dark";
  size?: "md" | "lg";
  showTagline?: boolean;
  className?: string;
}

export function BrandMark({
  tone = "light",
  size = "md",
  showTagline: _showTagline = true,
  className,
}: BrandMarkProps) {
  void _showTagline;
  const isLight = tone === "light";

  return (
    <span className={cn("inline-flex items-center select-none", className)}>
      <Image
        src={
          isLight
            ? "/images/hapyryd-logo-light.png"
            : "/images/hapyryd-logo-dark.png"
        }
        alt="HAPYRYD — Happy Rides. Trusted Drivers."
        width={1478}
        height={385}
        priority
        className={cn(
          "w-auto object-contain",
          size === "lg" ? "h-12 sm:h-14" : "h-10 sm:h-11"
        )}
      />
    </span>
  );
}
