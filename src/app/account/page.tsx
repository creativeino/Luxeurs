import type { Metadata } from "next";
import { AccountView } from "@/components/account/account-view";

export const metadata: Metadata = {
  title: "Account",
  description: "Sign in to your Luxeurs account.",
};

export default function AccountPage() {
  return <AccountView />;
}
