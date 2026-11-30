"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, RefreshCcw, ShieldCheck, Truck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Price, useHydrated } from "@/components/shared/price";
import { QtyStepper } from "@/components/shared/qty-stepper";
import { cartCount, cartSavings, cartSubtotal, useCart } from "@/lib/store";
import { site } from "@/lib/collections";
import { formatPKR } from "@/lib/currency";

export function CartView() {
  const items = useCart((s) => s.items);
  const remove = useCart((s) => s.remove);
  const setQty = useCart((s) => s.setQty);
  const hydrated = useHydrated();

  if (!hydrated) {
    return (
      <section className="wrap py-14">
        <div className="h-10 w-64 animate-pulse bg-cream" />
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="space-y-4">
            {[0, 1].map((i) => (
              <div key={i} className="h-40 animate-pulse bg-cream/70" />
            ))}
          </div>
          <div className="h-64 animate-pulse bg-cream/70" />
        </div>
      </section>
    );
  }

  const count = cartCount(items);
  const subtotal = cartSubtotal(items);
  const savings = cartSavings(items);
  const shipping = subtotal >= site.freeShippingThreshold || items.length === 0 ? 0 : 250;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <section className="wrap flex min-h-[58vh] flex-col items-center justify-center py-20 text-center">
        <span className="font-display text-[76px] leading-none text-oxblood/20">L</span>
        <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,4rem)] leading-none text-ink">
          Your bag is empty.
        </h1>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone">
          Nothing here yet. Start with the Winter &rsquo;26 edit — hand-finished pieces, cut in small
          runs.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/collections/new-arrivals">Shop new arrivals</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/collections/pret-wear">Browse pret-wear</Link>
          </Button>
        </div>
        <Link
          href="/wishlist"
          className="mt-6 text-[10px] uppercase tracking-[0.18em] text-stone underline-offset-4 hover:text-ink hover:underline"
        >
          View your wishlist
        </Link>
      </section>
    );
  }

  return (
    <section className="wrap py-10 md:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="eyebrow text-oxblood">Your selection</p>
          <h1 className="mt-2 font-display text-[clamp(2.6rem,5vw,4rem)] leading-none text-ink">
            Shopping bag
          </h1>
        </div>
        <p className="text-[10px] uppercase tracking-[0.18em] text-stone">
          {count} {count === 1 ? "piece" : "pieces"}
        </p>
      </div>

      <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.42fr_0.58fr] lg:gap-14">
        <div>
          <div className="mb-6 border border-border bg-cream/40 px-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-ink/80">
                <Truck className="size-4 text-oxblood" strokeWidth={1.4} />
                {subtotal >= site.freeShippingThreshold
                  ? "Complimentary delivery unlocked"
                  : `${formatPKR(site.freeShippingThreshold - subtotal)} away from free delivery`}
              </p>
              <span className="text-[9px] uppercase tracking-[0.16em] text-stone">
                {formatPKR(site.freeShippingThreshold)} threshold
              </span>
            </div>
            <div className="mt-3 h-[3px] w-full bg-ink/10">
              <div
                className="h-full bg-oxblood transition-all duration-700"
                style={{
                  width: `${Math.min(100, (subtotal / site.freeShippingThreshold) * 100)}%`,
                }}
              />
            </div>
          </div>

          <ul className="divide-y divide-border/70 border-y border-border/70">
            {items.map((item) => (
              <li key={item.key} className="flex gap-4 py-6 sm:gap-6">
                <Link
                  href={`/products/${item.slug}`}
                  className="relative aspect-[4/5] w-[104px] shrink-0 overflow-hidden bg-cream sm:w-[132px]"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 104px, 132px"
                    className="object-cover object-top"
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link
                        href={`/products/${item.slug}`}
                        className="text-[14px] leading-snug text-ink hover:text-oxblood"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-stone">
                        Size {item.size}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(item.key)}
                      aria-label={`Remove ${item.name}`}
                      className="-mr-1 -mt-1 flex size-8 shrink-0 items-center justify-center text-stone hover:text-oxblood"
                    >
                      <X className="size-4" />
                    </button>
                  </div>

                  <div className="mt-2">
                    <Price
                      amount={item.price * item.qty}
                      compareAt={item.compareAt ? item.compareAt * item.qty : null}
                      className="text-[13px] text-ink"
                    />
                  </div>

                  <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                    <QtyStepper value={item.qty} onChange={(qty) => setQty(item.key, qty)} size="sm" />
                    <span className="text-[10px] uppercase tracking-[0.12em] text-stone">
                      {formatPKR(item.price)} / piece
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <Link
            href="/collections/new-arrivals"
            className="mt-6 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-ink hover:text-oxblood"
          >
            <ArrowLeft className="size-3.5" /> Continue shopping
          </Link>
        </div>

        <aside className="border border-border bg-cream/40 p-6 lg:sticky lg:top-24">
          <h2 className="font-display text-2xl text-ink">Order summary</h2>

          <dl className="mt-5 space-y-3 text-[12px]">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-stone">Subtotal</dt>
              <dd>
                <Price amount={subtotal} className="text-ink" />
              </dd>
            </div>
            {savings > 0 && (
              <div className="flex items-center justify-between gap-3">
                <dt className="text-oxblood">You save</dt>
                <dd className="text-oxblood">−{formatPKR(savings)}</dd>
              </div>
            )}
            <div className="flex items-center justify-between gap-3">
              <dt className="text-stone">Delivery</dt>
              <dd className="text-ink">{shipping === 0 ? "Complimentary" : formatPKR(shipping)}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-stone">Duties &amp; taxes</dt>
              <dd className="text-ink">Included</dd>
            </div>
          </dl>

          <div className="mt-5 flex items-baseline justify-between border-t border-border pt-4">
            <span className="text-[10px] uppercase tracking-[0.18em] text-ink">Total</span>
            <Price amount={total} className="text-xl text-ink" />
          </div>

          <Button asChild className="mt-5 w-full">
            <Link href="/checkout">
              Proceed to checkout <ArrowRight className="size-4" />
            </Link>
          </Button>

          <div className="mt-5 space-y-2.5 border-t border-border pt-4">
            <p className="flex items-center gap-2 text-[10px] text-stone">
              <ShieldCheck className="size-3.5 text-oxblood" strokeWidth={1.4} /> Secure checkout —
              card, COD or bank transfer
            </p>
            <p className="flex items-center gap-2 text-[10px] text-stone">
              <RefreshCcw className="size-3.5 text-oxblood" strokeWidth={1.4} /> Easy exchange within
              14 days
            </p>
            <p className="flex items-center gap-2 text-[10px] text-stone">
              <Truck className="size-3.5 text-oxblood" strokeWidth={1.4} /> Dispatched within 48 hours
            </p>
          </div>

          <p className="mt-4 text-[10px] leading-relaxed text-stone">
            Prices shown in your selected currency. Orders are charged in PKR at the current rate.
          </p>
        </aside>
      </div>
    </section>
  );
}
