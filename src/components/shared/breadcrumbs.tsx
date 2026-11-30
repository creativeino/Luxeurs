import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Breadcrumbs({
  items,
  className,
  light = false,
}: {
  items: { label: string; href?: string }[];
  className?: string;
  light?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex flex-wrap items-center gap-1.5", className)}>
      <Link
        href="/"
        className={cn(
          "text-[9px] uppercase tracking-[0.2em] transition-colors",
          light ? "text-paper/55 hover:text-paper" : "text-stone hover:text-ink",
        )}
      >
        Home
      </Link>
      {items.map((item) => (
        <span key={item.label} className="flex items-center gap-1.5">
          <ChevronRight className={cn("size-3", light ? "text-paper/30" : "text-ink/25")} />
          {item.href ? (
            <Link
              href={item.href}
              className={cn(
                "text-[9px] uppercase tracking-[0.2em] transition-colors",
                light ? "text-paper/55 hover:text-paper" : "text-stone hover:text-ink",
              )}
            >
              {item.label}
            </Link>
          ) : (
            <span
              className={cn(
                "text-[9px] uppercase tracking-[0.2em]",
                light ? "text-paper/85" : "text-ink/80",
              )}
            >
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
