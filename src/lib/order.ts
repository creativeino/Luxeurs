import type { CartItem } from "@/lib/store";
import type { PaymentMethod, ShippingMethod } from "@/lib/checkout-types";

export type Order = {
  id: string;
  createdAt: string;
  email: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
  notes?: string;
  shipping: ShippingMethod;
  payment: PaymentMethod;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
};

const key = (id: string) => `luxeurs-order:${id}`;

export function createOrderId(): string {
  const stamp = Date.now().toString().slice(-6);
  const rand = Math.floor(Math.random() * 90 + 10);
  return `LX-${stamp}${rand}`;
}

export function saveOrder(order: Order) {
  try {
    localStorage.setItem(key(order.id), JSON.stringify(order));
    sessionStorage.setItem("luxeurs-last-order", order.id);
  } catch {
    // storage may be unavailable — checkout still completes
  }
}

export function loadOrder(id: string): Order | null {
  try {
    const raw = localStorage.getItem(key(id));
    if (!raw) return null;
    return JSON.parse(raw) as Order;
  } catch {
    return null;
  }
}

export function lastOrderId(): string | null {
  try {
    return sessionStorage.getItem("luxeurs-last-order");
  } catch {
    return null;
  }
}
