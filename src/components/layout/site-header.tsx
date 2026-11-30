"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search, ShoppingBag, User, Heart } from "lucide-react";
import { Wordmark } from "@/components/shared/wordmark";
import { CountryMenu } from "@/components/layout/country-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { navLinks } from "@/lib/collections";
import { cartCount, useCart, useUI, useWishlist } from "@/lib/store";
import { useHydrated } from "@/components/shared/price";
import { cn } from "@/lib/utils";

function IconButton({
  label,
  children,
  onClick,
  className,
}: {
  label: string;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "relative flex size-10 items-center justify-center text-ink transition-colors hover:text-oxblood focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood/30",
        className,
      )}
    >
      {children}
    </button>
  );
}

function BagButton({ count, onClick, light = false }: { count: number; onClick: () => void; light?: boolean }) {
  return (
    <IconButton
      label="Open bag"
      onClick={onClick}
      className={light ? "text-paper hover:text-gold-soft" : undefined}
    >
      <ShoppingBag className="size-[18px]" strokeWidth={1.4} />
      {count > 0 && (
        <span className="absolute right-0.5 top-0.5 flex size-[17px] items-center justify-center rounded-full bg-oxblood text-[8px] font-medium text-paper">
          {count}
        </span>
      )}
    </IconButton>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const items = useCart((s) => s.items);
  const hydrated = useHydrated();
  const count = hydrated ? cartCount(items) : 0;
  const wishlistCount = useWishlist((s) => s.slugs.length);
  const setCartOpen = useUI((s) => s.setCartOpen);
  const setSearchOpen = useUI((s) => s.setSearchOpen);
  const setMenuOpen = useUI((s) => s.setMenuOpen);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSearchOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const isHome = pathname === "/";
  const light = isHome && !scrolled;

  return (
    <header
      className={cn(
        "top-0 z-50 border-b transition-colors duration-300",
        isHome ? "fixed inset-x-0" : "sticky",
        light
          ? "border-transparent bg-gradient-to-b from-ink/55 via-ink/15 to-transparent"
          : "border-border bg-paper/95 backdrop-blur-md",
      )}
    >
      <div className="wrap flex h-[74px] items-center justify-between">
        {/* mobile: menu */}
        <div className="flex flex-1 items-center lg:hidden">
          <IconButton
            label="Open menu"
            onClick={() => setMenuOpen(true)}
            className={cn("-ml-2", light && "text-paper hover:text-gold-soft")}
          >
            <Menu className="size-5" strokeWidth={1.4} />
          </IconButton>
        </div>

        <Wordmark sub={null} className="hidden shrink-0 lg:flex" light={light} />

        <nav className="hidden items-center gap-7 lg:flex lg:flex-1 lg:justify-center" aria-label="Main">
          {navLinks.map((link) =>
            "children" in link && link.children ? (
              <DropdownMenu key={link.label}>
                <DropdownMenuTrigger asChild>
                  <button
                    className={cn(
                      "group relative inline-flex items-center gap-1 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:content-[''] hover:after:scale-x-100 focus-visible:outline-none",
                      light
                        ? "text-paper/85 hover:text-paper"
                        : isActive(link.href)
                          ? "text-oxblood"
                          : "text-ink",
                    )}
                  >
                    {link.label}
                    <ChevronDown className="size-3 opacity-50 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="center" className="w-60">
                  <DropdownMenuLabel>Pret-Wear</DropdownMenuLabel>
                  {link.children.map((child) => (
                    <DropdownMenuItem key={child.href} asChild>
                      <Link href={child.href}>{child.label}</Link>
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/collections/new-arrivals" className="text-oxblood">
                      New this week
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  "relative inline-block py-2 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:content-[''] hover:after:scale-x-100",
                  light
                    ? "text-paper/85 hover:text-paper"
                    : isActive(link.href) || ("sale" in link && link.sale)
                      ? "text-oxblood"
                      : "text-ink",
                )}
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-0.5 lg:flex">
          <CountryMenu className="mr-2" light={light} />
          <IconButton
            label="Search"
            onClick={() => setSearchOpen(true)}
            className={light ? "text-paper hover:text-gold-soft" : undefined}
          >
            <Search className="size-[18px]" strokeWidth={1.4} />
          </IconButton>
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className={cn(
              "relative hidden size-10 items-center justify-center transition-colors sm:flex",
              light ? "text-paper hover:text-gold-soft" : "text-ink hover:text-oxblood",
            )}
          >
            <Heart className="size-[18px]" strokeWidth={1.4} />
            {hydrated && wishlistCount > 0 && (
              <span className="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-ink text-[8px] text-paper">
                {wishlistCount}
              </span>
            )}
          </Link>
          <Link
            href="/account"
            aria-label="Account"
            className={cn(
              "flex size-10 items-center justify-center transition-colors",
              light ? "text-paper hover:text-gold-soft" : "text-ink hover:text-oxblood",
            )}
          >
            <User className="size-[18px]" strokeWidth={1.4} />
          </Link>
          <BagButton count={count} onClick={() => setCartOpen(true)} light={light} />
        </div>

        {/* mobile: centred wordmark */}
        <div className="flex items-center justify-center lg:hidden">
          <Wordmark sub={null} compact light={light} />
        </div>

        {/* mobile: search + bag */}
        <div className="flex flex-1 items-center justify-end lg:hidden">
          <BagButton count={count} onClick={() => setCartOpen(true)} light={light} />
        </div>
      </div>
    </header>
  );
}
