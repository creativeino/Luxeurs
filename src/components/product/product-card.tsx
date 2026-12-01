"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Heart, ShoppingBag } from "lucide-react";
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
  const [adding, setAdding] = React.useState(false);
  const [justAdded, setJustAdded] = React.useState(false);
  const add = useCart((s) => s.add);
  const items = useCart((s) => s.items);
  const inBagQty = items
    .filter((i) => i.slug === product.slug)
    .reduce((sum, i) => sum + i.qty, 0);
  const setCartOpen = useUI((s) => s.setCartOpen);
  const toggleWish = useWishlist((s) => s.toggle);
  const wishlist = useWishlist((s) => s.slugs);
  const wished = wishlist.includes(product.slug);

  const discount = discountPercent(product);
  const second = product.images[1];

  function quickAdd(size: string) {
    if (adding) return;
    setAdding(true);
    setTimeout(() => {
      add(product, size);
      setAdding(false);
      setJustAdded(true);
      setCartOpen(true);
      toast.success("Added to your bag", { description: `${product.name} · ${size}` });
      setTimeout(() => setJustAdded(false), 1200);
    }, 850);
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

        {/* Desktop add to bag */}
        <div
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-4 z-20 hidden justify-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:flex",
            adding || justAdded
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "translate-y-3 opacity-0 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100",
          )}
        >
          <button
            type="button"
            disabled={adding}
            onClick={() => quickAdd(product.sizes.includes("M") ? "M" : product.sizes[0])}
            className={cn(
              "relative flex items-center gap-2 overflow-hidden rounded-full px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] shadow-[0_10px_25px_-8px_rgba(20,17,15,0.28)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-8px_rgba(122,28,36,0.35)]",
              justAdded
                ? "bg-oxblood text-paper"
                : adding
                  ? "bg-paper/95 text-paper"
                  : "bg-paper/95 text-ink hover:bg-oxblood hover:text-paper",
            )}
          >
            {adding && (
              <motion.div
                aria-hidden
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.85, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-0 bg-oxblood/90"
              >
                <motion.svg
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  animate={{ x: ["0%", "-50%"] }}
                  transition={{ duration: 0.55, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-2.5 left-0 h-3 w-[200%] fill-oxblood/90"
                >
                  <path d="M0 6 Q 25 0, 50 6 T 100 6 T 150 6 T 200 6 L 200 12 L 0 12 Z" />
                </motion.svg>
              </motion.div>
            )}
            <span className="relative z-10 flex items-center gap-2">
              {justAdded ? (
                <>
                  <Check className="size-3.5" strokeWidth={1.8} />
                  Added
                </>
              ) : adding ? (
                <>
                  <ShoppingBag className="size-3.5 animate-pulse" strokeWidth={1.5} />
                  Adding...
                </>
              ) : inBagQty > 0 ? (
                <>
                  <ShoppingBag className="size-3.5" strokeWidth={1.5} />
                  In bag · {inBagQty} (+1)
                </>
              ) : (
                <>
                  <ShoppingBag className="size-3.5" strokeWidth={1.5} />
                  Add to bag
                </>
              )}
            </span>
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
