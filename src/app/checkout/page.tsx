import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/checkout-view";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Secure checkout at Luxeurs.",
};

export default function CheckoutPage() {
  return <CheckoutView />;
}
