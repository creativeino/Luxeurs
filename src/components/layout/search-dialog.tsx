"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Price } from "@/components/shared/price";
import { useUI } from "@/lib/store";
import type { searchIndex } from "@/lib/catalog";

type SearchEntry = (typeof searchIndex)[number];

const popular = ["Khaddar", "Co-ord", "Kaftaan", "Stole", "Festive", "3PC"];

export function SearchDialog({
  index,
  trending,
}: {
  index: SearchEntry[];
  trending: SearchEntry[];
}) {
  const open = useUI((s) => s.searchOpen);
  const setOpen = useUI((s) => s.setSearchOpen);
  const [query, setQuery] = React.useState("");
  const router = useRouter();

  const q = query.trim().toLowerCase();
  const results = q
    ? index
        .filter((p) =>
          `${p.name} ${p.fabric} ${p.name.toLowerCase().includes("co-ord") ? "coord" : ""}`
            .toLowerCase()
            .includes(q),
        )
        .slice(0, 6)
    : trending;

  function go(slug: string) {
    setOpen(false);
    router.push(`/products/${slug}`);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) setQuery("");
        setOpen(next);
      }}
    >
      <DialogContent
        showClose={false}
        className="top-[10vh] max-w-3xl translate-y-0 overflow-hidden p-0"
      >
        <DialogTitle className="sr-only">Search the collection</DialogTitle>
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <Search className="size-4 shrink-0 text-stone" strokeWidth={1.5} />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pieces, fabrics, collections…"
            className="h-8 w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-stone/60"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="shrink-0 border border-border px-2 py-1 text-[9px] uppercase tracking-[0.14em] text-stone hover:text-ink"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto">
          {!q && (
            <div className="border-b border-border/70 px-5 py-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[9px] uppercase tracking-[0.2em] text-stone">Popular</span>
                {popular.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="border border-border px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] text-ink/80 transition-colors hover:border-ink hover:text-oxblood"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.length === 0 ? (
            <div className="px-5 py-14 text-center">
              <p className="font-display text-2xl text-ink">Nothing found for “{query}”.</p>
              <p className="mt-2 text-sm text-stone">
                Try a fabric like khaddar, or a collection like festive wear.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-border/60">
              {results.map((item) => (
                <li key={item.slug}>
                  <button
                    type="button"
                    onClick={() => go(item.slug)}
                    className="flex w-full items-center gap-4 px-5 py-3.5 text-left transition-colors hover:bg-cream/70"
                  >
                    <span className="relative aspect-[4/5] w-12 shrink-0 overflow-hidden bg-cream">
                      <Image src={item.image} alt="" fill sizes="48px" className="object-cover" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] text-ink">{item.name}</span>
                      <span className="mt-0.5 block text-[10px] uppercase tracking-[0.14em] text-stone">
                        {item.fabric}
                      </span>
                    </span>
                    <Price amount={item.price} className="text-[12px] text-ink" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-border px-5 py-3">
          <span className="text-[9px] uppercase tracking-[0.16em] text-stone">
            {results.length} {results.length === 1 ? "piece" : "pieces"}
          </span>
          <Link
            href={q ? `/search?q=${encodeURIComponent(query)}` : "/collections/new-arrivals"}
            onClick={() => setOpen(false)}
            className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-ink hover:text-oxblood"
          >
            View all results
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </DialogContent>
    </Dialog>
  );
}
