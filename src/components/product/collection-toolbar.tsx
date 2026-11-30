"use client";

import * as React from "react";
import { Check, SlidersHorizontal } from "lucide-react";
import { ProductGrid } from "@/components/product/product-grid";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Product } from "@/lib/catalog";
import { formatPKR } from "@/lib/currency";
import { cn } from "@/lib/utils";

type Filter = "all" | "new" | "sale";
type Sort = "featured" | "price-asc" | "price-desc" | "rating";

const sortLabels: Record<Sort, string> = {
  featured: "Featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  rating: "Top rated",
};

const sizeOrder = ["XS", "S", "M", "L", "XL", "XXL"];

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-border pt-5 first:border-0 first:pt-0">
      <h3 className="text-[9px] uppercase tracking-[0.22em] text-ink">{title}</h3>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function FilterPanel({
  filters,
  filter,
  onFilter,
  priceMax,
  maxPrice,
  onPrice,
  sizes,
  onToggleSize,
  allSizes,
  colors,
  allColors,
  onToggleColor,
  onClear,
}: {
  filters: { id: Filter; label: string; count: number }[];
  filter: Filter;
  onFilter: (value: Filter) => void;
  priceMax: number;
  maxPrice: number;
  onPrice: (value: number) => void;
  sizes: string[];
  onToggleSize: (size: string) => void;
  allSizes: string[];
  colors: string[];
  allColors: { name: string; hex: string }[];
  onToggleColor: (name: string) => void;
  onClear: () => void;
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-[9px] uppercase tracking-[0.22em] text-ink">Refine</p>
        <button
          type="button"
          onClick={onClear}
          className="text-[9px] uppercase tracking-[0.14em] text-stone underline-offset-4 transition-colors hover:text-oxblood hover:underline"
        >
          Clear all
        </button>
      </div>

      <FilterSection title="Collection">
        <div className="space-y-1">
          {filters.map((f) => {
            const selected = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => onFilter(f.id)}
                className={cn(
                  "flex w-full items-center justify-between gap-2 py-1.5 text-left text-[11px] transition-colors",
                  selected ? "text-ink" : "text-stone hover:text-ink",
                )}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      "flex size-3.5 items-center justify-center rounded-full border transition-colors",
                      selected ? "border-ink" : "border-ink/25",
                    )}
                  >
                    {selected && <span className="size-1.5 rounded-full bg-ink" />}
                  </span>
                  {f.label}
                </span>
                <span className="text-[9px] tracking-[0.1em] text-stone/60">{f.count}</span>
              </button>
            );
          })}
        </div>
      </FilterSection>

      <FilterSection title="Price">
        <input
          type="range"
          min={0}
          max={priceMax}
          step={500}
          value={maxPrice}
          onChange={(e) => onPrice(Number(e.target.value))}
          aria-label="Maximum price"
          className="w-full cursor-pointer accent-oxblood"
        />
        <div className="mt-2 flex items-center justify-between text-[10px] tracking-[0.04em] text-stone">
          <span>Rs.0</span>
          <span className="text-ink">{formatPKR(maxPrice)}</span>
        </div>
      </FilterSection>

      <FilterSection title="Size">
        <div className="flex flex-wrap gap-1.5">
          {allSizes.map((s) => {
            const selected = sizes.includes(s);
            return (
              <button
                key={s}
                type="button"
                onClick={() => onToggleSize(s)}
                aria-pressed={selected}
                className={cn(
                  "flex min-w-9 items-center justify-center border px-2 py-1.5 text-[10px] uppercase tracking-[0.1em] transition-colors",
                  selected
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/20 text-stone hover:border-ink/50 hover:text-ink",
                )}
              >
                {s}
              </button>
            );
          })}
        </div>
      </FilterSection>

      <FilterSection title="Colour">
        <div className="flex flex-wrap gap-2">
          {allColors.map((c) => {
            const selected = colors.includes(c.name);
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => onToggleColor(c.name)}
                aria-pressed={selected}
                aria-label={c.name}
                title={c.name}
                className={cn(
                  "relative flex size-7 items-center justify-center rounded-full border transition-all",
                  selected ? "border-ink ring-1 ring-ink ring-offset-2 ring-offset-paper" : "border-ink/15 hover:border-ink/40",
                )}
              >
                <span
                  className="size-5 rounded-full border border-black/10"
                  style={{ backgroundColor: c.hex }}
                />
                {selected && (
                  <Check className="absolute size-3 text-paper mix-blend-difference" strokeWidth={3} />
                )}
              </button>
            );
          })}
        </div>
      </FilterSection>
    </div>
  );
}

