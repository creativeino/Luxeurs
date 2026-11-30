import raw from "@/data/catalog.json";

export type ColorOption = { name: string; hex: string };

export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  compareAt: number | null;
  rating: number;
  reviews: number;
  fabric: string;
  pieces: string;
  colors: ColorOption[];
  collections: string[];
  images: string[];
  description: string;
  sizes: string[];
  newArrival: boolean;
  bestSeller: boolean;
  designersChoice: boolean;
  lowStock: boolean;
};

export const products = raw.products as Product[];
export const banners = raw.banners as string[];
export const categoryTiles = raw.categoryTiles as Record<string, string | undefined>;

const bySlug = new Map(products.map((p) => [p.slug, p]));

export function getProduct(slug: string): Product | undefined {
  return bySlug.get(slug);
}

export function getProductsByCollection(collection: string): Product[] {
  if (collection === "all") return products;
  return products.filter((p) => p.collections.includes(collection));
}

export function getNewArrivals(limit = 10): Product[] {
  const flagged = products.filter((p) => p.newArrival);
  return flagged.slice(0, limit);
}

export function getBestSellers(limit = 8): Product[] {
  const flagged = products.filter((p) => p.bestSeller);
  return flagged.slice(0, limit);
}

export function getDesignersChoice(): Product[] {
  return products.filter((p) => p.designersChoice);
}

export function getSale(limit = 8): Product[] {
  return products.filter((p) => p.compareAt).slice(0, limit);
}

export function searchProducts(query: string, limit = 8): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);
  return products
    .map((p) => {
      const haystack = `${p.name} ${p.fabric} ${p.pieces} ${p.collections.join(" ")}`.toLowerCase();
      const score = terms.reduce((acc, t) => (haystack.includes(t) ? acc + 1 : acc), 0);
      return { p, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.p.name.localeCompare(b.p.name))
    .slice(0, limit)
    .map((r) => r.p);
}

export function relatedProducts(product: Product, limit = 4): Product[] {
  const scored = products
    .filter((p) => p.slug !== product.slug)
    .map((p) => {
      const shared = p.collections.filter((c) => product.collections.includes(c)).length;
      return { p, score: shared + (p.fabric === product.fabric ? 1 : 0) };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((r) => r.p);
}

export function discountPercent(product: Product): number | null {
  if (!product.compareAt) return null;
  return Math.round(((product.compareAt - product.price) / product.compareAt) * 100);
}

export function inStock(product: Product): boolean {
  return product.images.length > 0;
}

export const searchIndex = products.map((p) => ({
  slug: p.slug,
  name: p.name,
  price: p.price,
  compareAt: p.compareAt,
  image: p.images[0],
  fabric: p.fabric,
}));
