"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/lib/catalog";
import type { CurrencyCode } from "@/lib/currency";

export type CartItem = {
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  compareAt: number | null;
  size: string;
  qty: number;
};

type CartState = {
  items: CartItem[];
  add: (product: Product, size: string, qty?: number) => void;
  remove: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (product, size, qty = 1) =>
        set((state) => {
          const key = `${product.slug}::${size}`;
          const existing = state.items.find((i) => i.key === key);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.key === key ? { ...i, qty: Math.min(i.qty + qty, 10) } : i,
              ),
            };
          }
          return {
            items: [
              ...state.items,
              {
                key,
                productId: product.id,
                slug: product.slug,
                name: product.name,
                image: product.images[0],
                price: product.price,
                compareAt: product.compareAt,
                size,
                qty: Math.min(qty, 10),
              },
            ],
          };
        }),
      remove: (key) => set((state) => ({ items: state.items.filter((i) => i.key !== key) })),
      setQty: (key, qty) =>
        set((state) => ({
          items:
            qty <= 0
              ? state.items.filter((i) => i.key !== key)
              : state.items.map((i) => (i.key === key ? { ...i, qty: Math.min(qty, 10) } : i)),
        })),
      clear: () => set({ items: [] }),
    }),
    { name: "luxeurs-cart", skipHydration: true },
  ),
);

export function cartCount(items: CartItem[]): number {
  return items.reduce((n, i) => n + i.qty, 0);
}

export function cartSubtotal(items: CartItem[]): number {
  return items.reduce((n, i) => n + i.price * i.qty, 0);
}

export function cartSavings(items: CartItem[]): number {
  return items.reduce((n, i) => n + (i.compareAt ? (i.compareAt - i.price) * i.qty : 0), 0);
}

type PrefsState = {
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
};

export const usePrefs = create<PrefsState>()(
  persist(
    (set) => ({
      currency: "PKR",
      setCurrency: (currency) => set({ currency }),
    }),
    { name: "luxeurs-prefs", skipHydration: true },
  ),
);

type UIState = {
  cartOpen: boolean;
  searchOpen: boolean;
  menuOpen: boolean;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setMenuOpen: (open: boolean) => void;
};

export const useUI = create<UIState>((set) => ({
  cartOpen: false,
  searchOpen: false,
  menuOpen: false,
  setCartOpen: (cartOpen) => set({ cartOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  setMenuOpen: (menuOpen) => set({ menuOpen }),
}));

type WishlistState = {
  slugs: string[];
  toggle: (slug: string) => void;
  has: (slug: string) => boolean;
};

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      slugs: [],
      toggle: (slug) =>
        set((state) => ({
          slugs: state.slugs.includes(slug)
            ? state.slugs.filter((s) => s !== slug)
            : [...state.slugs, slug],
        })),
      has: (slug) => get().slugs.includes(slug),
    }),
    { name: "luxeurs-wishlist", skipHydration: true },
  ),
);
