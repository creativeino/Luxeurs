import type { Metadata } from "next";
import { OrderSuccess } from "@/components/checkout/order-success";

export const instant = false;

export const metadata: Metadata = {
  title: "Order confirmed",
  robots: { index: false },
};

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order } = await searchParams;
  return <OrderSuccess orderId={order ?? ""} />;
}
