"use client";

import * as React from "react";
import { Check, Package } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const stages = [
  { label: "Order placed", detail: "We've received your order" },
  { label: "In the studio", detail: "Your pieces are being checked and wrapped" },
  { label: "Dispatched", detail: "Handed to the courier — tracking is live" },
  { label: "Out for delivery", detail: "Arriving today" },
];

export function TrackOrderForm() {
  const [order, setOrder] = React.useState("");
  const [result, setResult] = React.useState<string | null>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (order.trim().length < 4) {
      toast.error("Enter your order number.");
      return;
    }
    setResult(order.trim().toUpperCase());
    toast.success("Order found", { description: "Demo tracking — showing a sample timeline." });
  }

  return (
    <div className="border border-border bg-paper p-5 sm:p-7">
      <h2 className="font-display text-2xl text-ink">Find your parcel</h2>
      <form onSubmit={onSubmit} className="mt-5 grid gap-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <div>
          <Label htmlFor="order">Order number</Label>
          <Input
            id="order"
            value={order}
            onChange={(e) => setOrder(e.target.value)}
            placeholder="LX-12345678"
          />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@example.com" />
        </div>
        <Button type="submit" className="h-12">
          Track
        </Button>
      </form>

      {result && (
        <div className="mt-7 border-t border-border pt-6">
          <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-stone">
            <Package className="size-4 text-oxblood" /> Order {result} · Demo timeline
          </p>
          <ol className="mt-5 space-y-5">
            {stages.map((stage, i) => {
              const active = i < 2;
              return (
                <li key={stage.label} className="flex gap-3">
                  <span
                    className={
                      active
                        ? "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-oxblood text-paper"
                        : "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-ink/20 text-stone"
                    }
                  >
                    {active ? <Check className="size-3" /> : <span className="size-1 rounded-full bg-current" />}
                  </span>
                  <div>
                    <p className={active ? "text-[12px] text-ink" : "text-[12px] text-stone"}>
                      {stage.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-stone/80">{stage.detail}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </div>
  );
}