export function CollectionToolbar({ products }: { products: Product[] }) {
  const [filter, setFilter] = React.useState<Filter>("all");
  const [sort, setSort] = React.useState<Sort>("featured");
  const [visible, setVisible] = React.useState(12);
  const [open, setOpen] = React.useState(false);
  const [sizes, setSizes] = React.useState<string[]>([]);
  const [colors, setColors] = React.useState<string[]>([]);

  const priceMax = React.useMemo(
    () => Math.max(1000, ...products.map((p) => p.price)),
    [products],
  );
  const [maxPrice, setMaxPrice] = React.useState(priceMax);

  const allSizes = React.useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.sizes.forEach((s) => set.add(s)));
    return [...set].sort((a, b) => sizeOrder.indexOf(a) - sizeOrder.indexOf(b));
  }, [products]);

  const allColors = React.useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((p) => p.colors.forEach((c) => !map.has(c.name) && map.set(c.name, c.hex)));
    return [...map.entries()].map(([name, hex]) => ({ name, hex }));
  }, [products]);

  const filtered = React.useMemo(() => {
    const list = products.filter((p) => {
      if (filter === "new" && !p.newArrival) return false;
      if (filter === "sale" && !p.compareAt) return false;
      if (p.price > maxPrice) return false;
      if (sizes.length && !p.sizes.some((s) => sizes.includes(s))) return false;
      if (colors.length && !p.colors.some((c) => colors.includes(c.name))) return false;
      return true;
    });
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [products, filter, sort, maxPrice, sizes, colors]);

  const newCount = products.filter((p) => p.newArrival).length;
  const saleCount = products.filter((p) => p.compareAt).length;

  const filters: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All pieces", count: products.length },
    { id: "new", label: "New in", count: newCount },
    { id: "sale", label: "On sale", count: saleCount },
  ];

  const activeCount =
    (filter !== "all" ? 1 : 0) +
    (maxPrice < priceMax ? 1 : 0) +
    sizes.length +
    colors.length;

  function handleFilter(value: Filter) {
    setFilter(value);
    setVisible(12);
  }

  function handlePrice(value: number) {
    setMaxPrice(value);
    setVisible(12);
  }

  function toggleSize(size: string) {
    setSizes((current) =>
      current.includes(size) ? current.filter((s) => s !== size) : [...current, size],
    );
    setVisible(12);
  }

  function toggleColor(name: string) {
    setColors((current) =>
      current.includes(name) ? current.filter((c) => c !== name) : [...current, name],
    );
    setVisible(12);
  }

  function clearAll() {
    setFilter("all");
    setSizes([]);
    setColors([]);
    setMaxPrice(priceMax);
    setVisible(12);
  }

  const panelProps = {
    filters,
    filter,
    onFilter: handleFilter,
    priceMax,
    maxPrice,
    onPrice: handlePrice,
    sizes,
    onToggleSize: toggleSize,
    allSizes,
    colors,
    allColors,
    onToggleColor: toggleColor,
    onClear: clearAll,
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-10">
      <aside className="hidden lg:block">
        <div className="sticky top-24">
          <FilterPanel {...panelProps} />
        </div>
      </aside>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex items-center gap-2 border border-ink/20 px-3 py-2 text-[10px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink lg:hidden"
            >
              <SlidersHorizontal className="size-3.5" />
              Filters
              {activeCount > 0 && (
                <span className="flex size-4 items-center justify-center rounded-full bg-oxblood text-[8px] text-paper">
                  {activeCount}
                </span>
              )}
            </button>
            <span className="text-[10px] uppercase tracking-[0.14em] text-stone">
              {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
            </span>
          </div>

          <Select
            value={sort}
            onValueChange={(value) => {
              setSort(value as Sort);
              setVisible(12);
            }}
          >
            <SelectTrigger className="h-9 w-[190px] border-0 border-b border-ink/20 px-0 text-[10px] tracking-[0.14em]">
              <span className="flex items-center gap-2">
                <span className="text-stone">Sort</span>
                <SelectValue />
              </span>
            </SelectTrigger>
            <SelectContent align="end">
              {(Object.keys(sortLabels) as Sort[]).map((key) => (
                <SelectItem key={key} value={key}>
                  {sortLabels[key]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="pt-8">
          <ProductGrid products={filtered.slice(0, visible)} priorityCount={4} />
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <p className="font-display text-3xl text-ink">Nothing here just yet.</p>
            <p className="mt-2 text-sm text-stone">Try another filter, or view the full collection.</p>
            <Button variant="outline" className="mt-6" onClick={clearAll}>
              Reset filters
            </Button>
          </div>
        )}

        {visible < filtered.length && (
          <div className="mt-12 flex flex-col items-center gap-3">
            <p className="text-[10px] uppercase tracking-[0.16em] text-stone">
              Showing {visible} of {filtered.length}
            </p>
            <Button variant="outline" onClick={() => setVisible((v) => v + 12)}>
              Load more pieces
            </Button>
          </div>
        )}
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="left"
          title="Filters"
          description="Refine the collection"
          className="flex flex-col"
        >
          <div className="border-b border-border px-6 py-5 pr-16">
            <p className="eyebrow text-oxblood">Refine</p>
            <h2 className="mt-1 font-display text-2xl text-ink">Filters</h2>
          </div>
          <div className="thin-scrollbar flex-1 overflow-y-auto px-6 py-6">
            <FilterPanel {...panelProps} />
          </div>
          <div className="border-t border-border px-6 py-4">
            <Button className="w-full" onClick={() => setOpen(false)}>
              Show {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
