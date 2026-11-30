"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Heart,
  RefreshCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Price, useMoney } from "@/components/shared/price";
import { Rating } from "@/components/shared/rating";
import { QtyStepper } from "@/components/shared/qty-stepper";
import { discountPercent, type Product } from "@/lib/catalog";
import { collections } from "@/lib/collections";
import { useCart, useUI, useWishlist } from "@/lib/store";
import { cn } from "@/lib/utils";

const sizeChart = [
  { size: "XS", chest: "31–32", waist: "24–25", hip: "34–35", length: "40" },
  { size: "S", chest: "33–34", waist: "26–27", hip: "36–37", length: "41" },
  { size: "M", chest: "35–36", waist: "28–29", hip: "38–39", length: "42" },
  { size: "L", chest: "37–39", waist: "30–32", hip: "40–42", length: "43" },
  { size: "XL", chest: "40–42", waist: "33–35", hip: "43–45", length: "44" },
];

export function ProductInfo({ product }: { product: Product }) {
  const [size, setSize] = React.useState(product.sizes[Math.min(2, product.sizes.length - 1)]);
  const [qty, setQty] = React.useState(1);
  const [sizeGuide, setSizeGuide] = React.useState(false);
  const add = useCart((s) => s.add);
  const setCartOpen = useUI((s) => s.setCartOpen);
  const toggleWish = useWishlist((s) => s.toggle);
  const wishlist = useWishlist((s) => s.slugs);
  const wished = wishlist.includes(product.slug);
  const router = useRouter();
  const money = useMoney();

  const collection = collections[product.collections[0]] ?? collections["pret-wear"];
  const discount = discountPercent(product);
  const savings = product.compareAt ? product.compareAt - product.price : 0;

  function addToBag() {
    add(product, size, qty);
    setCartOpen(true);
    toast.success("Added to your bag", { description: `${product.name} · ${size}` });
  }

  function buyNow() {
    add(product, size, qty);
    router.push("/checkout");
  }

  return (
    <div className="lg:sticky lg:top-24 lg:pb-8">
      <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-stone">
        <Link href={`/collections/${collection.slug}`} className="hover:text-oxblood">
          {collection.title}
        </Link>
        <span className="text-ink/20">/</span>
        <span>{product.pieces}</span>
      </div>

      <h1 className="mt-3 font-display text-[clamp(2.2rem,4.3vw,3.5rem)] leading-[0.98] text-ink">
        {product.name}
      </h1>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <Rating value={product.rating} reviews={product.reviews} />
        <span className="text-[10px] text-stone">·</span>
        <span className="text-[10px] uppercase tracking-[0.14em] text-stone">
          {product.lowStock ? "Low stock — selling fast" : "In stock, ready to ship"}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap items-baseline gap-3">
        <Price amount={product.price} compareAt={product.compareAt} className="text-[26px] text-ink" />
        {product.compareAt ? (
          <span className="bg-oxblood/10 px-2 py-1 text-[9px] uppercase tracking-[0.14em] text-oxblood">
            Save {money(savings)}
          </span>
        ) : null}
      </div>
      <p className="mt-1.5 text-[10px] text-stone">Inclusive of all taxes. Shipping calculated at checkout.</p>

      <p className="mt-6 max-w-lg text-[13.5px] leading-relaxed text-stone">{product.description}</p>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-stone">
        <span className="flex items-center gap-2">
          <span className="flex -space-x-1">
            {product.colors.map((color) => (
              <span
                key={color.name}
                title={color.name}
                className="size-4 rounded-full border border-paper ring-1 ring-ink/15"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </span>
          {product.colors.map((c) => c.name).join(" · ")}
        </span>
        <span className="h-3 w-px bg-ink/15" />
        <span>{product.fabric}</span>
      </div>

      <div className="mt-7 border-t border-border pt-6">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[9px] uppercase tracking-[0.22em] text-ink">
            Size <span className="text-stone">— {size}</span>
          </p>
          <button
            type="button"
            onClick={() => setSizeGuide(true)}
            className="text-[9px] uppercase tracking-[0.18em] text-stone underline-offset-4 hover:text-ink hover:underline"
          >
            Size guide
          </button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              className={cn(
                "min-w-12 border px-3 py-2.5 text-[10px] uppercase tracking-[0.1em] transition-all",
                size === s
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/20 text-ink hover:border-ink/60",
              )}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <QtyStepper value={qty} onChange={setQty} />
          <Button className="h-[46px] flex-1 min-w-[180px]" onClick={addToBag}>
            <ShoppingBag className="size-4" /> Add to bag
          </Button>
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
              "flex h-[46px] w-[46px] items-center justify-center border transition-colors",
              wished
                ? "border-oxblood text-oxblood"
                : "border-ink/20 text-ink hover:border-ink",
            )}
          >
            <Heart className={cn("size-4", wished && "fill-oxblood")} strokeWidth={1.4} />
          </button>
        </div>

        <Button variant="outline" className="mt-2.5 w-full" onClick={buyNow}>
          Buy it now <ArrowRight className="size-4" />
        </Button>

        {product.lowStock && (
          <p className="mt-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-oxblood">
            <span className="size-1.5 animate-pulse rounded-full bg-oxblood" />
            Only a few pieces left in this colourway
          </p>
        )}
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3 border-y border-border py-4 text-center">
        {[
          { icon: Truck, label: "Free over PKR 8,000" },
          { icon: RefreshCcw, label: "14-day exchange" },
          { icon: ShieldCheck, label: "Secure checkout" },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-1.5">
            <Icon className="size-4 text-oxblood" strokeWidth={1.3} />
            <span className="text-[8px] uppercase leading-tight tracking-[0.12em] text-stone">{label}</span>
          </div>
        ))}
      </div>

      <Accordion type="single" collapsible defaultValue="details" className="mt-2">
        <AccordionItem value="details">
          <AccordionTrigger>The details</AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-2">
              <li>· {product.pieces} stitched set in {product.fabric.toLowerCase()}</li>
              <li>· Hand-finished embroidery at neckline and cuffs</li>
              <li>· Relaxed fit — model is 5&rsquo;7&quot; and wears size S</li>
              <li>· Colourways: {product.colors.map((c) => c.name).join(", ")}</li>
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="care">
          <AccordionTrigger>Fabric &amp; care</AccordionTrigger>
          <AccordionContent>
            <p>
              Dry clean only. Steam gently on low to release creases. Store folded, away from direct
              sunlight. Hand-finished embroidery may shift slightly with wear — this is part of its
              character.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="delivery">
          <AccordionTrigger>Delivery &amp; returns</AccordionTrigger>
          <AccordionContent>
            <p>
              Dispatched within 48 hours. Complimentary delivery across Pakistan on orders over PKR
              8,000; a flat PKR 250 below that. International delivery calculated at checkout.
              Exchanges accepted within 14 days, unworn with tags.
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <p className="mt-4 text-[10px] leading-relaxed text-stone">
        Need help? WhatsApp us on <span className="text-ink">+92 333 321 3119</span> or email{" "}
        <span className="text-ink">luxeurs@gmail.com</span>.
      </p>

      <Dialog open={sizeGuide} onOpenChange={setSizeGuide}>
        <DialogContent className="max-w-lg">
          <DialogTitle>Size guide</DialogTitle>
          <DialogDescription>
            Garment measurements in inches. If you&rsquo;re between sizes, we suggest sizing up for a
            relaxed fit.
          </DialogDescription>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-[11px]">
              <thead>
                <tr className="border-y border-border text-[9px] uppercase tracking-[0.14em] text-stone">
                  <th className="py-2.5 pr-3 font-medium">Size</th>
                  <th className="py-2.5 pr-3 font-medium">Chest</th>
                  <th className="py-2.5 pr-3 font-medium">Waist</th>
                  <th className="py-2.5 pr-3 font-medium">Hip</th>
                  <th className="py-2.5 font-medium">Length</th>
                </tr>
              </thead>
              <tbody>
                {sizeChart.map((row) => (
                  <tr key={row.size} className="border-b border-border/60">
                    <td className="py-2.5 pr-3 text-ink">{row.size}</td>
                    <td className="py-2.5 pr-3 text-stone">{row.chest}</td>
                    <td className="py-2.5 pr-3 text-stone">{row.waist}</td>
                    <td className="py-2.5 pr-3 text-stone">{row.hip}</td>
                    <td className="py-2.5 text-stone">{row.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[11px] text-stone">
            Stoles, dupattas and bags are one size. Still unsure? Message us on WhatsApp and we&rsquo;ll
            help.
          </p>
        </DialogContent>
      </Dialog>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-paper/95 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[9px] uppercase tracking-[0.14em] text-stone">
              Size {size} · {product.fabric}
            </p>
            <Price amount={product.price} className="mt-0.5 text-[14px] text-ink" />
          </div>
          <Button className="h-11 px-5" onClick={addToBag}>
            <ShoppingBag className="size-4" /> Add to bag
          </Button>
        </div>
      </div>
    </div>
  );
}
