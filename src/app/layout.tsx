import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CartSheet } from "@/components/layout/cart-sheet";
import { SearchDialog } from "@/components/layout/search-dialog";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { searchIndex, getNewArrivals } from "@/lib/catalog";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://luxeurs.com"),
  title: {
    default: "Luxeurs — Embroidered Pret, Winter & Occasion Wear",
    template: "%s — Luxeurs",
  },
  description:
    "Hand-embroidered lawn, winter khaddar, co-ord sets and occasion wear. Premium quality, considered prices, delivered across Pakistan and worldwide.",
  openGraph: {
    title: "Luxeurs — Winter '26",
    description:
      "Hand-embroidered khaddar, co-ords and occasion wear. Cut in small runs, finished by hand in Karachi.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const trending = getNewArrivals(4).map((p) => ({
    slug: p.slug,
    name: p.name,
    price: p.price,
    compareAt: p.compareAt,
    image: p.images[0],
    fabric: p.fabric,
  }));

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${jost.variable}`}
    >
      <body className="min-h-svh">
        <Providers>
          <div className="flex min-h-svh flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
          <CartSheet />
          <SearchDialog index={searchIndex} trending={trending} />
          <MobileMenu />
        </Providers>
      </body>
    </html>
  );
}
