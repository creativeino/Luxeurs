import type { Metadata } from "next";
import { WishlistView } from "@/components/account/wishlist-view";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Pieces you've saved at Luxeurs.",
};

export default function WishlistPage() {
  return <WishlistView />;
}
