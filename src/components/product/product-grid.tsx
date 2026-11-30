import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export function ProductGrid({
  products,
  className,
  priorityCount = 0,
  featured = true,
}: {
  products: Product[];
  className?: string;
  priorityCount?: number;
  featured?: boolean;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-12",
        className,
      )}
    >
      {products.map((product, i) => (
        <ProductCard key={product.slug} product={product} priority={i < priorityCount} featured={featured} />
      ))}
    </div>
  );
}
