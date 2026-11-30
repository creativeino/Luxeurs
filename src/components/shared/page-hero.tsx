import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/shared/reveal";

export function PageHero({
  eyebrow,
  title,
  description,
  aside,
  className,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  aside?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <section className={cn("border-b border-border/70", className)}>
      <div className="wrap pb-12 pt-10 md:pb-16 md:pt-14">
        <Reveal>
          <div className="grid items-end gap-8 md:grid-cols-[1.3fr_0.7fr]">
            <div>
              {eyebrow && <p className="eyebrow text-oxblood">{eyebrow}</p>}
              <h1 className="mt-4 text-[clamp(2.75rem,6.4vw,5.5rem)] leading-[0.92] text-ink">
                {title}
              </h1>
            </div>
            <div className="md:justify-self-end">
              {description && (
                <p className="max-w-md text-sm leading-relaxed text-stone md:text-right">{description}</p>
              )}
              {aside}
            </div>
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
