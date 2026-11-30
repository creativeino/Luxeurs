"use client";

import { Globe2, ChevronDown } from "lucide-react";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { currencies, getCurrency, type CurrencyCode } from "@/lib/currency";
import { usePrefs } from "@/lib/store";
import { cn } from "@/lib/utils";

export function CountryMenu({ light = false, className }: { light?: boolean; className?: string }) {
  const currency = usePrefs((s) => s.currency);
  const setCurrency = usePrefs((s) => s.setCurrency);

  function change(value: string) {
    const code = value as CurrencyCode;
    setCurrency(code);
    const c = getCurrency(code);
    toast.success(`Prices now shown in ${c.code}`, {
      description: `Shipping to ${c.country}. Duties calculated at checkout.`,
    });
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Change country and currency"
          className={cn(
            "flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] transition-colors focus-visible:outline-none",
            light ? "text-paper/70 hover:text-paper" : "text-stone hover:text-ink",
            className,
          )}
        >
          <Globe2 className="size-3.5" strokeWidth={1.4} />
          <span>{currency}</span>
          <ChevronDown className="size-3 opacity-60" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72">
        <DropdownMenuLabel>Country · Currency</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={currency} onValueChange={change}>
          {currencies.map((c) => (
            <DropdownMenuRadioItem key={c.code} value={c.code}>
              <span className="flex items-baseline gap-2">
                <span>{c.country}</span>
                <span className="text-[10px] text-stone">
                  {c.code} {c.symbol}
                </span>
              </span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
