import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Rating({
  value,
  reviews,
  className,
  light = false,
  compact = false,
}: {
  value: number;
  reviews?: number;
  className?: string;
  light?: boolean;
  compact?: boolean;
}) {
  const rounded = Math.round(value);
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className="flex items-center gap-0.5" aria-hidden>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "size-3",
              i < rounded
                ? light
                  ? "fill-gold-soft text-gold-soft"
                  : "fill-gold text-gold"
                : light
                  ? "text-paper/30"
                  : "text-ink/20",
            )}
            strokeWidth={1.2}
          />
        ))}
      </span>
      <span className={cn("text-[10px] tracking-[0.12em]", light ? "text-paper/60" : "text-stone")}>
        {value.toFixed(1)}
        {!compact && reviews ? ` · ${reviews}` : ""}
      </span>
      <span className="sr-only">{value} out of 5 stars</span>
    </span>
  );
}
