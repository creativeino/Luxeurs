"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { getCurrency, formatMoney } from "@/lib/currency";
import { usePrefs } from "@/lib/store";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

export function useHydrated() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

export function useMoney() {
  const code = usePrefs((s) => s.currency);
  const hydrated = useHydrated();
  const currency = getCurrency(hydrated ? code : "PKR");
  return (amount: number) => formatMoney(amount, currency);
}

export function Price({
  amount,
  compareAt,
  className,
  compareClassName,
  prefix,
}: {
  amount: number;
  compareAt?: number | null;
  className?: string;
  compareClassName?: string;
  prefix?: ReactNode;
}) {
  const money = useMoney();
  return (
    <span className={cn("inline-flex items-baseline gap-2.5", className)}>
      <span>
        {prefix}
        {money(amount)}
      </span>
      {compareAt ? (
        <span className={cn("text-[0.82em] text-stone line-through decoration-stone/60", compareClassName)}>
          {money(compareAt)}
        </span>
      ) : null}
    </span>
  );
}
