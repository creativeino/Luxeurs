"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { discountPercent, type Product } from "@/lib/catalog";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = React.useState(0);
  const [direction, setDirection] = React.useState(1);
  const [lightbox, setLightbox] = React.useState(false);
  const discount = discountPercent(product);
  const images = product.images;
  const count = images.length;

  const go = React.useCallback(
    (next: number, dir?: number) => {
      const i = ((next % count) + count) % count;
      setDirection(dir ?? (i > active ? 1 : -1));
      setActive(i);
    },
    [active, count],
  );

  React.useEffect(() => {
    if (!lightbox) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight") go(active + 1, 1);
      if (e.key === "ArrowLeft") go(active - 1, -1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, active, go]);

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row lg:gap-4">
      <div className="no-scrollbar flex gap-2 overflow-x-auto sm:w-[74px] sm:shrink-0 sm:flex-col sm:overflow-visible lg:w-[84px]">
        {images.map((image, i) => (
          <button
            key={image}
            type="button"
            onClick={() => go(i)}
            aria-label={`View image ${i + 1}`}
            aria-pressed={i === active}
            className={cn(
              "group/thumb relative aspect-[4/5] w-[62px] shrink-0 overflow-hidden border bg-cream transition-all duration-300 sm:w-full",
              i === active
                ? "border-ink opacity-100"
                : "border-transparent opacity-55 hover:opacity-100",
            )}
          >
            <Image
              src={image}
              alt=""
              fill
              sizes="84px"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover/thumb:scale-105"
            />
            <span
              className={cn(
                "absolute inset-x-0 bottom-0 h-[2px] origin-left bg-ink transition-transform duration-300",
                i === active ? "scale-x-100" : "scale-x-0",
              )}
            />
          </button>
        ))}
      </div>

      <div className="relative min-w-0 flex-1">
        <div className="group relative aspect-[4/5] overflow-hidden bg-cream">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={images[active]}
              initial={{ opacity: 0, x: direction * 42, scale: 1.03 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: direction * -42, scale: 1.01 }}
              transition={{ duration: 0.6, ease }}
              className="absolute inset-0"
            >
              <Image
                src={images[active]}
                alt={`${product.name} — image ${active + 1}`}
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 55vw"
                className="object-cover object-top transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
              />
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setLightbox(true)}
            aria-label="Open image viewer"
            className="absolute inset-0 z-[5] cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink/40"
          />

          <span aria-hidden className="pointer-events-none absolute inset-0 z-[6] overflow-hidden">
            <span className="absolute inset-y-0 left-0 w-1/2 -translate-x-[220%] -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-[1300ms] ease-out group-hover:translate-x-[260%]" />
          </span>

          <div className="pointer-events-none absolute left-4 top-4 z-10 flex flex-col items-start gap-1.5">
            {discount ? <Badge variant="sale">Sale −{discount}%</Badge> : null}
            {product.newArrival ? <Badge variant="new">New arrival</Badge> : null}
            {product.lowStock ? <Badge variant="muted">Low stock</Badge> : null}
          </div>

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(active - 1, -1)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center border border-ink/10 bg-paper/85 text-ink opacity-100 backdrop-blur-sm transition-all duration-300 hover:bg-paper md:opacity-0 md:group-hover:opacity-100"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => go(active + 1, 1)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center border border-ink/10 bg-paper/85 text-ink opacity-100 backdrop-blur-sm transition-all duration-300 hover:bg-paper md:opacity-0 md:group-hover:opacity-100"
              >
                <ChevronRight className="size-4" />
              </button>
            </>
          )}

          <span className="pointer-events-none absolute bottom-4 left-4 z-10 bg-ink/45 px-2.5 py-1 text-[9px] uppercase tracking-[0.18em] text-paper backdrop-blur-sm">
            {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>

          <button
            type="button"
            onClick={() => setLightbox(true)}
            className="absolute bottom-4 right-4 z-10 flex h-9 items-center gap-2 border border-ink/15 bg-paper/90 px-3 text-[9px] uppercase tracking-[0.18em] text-ink backdrop-blur transition-colors hover:bg-paper sm:h-10"
          >
            <Expand className="size-3.5" /> View
          </button>
        </div>

        <div className="mt-2 flex items-center justify-center gap-1.5 sm:hidden">
          {images.map((image, i) => (
            <button
              key={image}
              type="button"
              aria-label={`Go to image ${i + 1}`}
              onClick={() => go(i)}
              className={cn(
                "h-1 rounded-full transition-all duration-300",
                i === active ? "w-6 bg-ink" : "w-3 bg-ink/20",
              )}
            />
          ))}
        </div>
      </div>

      <Dialog open={lightbox} onOpenChange={setLightbox}>
        <DialogContent
          showClose={false}
          className="max-h-[94vh] w-auto max-w-[92vw] border-0 bg-transparent p-0 shadow-none sm:max-w-4xl"
        >
          <DialogTitle className="sr-only">{product.name}</DialogTitle>
          <div className="relative">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={images[active]}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.3, ease }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={images[active]}
                  alt={product.name}
                  className="max-h-[90vh] w-auto object-contain"
                />
              </motion.div>
            </AnimatePresence>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(active - 1, -1)}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center bg-paper/90 text-ink backdrop-blur transition-colors hover:bg-paper"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(active + 1, 1)}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center bg-paper/90 text-ink backdrop-blur transition-colors hover:bg-paper"
                >
                  <ChevronRight className="size-5" />
                </button>
              </>
            )}

            <span className="absolute bottom-3 left-3 bg-ink/50 px-2.5 py-1 text-[9px] uppercase tracking-[0.18em] text-paper backdrop-blur-sm">
              {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={() => setLightbox(false)}
              className="absolute right-3 top-3 flex size-10 items-center justify-center bg-paper/90 text-ink backdrop-blur hover:bg-paper"
              aria-label="Close image"
            >
              <X className="size-4" />
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
