"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function QtyStepper({
  value,
  onChange,
  min = 1,
  max = 10,
  className,
  size = "md",
  tone = "dark",
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  className?: string;
  size?: "sm" | "md";
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <div
      className={cn(
        "inline-flex items-center border",
        light ? "border-paper/25 text-paper" : "border-ink/20 text-ink",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={cn(
          "flex items-center justify-center transition-colors disabled:opacity-30",
          light ? "hover:bg-paper/10" : "hover:bg-cream",
          size === "sm" ? "size-8" : "size-11",
        )}
      >
        <Minus className={size === "sm" ? "size-3" : "size-3.5"} />
      </button>
      <span
        className={cn(
          "flex items-center justify-center tabular-nums text-[12px]",
          size === "sm" ? "w-8" : "w-10",
        )}
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={cn(
          "flex items-center justify-center transition-colors disabled:opacity-30",
          light ? "hover:bg-paper/10" : "hover:bg-cream",
          size === "sm" ? "size-8" : "size-11",
        )}
      >
        <Plus className={size === "sm" ? "size-3" : "size-3.5"} />
      </button>
    </div>
  );
}
