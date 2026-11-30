import type { Metadata } from "next";
import { CartView } from "@/components/cart/cart-view";

export const metadata: Metadata = {
  title: "Shopping bag",
  description: "Review the pieces in your Luxeurs bag before checkout.",
};

export default function CartPage() {
  return <CartView />;
}
