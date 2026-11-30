"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Check, Mail, MapPin, Package, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMoney } from "@/components/shared/price";
import { lastOrderId, loadOrder, type Order } from "@/lib/order";

const paymentLabels: Record<string, string> = {
  cod: "Cash on delivery",
  card: "Card payment",
  bank: "Bank transfer",
};

export function OrderSuccess({ orderId }: { orderId: string }) {
  const [order, setOrder] = React.useState<Order | null>(null);
  const [ready, setReady] = React.useState(false);
  const money = useMoney();

  React.useEffect(() => {
    const id = orderId || lastOrderId();
    if (id) setOrder(loadOrder(id));
    setReady(true);
  }, [orderId]);

  if (!ready) {
    return (
      <div className="wrap py-20">
        <div className="mx-auto h-72 max-w-3xl animate-pulse bg-cream/70" />
      </div>
    );
  }

  const estimated = new Date();
  estimated.setDate(estimated.getDate() + (order?.shipping === "express" ? 2 : 5));

  return (
    <section className="wrap py-12 md:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex size-16 items-center justify-center rounded-full border border-oxblood/30 bg-oxblood/5"
        >
          <Check className="size-6 text-oxblood" />
        </motion.div>
        <p className="eyebrow mt-6 text-oxblood">Order confirmed</p>
        <h1 className="mt-3 font-display text-[clamp(2.6rem,5.4vw,4.4rem)] leading-[0.95] text-ink">
          Thank you{order ? `, ${order.name.split(" ")[0]}` : ""}.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-stone">
          Your order is with our studio. We&rsquo;ll email you the moment it&rsquo;s wrapped and on its
          way.
        </p>
        <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1 border border-border bg-cream/40 px-5 py-3">
          <span className="text-[9px] uppercase tracking-[0.18em] text-stone">Order number</span>
          <span className="text-[12px] tracking-[0.1em] text-ink">{order?.id ?? orderId}</span>
        </div>
      </div>

      {order ? (
        <div className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="border border-border">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <h2 className="font-display text-2xl text-ink">Your pieces</h2>
              <span className="text-[9px] uppercase tracking-[0.16em] text-stone">
                {order.items.reduce((n, i) => n + i.qty, 0)} items
              </span>
            </div>
            <ul className="divide-y divide-border/70 px-5">
              {order.items.map((item) => (
                <li key={item.key} className="flex gap-4 py-4">
                  <Link
                    href={`/products/${item.slug}`}
                    className="relative aspect-[4/5] w-16 shrink-0 overflow-hidden bg-cream"
                  >
                    <Image src={item.image} alt={item.name} fill sizes="64px" className="object-cover" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] leading-snug text-ink">{item.name}</p>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-stone">
                      Size {item.size} · Qty {item.qty}
                    </p>
                  </div>
                  <span className="text-[12px] text-ink">{money(item.price * item.qty)}</span>
                </li>
              ))}
            </ul>
            <dl className="space-y-2 border-t border-border px-5 py-4 text-[11px]">
              <div className="flex justify-between">
                <dt className="text-stone">Subtotal</dt>
                <dd>{money(order.subtotal)}</dd>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-oxblood">
                  <dt>Discount</dt>
                  <dd>−{money(order.discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-stone">Delivery</dt>
                <dd>{order.shippingFee === 0 ? "Complimentary" : money(order.shippingFee)}</dd>
              </div>
              <div className="flex justify-between border-t border-border pt-2 text-[13px]">
                <dt className="uppercase tracking-[0.14em]">Total</dt>
                <dd>{money(order.total)}</dd>
              </div>
            </dl>
          </div>

          <div className="space-y-4">
            <div className="border border-border bg-cream/40 p-5">
              <h3 className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-ink">
                <Truck className="size-4 text-oxblood" strokeWidth={1.4} /> Delivery
              </h3>
              <p className="mt-3 text-[12px] leading-relaxed text-stone">
                {order.shipping === "express" ? "Express — 1–2 working days" : "Standard — 3–5 working days"}
                <br />
                Estimated by{" "}
                <span className="text-ink">
                  {estimated.toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                  })}
                </span>
              </p>
              <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-stone">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-oxblood" />
                {order.address}, {order.city}, {order.province} {order.postalCode}, {order.country}
              </p>
            </div>

            <div className="border border-border p-5">
              <h3 className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-ink">
                <Mail className="size-4 text-oxblood" strokeWidth={1.4} /> Confirmation
              </h3>
              <p className="mt-3 text-[11px] leading-relaxed text-stone">
                Sent to <span className="text-ink">{order.email}</span>. Payment method:{" "}
                <span className="text-ink">{paymentLabels[order.payment] ?? order.payment}</span>.
              </p>
              <p className="mt-2 text-[11px] text-stone">Questions? WhatsApp {""}
                <span className="text-ink">+92 333 321 3119</span>.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <Button asChild>
                <Link href="/collections/new-arrivals">
                  Continue shopping <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/pages/track-order">
                  <Package className="size-4" /> Track your order
                </Link>
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="mx-auto mt-10 max-w-md border border-border bg-cream/40 p-6 text-center">
          <p className="text-sm text-stone">
            This order was placed in a previous session, so the details aren&rsquo;t available here.
            Use your order number and email on the track order page.
          </p>
          <Button asChild variant="outline" className="mt-5">
            <Link href="/pages/track-order">Track your order</Link>
          </Button>
        </div>
      )}

      <p className="mx-auto mt-10 max-w-lg text-center text-[10px] leading-relaxed text-stone">
        A note on fit: if anything isn&rsquo;t quite right, you have 14 days to exchange it — unworn,
        with tags. We&rsquo;ll send a prepaid label.
      </p>
    </section>
  );
}
