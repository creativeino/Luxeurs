"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Plus } from "lucide-react";
import { toast } from "sonner";
import { Price } from "@/components/shared/price";
import { Rating } from "@/components/shared/rating";
import { discountPercent, type Product } from "@/lib/catalog";
import { useCart, useUI, useWishlist } from "@/lib/store";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  priority = false,
  className,
  featured = true,
}: {
  product: Product;
  priority?: boolean;
  className?: string;
  featured?: boolean;
}) {
  const [quickOpen, setQuickOpen] = React.useState(false);
  const add = useCart((s) => s.add);
  const setCartOpen = useUI((s) => s.setCartOpen);
  const toggleWish = useWishlist((s) => s.toggle);
  const wishlist = useWishlist((s) => s.slugs);
  const wished = wishlist.includes(product.slug);

  const discount = discountPercent(product);
  const second = product.images[1];

  function quickAdd(size: string) {
    add(product, size);
    setQuickOpen(false);
    setCartOpen(true);
    toast.success("Added to your bag", { description: `${product.name} · ${size}` });
  }

  return (
    <article className={cn("group relative", className)}>
      <div className="relative aspect-[3/4] overflow-hidden bg-cream">
        <Link href={`/products/${product.slug}`} className="absolute inset-0 z-10" aria-label={product.name}>
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={cn(
              "object-cover object-top transition-all duration-[750ms] ease-out",
              second
                ? "group-hover:opacity-0 group-hover:scale-[1.06]"
                : "group-hover:scale-[1.04]",
            )}
          />
        </Link>
        {second && (
          <Image
            src={second}
            alt=""
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="pointer-events-none scale-[1.08] object-cover object-top opacity-0 transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 group-hover:opacity-100"
          />
        )}

        {featured && (
          <span aria-hidden className="pointer-events-none absolute inset-0 z-[15] overflow-hidden">
            <span className="absolute inset-y-0 left-0 w-1/2 -translate-x-[220%] -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-[1000ms] ease-out group-hover:translate-x-[260%]" />
          </span>
        )}

        <div className="pointer-events-none absolute left-3 top-3 z-20 flex flex-col items-start gap-1.5">
          {discount ? (
            <span className="bg-oxblood px-2.5 py-1 text-[9px] uppercase tracking-[0.18em] text-paper">
              −{discount}%
            </span>
          ) : product.newArrival ? (
            <span className="bg-paper/95 px-2.5 py-1 text-[9px] uppercase tracking-[0.18em] text-ink">
              New
            </span>
          ) : product.bestSeller ? (
            <span className="bg-ink px-2.5 py-1 text-[9px] uppercase tracking-[0.18em] text-paper">
              Bestseller
            </span>
          ) : null}
          {product.lowStock && (
            <span className="bg-paper/85 px-2.5 py-1 text-[8px] uppercase tracking-[0.16em] text-oxblood">
              Low stock
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            toggleWish(product.slug);
            toast(wished ? "Removed from wishlist" : "Saved to wishlist", {
              description: product.name,
            });
          }}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          className={cn(
            "absolute right-3 top-3 z-20 flex size-9 items-center justify-center bg-paper/85 text-ink backdrop-blur-sm transition-all duration-300 hover:bg-paper",
            wished ? "opacity-100" : "opacity-100 md:opacity-0 md:group-hover:opacity-100",
          )}
        >
          <Heart className={cn("size-4", wished && "fill-oxblood text-oxblood")} strokeWidth={1.4} />
        </button>

        {/* Desktop quick add */}
        <div className="absolute inset-x-0 bottom-0 z-20 hidden translate-y-full transition-transform duration-300 group-hover:translate-y-0 md:block">
          <AnimatePresence initial={false}>
            {quickOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden bg-paper/95 backdrop-blur-md"
              >
                <div className="flex flex-wrap items-center justify-center gap-1.5 px-3 py-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => quickAdd(size)}
                      className="min-w-9 border border-ink/20 bg-paper px-2 py-1.5 text-[10px] uppercase tracking-[0.1em] text-ink transition-colors hover:border-oxblood hover:bg-oxblood hover:text-paper"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            type="button"
            onClick={() => setQuickOpen((v) => !v)}
            className="flex w-full items-center justify-center gap-2 bg-paper/95 py-3 text-[9px] uppercase tracking-[0.22em] text-ink backdrop-blur-md transition-colors hover:bg-ink hover:text-paper"
          >
            {quickOpen ? "Select a size" : "Quick add"}
            <Plus className={cn("size-3 transition-transform", quickOpen && "rotate-45")} />
          </button>
        </div>
      </div>

      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link
            href={`/products/${product.slug}`}
            className={cn(
              "block truncate leading-snug text-ink transition-colors hover:text-oxblood",
              featured ? "text-[15px]" : "text-[13px]",
            )}
          >
            {product.name}
          </Link>
          <p
            className={cn(
              "mt-1 uppercase tracking-[0.14em] text-stone",
              featured ? "text-[11px]" : "text-[10px]",
            )}
          >
            {product.fabric}
          </p>
        </div>
        <Price
          amount={product.price}
          compareAt={product.compareAt}
          className={cn(
            "shrink-0 flex-col items-end gap-0.5 text-right text-ink sm:flex-row sm:items-baseline sm:gap-2",
            featured ? "text-[13.5px]" : "text-[12px]",
          )}
          compareClassName={featured ? "text-[11px]" : "text-[10px]"}
        />
      </div>
      <Rating value={product.rating} reviews={product.reviews} compact className="mt-2" />
    </article>
  );
}
