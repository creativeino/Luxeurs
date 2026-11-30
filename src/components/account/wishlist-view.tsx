"use client";

import * as React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/product/product-grid";
import { useHydrated } from "@/components/shared/price";
import { getProduct } from "@/lib/catalog";
import { useWishlist } from "@/lib/store";

export function WishlistView() {
  const slugs = useWishlist((s) => s.slugs);
  const hydrated = useHydrated();
  const products = slugs.map((slug) => getProduct(slug)).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="wrap py-10 md:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="eyebrow text-oxblood">Saved for later</p>
          <h1 className="mt-2 font-display text-[clamp(2.6rem,5vw,4rem)] leading-none text-ink">
            Wishlist
          </h1>
        </div>
        <p className="text-[10px] uppercase tracking-[0.18em] text-stone">
          {hydrated ? products.length : 0} {products.length === 1 ? "piece" : "pieces"}
        </p>
      </div>

      {!hydrated ? (
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="aspect-[3/4] animate-pulse bg-cream/70" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="flex min-h-[42vh] flex-col items-center justify-center py-16 text-center">
          <span className="flex size-14 items-center justify-center rounded-full border border-border">
            <Heart className="size-5 text-oxblood" strokeWidth={1.3} />
          </span>
          <h2 className="mt-5 font-display text-3xl text-ink">Nothing saved yet.</h2>
          <p className="mt-2 max-w-sm text-sm text-stone">
            Tap the heart on any piece to keep it here while you decide.
          </p>
          <Button asChild className="mt-6">
            <Link href="/collections/new-arrivals">Browse new arrivals</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-8">
          <ProductGrid products={products} />
        </div>
      )}
    </section>
  );
}
