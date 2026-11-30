import Link from "next/link";
import { cn } from "@/lib/utils";

export function Wordmark({
  className,
  sub = "Karachi · Est. 2019",
  light = false,
  compact = false,
}: {
  className?: string;
  sub?: string | null;
  light?: boolean;
  compact?: boolean;
}) {
  return (
    <Link href="/" aria-label="Luxeurs home" className={cn("group inline-flex flex-col items-center", className)}>
      <span
        className={cn(
          "font-display uppercase leading-none transition-colors",
          compact ? "text-[20px] tracking-[0.28em]" : "text-[26px] tracking-[0.36em]",
          light ? "text-paper" : "text-ink",
        )}
        style={{ paddingLeft: "0.36em" }}
      >
        Luxeurs
      </span>
      {sub && (
        <span
          className={cn(
            "mt-1.5 text-[6.5px] uppercase tracking-[0.42em]",
            light ? "text-paper/50" : "text-stone",
          )}
          style={{ paddingLeft: "0.42em" }}
        >
          {sub}
        </span>
      )}
    </Link>
  );
}
