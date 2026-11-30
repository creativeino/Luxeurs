"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Price } from "@/components/shared/price";
import { QtyStepper } from "@/components/shared/qty-stepper";
import { Rating } from "@/components/shared/rating";
import type { Product } from "@/lib/catalog";
import { useCart, useUI } from "@/lib/store";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function DesignersChoice({ products }: { products: Product[] }) {
  const [index, setIndex] = React.useState(0);
  const [size, setSize] = React.useState(products[0]?.sizes[2] ?? products[0]?.sizes[0] ?? "M");
  const [qty, setQty] = React.useState(1);
  const add = useCart((s) => s.add);
  const setCartOpen = useUI((s) => s.setCartOpen);

  const product = products[index];

  if (!product) return null;

  function select(next: number) {
    const i = (next + products.length) % products.length;
    setIndex(i);
    setSize(products[i]?.sizes[2] ?? products[i]?.sizes[0] ?? "M");
    setQty(1);
  }

  function go(dir: 1 | -1) {
    select(index + dir);
  }

  function addToBag() {
    add(product, size, qty);
    setCartOpen(true);
    toast.success("Added to your bag", { description: `${product.name} · ${size}` });
  }

  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div className="pointer-events-none absolute -right-24 top-1/2 hidden -translate-y-1/2 select-none font-display text-[22vw] leading-none text-paper/[0.03] lg:block">
        Atelier
      </div>
      <div className="wrap relative grid gap-8 py-10 md:py-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12">
        <div className="relative">
          <div className="relative aspect-[5/6] w-full overflow-hidden bg-paper/5">
            <AnimatePresence mode="wait">
              <motion.div
                key={product.slug}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease }}
                className="absolute inset-0"
              >
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute left-4 top-4 border border-paper/30 bg-ink/20 px-3 py-2 text-[8px] uppercase tracking-[0.26em] text-paper/85 backdrop-blur-sm">
              Designer&rsquo;s choice
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous designer pick"
                className="flex size-10 items-center justify-center border border-paper/25 text-paper transition-colors hover:bg-paper hover:text-ink"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next designer pick"
                className="flex size-10 items-center justify-center border border-paper/25 text-paper transition-colors hover:bg-paper hover:text-ink"
              >
                <ArrowRight className="size-4" />
              </button>
              <span className="ml-2 text-[10px] tracking-[0.2em] text-paper/50">
                {String(index + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {products.map((p, i) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => select(i)}
                  aria-label={`View ${p.name}`}
                  className={cn(
                    "relative aspect-[4/5] w-10 overflow-hidden border transition-all",
                    i === index ? "border-gold-soft opacity-100" : "border-paper/15 opacity-55 hover:opacity-90",
                  )}
                >
                  <Image src={p.images[0]} alt="" fill sizes="40px" className="object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-xl">
          <p className="eyebrow text-gold-soft">The designer&rsquo;s edit</p>
          <AnimatePresence mode="wait">
            <motion.div
              key={product.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease }}
            >
              <Link href={`/products/${product.slug}`} className="group mt-4 inline-flex items-start gap-3">
                <h2 className="font-display text-[clamp(2rem,3.8vw,3rem)] leading-[0.98] text-paper transition-colors group-hover:text-gold-soft">
                  {product.name}
                </h2>
                <ArrowUpRight className="mt-2 size-5 shrink-0 text-paper/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                <Price
                  amount={product.price}
                  compareAt={product.compareAt}
                  className="text-lg text-paper"
                  compareClassName="text-paper/45"
                />
                <Rating value={product.rating} reviews={product.reviews} light />
              </div>

              <p className="mt-4 max-w-md text-[13px] leading-relaxed text-paper/60">
                {product.description}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-5">
            <div className="flex items-center justify-between">
              <p className="text-[9px] uppercase tracking-[0.22em] text-paper/50">Select size</p>
              <Link
                href="/pages/faqs"
                className="text-[9px] uppercase tracking-[0.18em] text-paper/45 underline-offset-4 hover:text-paper hover:underline"
              >
                Size guide
              </Link>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={cn(
                    "min-w-11 border px-3 py-2.5 text-[10px] uppercase tracking-[0.1em] transition-colors",
                    size === s
                      ? "border-paper bg-paper text-ink"
                      : "border-paper/25 text-paper/80 hover:border-paper/70",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <QtyStepper value={qty} onChange={setQty} tone="light" />
            <Button size="lg" onClick={addToBag} className="flex-1 sm:flex-none">
              <ShoppingBag className="size-4" /> Add to bag
            </Button>
          </div>

          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-paper/10 pt-4 text-[9px] uppercase tracking-[0.16em] text-paper/45">
            <span>Free delivery over PKR 8,000</span>
            <span>Easy 14-day exchange</span>
            <span>Hand-finished</span>
          </div>
        </div>
      </div>
    </section>
  );
}
