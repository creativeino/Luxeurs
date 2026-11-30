import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  href,
  linkLabel = "View all",
  className,
  light = false,
}: {
  index?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
  className?: string;
  light?: boolean;
}) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-6", className)}>
      <div className="max-w-2xl">
        <div className="flex items-center gap-3">
          {index && (
            <span className={cn("text-[10px] tracking-[0.24em]", light ? "text-paper/50" : "text-stone")}>
              {index}
            </span>
          )}
          <span className={cn("h-px w-8", light ? "bg-paper/30" : "bg-ink/20")} />
          {eyebrow && (
            <span className={cn("eyebrow", light ? "text-paper/70" : "text-oxblood")}>{eyebrow}</span>
          )}
        </div>
        <h2
          className={cn(
            "mt-4 text-[clamp(2rem,3.6vw,3.25rem)] leading-[0.98]",
            light ? "text-paper" : "text-ink",
          )}
        >
          {title}
        </h2>
        {description && (
          <p className={cn("mt-4 max-w-xl text-sm leading-relaxed", light ? "text-paper/65" : "text-stone")}>
            {description}
          </p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className={cn(
            "group shrink-0",
            buttonVariants({ variant: light ? "light" : "outline", size: "sm" }),
          )}
        >
          {linkLabel}
          <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
