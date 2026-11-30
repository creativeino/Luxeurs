"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Truck, X } from "lucide-react";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Price, useHydrated } from "@/components/shared/price";
import { QtyStepper } from "@/components/shared/qty-stepper";
import { cartCount, cartSubtotal, useCart, useUI } from "@/lib/store";
import { site } from "@/lib/collections";
import { formatPKR } from "@/lib/currency";

export function CartSheet() {
  const open = useUI((s) => s.cartOpen);
  const setOpen = useUI((s) => s.setCartOpen);
  const items = useCart((s) => s.items);
  const remove = useCart((s) => s.remove);
  const setQty = useCart((s) => s.setQty);
  const hydrated = useHydrated();

  const count = hydrated ? cartCount(items) : 0;
  const subtotal = cartSubtotal(items);
  const remaining = Math.max(0, site.freeShippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / site.freeShippingThreshold) * 100);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" title="Shopping bag" description="Review the pieces in your bag">
        <div className="flex h-full flex-col">
          <div className="border-b border-border px-6 py-6 pr-16">
            <p className="eyebrow text-oxblood">Your selection</p>
            <div className="mt-2 flex items-baseline justify-between gap-4">
              <h2 className="font-display text-3xl text-ink">Shopping bag</h2>
              <span className="text-[10px] uppercase tracking-[0.18em] text-stone">
                {count} {count === 1 ? "piece" : "pieces"}
              </span>
            </div>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
              <div className="flex size-16 items-center justify-center rounded-full border border-border">
                <span className="font-display text-2xl text-oxblood">L</span>
              </div>
              <h3 className="mt-6 font-display text-3xl text-ink">Your bag is empty</h3>
              <p className="mt-3 max-w-[26ch] text-sm leading-relaxed text-stone">
                A quiet wardrobe starts somewhere. Begin with the new winter edit.
              </p>
              <Button asChild className="mt-8" onClick={() => setOpen(false)}>
                <Link href="/collections/new-arrivals">
                  Shop new arrivals <ArrowRight className="size-4" />
                </Link>
              </Button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-5 text-[10px] uppercase tracking-[0.2em] text-stone underline-offset-4 hover:text-ink hover:underline"
              >
                Continue browsing
              </button>
            </div>
          ) : (
            <>
              <div className="border-b border-border bg-cream/60 px-6 py-4">
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-ink/80">
                  <Truck className="size-3.5 text-oxblood" strokeWidth={1.5} />
                  {remaining > 0 ? (
                    <span>
                      {formatPKR(remaining)} away from complimentary delivery
                    </span>
                  ) : (
                    <span className="text-oxblood">Complimentary delivery unlocked</span>
                  )}
                </div>
                <div className="mt-3 h-[3px] w-full bg-ink/10">
                  <div
                    className="h-full bg-oxblood transition-all duration-700"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="thin-scrollbar flex-1 overflow-y-auto">
                <ul className="divide-y divide-border/70 px-6">
                  {items.map((item) => (
                    <li key={item.key} className="flex gap-4 py-5">
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={() => setOpen(false)}
                        className="relative aspect-[4/5] w-[86px] shrink-0 overflow-hidden bg-cream"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="86px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <Link
                            href={`/products/${item.slug}`}
                            onClick={() => setOpen(false)}
                            className="text-[13px] leading-snug text-ink hover:text-oxblood"
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => remove(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="-mr-1 -mt-1 flex size-7 shrink-0 items-center justify-center text-stone hover:text-oxblood"
                          >
                            <X className="size-3.5" />
                          </button>
                        </div>
                        <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-stone">
                          Size {item.size}
                        </p>
                        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
                          <QtyStepper
                            value={item.qty}
                            onChange={(qty) => setQty(item.key, qty)}
                            size="sm"
                          />
                          <Price
                            amount={item.price * item.qty}
                            compareAt={item.compareAt ? item.compareAt * item.qty : null}
                            className="text-[13px] text-ink"
                          />
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-border bg-paper px-6 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-stone">Subtotal</span>
                  <Price amount={subtotal} className="text-lg text-ink" />
                </div>
                <p className="mt-1.5 text-[11px] text-stone">
                  Shipping and duties calculated at checkout.
                </p>
                <Button asChild className="mt-5 w-full" onClick={() => setOpen(false)}>
                  <Link href="/checkout">
                    Checkout <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="mt-2.5 w-full"
                  onClick={() => setOpen(false)}
                >
                  <Link href="/cart">View bag</Link>
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
