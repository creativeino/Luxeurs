import Link from "next/link";
import { Search } from "lucide-react";
import { CollectionToolbar } from "@/components/product/collection-toolbar";
import { buttonVariants } from "@/components/ui/button";
import { getNewArrivals, searchProducts } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export const instant = false;

export const metadata = { title: "Search" };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const results = q.trim() ? searchProducts(q, 60) : getNewArrivals(8);
  return (
    <section className="wrap py-10 md:py-14">
      <p className="eyebrow text-oxblood">Search</p>
      <h1 className="mt-2 font-display text-[clamp(2.4rem,5vw,4rem)] text-ink">
        {q ? `Results for “${q}”` : "The collection"}
      </h1>
      <form action="/search" className="mt-6 flex max-w-xl items-center gap-3 border-b border-ink/20 pb-2">
        <input
          name="q"
          defaultValue={q}
          placeholder="Search pieces, fabrics, collections…"
          className="h-10 flex-1 bg-transparent text-sm outline-none placeholder:text-stone/60"
        />
        <button type="submit" className={buttonVariants({ variant: "primary", size: "sm" })}>
          <Search className="size-3.5" /> Search
        </button>
      </form>
      {results.length ? (
        <div className="mt-10"><CollectionToolbar products={results} /></div>
      ) : (
        <div className="py-16">
          <p className="text-sm text-stone">Nothing found. Try “khaddar”, “co-ord” or “kaftaan”.</p>
          <Link href="/collections/new-arrivals" className={cn(buttonVariants({ size: "sm" }), "mt-5")}>
            Browse new arrivals
          </Link>
        </div>
      )}
    </section>
  );
}
