"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export function ProductCarousel({ products, className }: { products: Product[]; className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = React.useState(false);
  const [canRight, setCanRight] = React.useState(true);
  const [progress, setProgress] = React.useState(0);

  const update = React.useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 8);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? (el.scrollLeft / max) * 100 : 0);
  }, []);

  React.useEffect(() => {
    update();
    const el = ref.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  function scroll(direction: 1 | -1) {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.72, behavior: "smooth" });
  }

  return (
    <div className={cn("relative", className)}>
      <div className="mb-5 flex items-end justify-between gap-4">
        <p className="hidden text-[9px] uppercase tracking-[0.2em] text-stone sm:block">
          Twelve new pieces · <span className="text-ink">drag or swipe</span>
        </p>
        <div className="ml-auto flex items-center gap-2">
        <button
          type="button"
          aria-label="Previous pieces"
          onClick={() => scroll(-1)}
          disabled={!canLeft}
          className="flex size-10 items-center justify-center border border-ink/20 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-ink"
        >
          <ArrowLeft className="size-4" />
        </button>
        <button
          type="button"
          aria-label="Next pieces"
          onClick={() => scroll(1)}
          disabled={!canRight}
          className="flex size-10 items-center justify-center border border-ink/20 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-ink"
        >
          <ArrowRight className="size-4" />
        </button>
        </div>
      </div>
      <div
        ref={ref}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:scroll-px-8 sm:gap-5 sm:px-8 lg:-mx-12 lg:scroll-px-12 lg:px-12"
      >
        {products.map((product, i) => (
          <div
            key={product.slug}
            className="w-[72vw] shrink-0 snap-start sm:w-[43vw] md:w-[32vw] lg:w-[calc((100%-3.75rem)/3.55)]"
          >
            <ProductCard product={product} priority={i < 4} featured />
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-4">
        <div className="h-px flex-1 bg-ink/10">
          <div
            className="h-full bg-oxblood transition-[width] duration-300"
            style={{ width: `${Math.max(5, progress)}%` }}
          />
        </div>
        <span className="text-[9px] tracking-[0.18em] text-stone">
          {String(
            Math.min(products.length, 1 + Math.round((progress / 100) * (products.length - 1))),
          ).padStart(2, "0")}{" "}
          / {String(products.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
