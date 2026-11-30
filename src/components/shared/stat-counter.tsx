"use client";

import * as React from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";

function parse(value: string) {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return { target: 0, suffix: value };
  return { target: Number(match[1]), suffix: match[2] };
}

export function StatCounter({
  value,
  label,
  className,
}: {
  value: string;
  label: string;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { target, suffix } = React.useMemo(() => parse(value), [value]);
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const duration = 1600;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <div ref={ref} className={cn("group px-4 first:pl-0 last:pr-0", className)}>
      <p className="font-display text-[30px] leading-none text-ink transition-colors duration-300 group-hover:text-oxblood">
        <span className="tabular-nums">{display}</span>
        {suffix}
      </p>
      <span
        className={cn(
          "mt-2.5 block h-px bg-oxblood/60 transition-[width] duration-[900ms] ease-out",
          inView ? "w-10" : "w-0",
        )}
      />
      <p className="mt-2 text-[8px] uppercase tracking-[0.16em] text-stone">{label}</p>
    </div>
  );
}
