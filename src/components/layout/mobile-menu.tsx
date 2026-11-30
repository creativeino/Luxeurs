"use client";

import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { CountryMenu } from "@/components/layout/country-menu";
import { Wordmark } from "@/components/shared/wordmark";
import { buttonVariants } from "@/components/ui/button";
import { footerLinks, navLinks, site } from "@/lib/collections";
import { useUI } from "@/lib/store";
import { cn } from "@/lib/utils";

export function MobileMenu() {
  const open = useUI((s) => s.menuOpen);
  const setOpen = useUI((s) => s.setMenuOpen);
  const setSearchOpen = useUI((s) => s.setSearchOpen);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="left" title="Menu" className="flex flex-col">
        <div className="flex items-center justify-between border-b border-border px-6 py-5 pr-16">
          <Wordmark sub={null} />
          <span className="text-[9px] uppercase tracking-[0.2em] text-stone">Menu</span>
        </div>

        <div className="thin-scrollbar flex-1 overflow-y-auto px-6 py-6">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              setSearchOpen(true);
            }}
            className="mb-6 flex w-full items-center gap-3 border border-border px-4 py-3 text-left text-[11px] uppercase tracking-[0.16em] text-stone"
          >
            <Search className="size-4" /> Search the collection
          </button>

          <nav aria-label="Mobile">
            <ul className="space-y-0">
              {navLinks.map((link) => (
                <li key={link.label} className="border-b border-border/70">
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 font-display text-[26px] leading-none text-ink"
                  >
                    {link.label}
                    <ArrowUpRight className="size-4 text-stone" />
                  </Link>
                  {"children" in link && link.children && (
                    <ul className="pb-3 pl-4">
                      {link.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={() => setOpen(false)}
                            className="block py-1.5 text-[11px] uppercase tracking-[0.14em] text-stone hover:text-oxblood"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-2">
            {footerLinks.help.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-1 text-[11px] text-stone hover:text-oxblood"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-8 border-t border-border pt-6">
            <CountryMenu />
            <p className="mt-4 text-[11px] leading-relaxed text-stone">
              {site.email}
              <br />
              {site.whatsapp}
            </p>
          </div>
        </div>

        <div className="border-t border-border bg-cream/50 px-6 py-4">
          <Link
            href="/collections/new-arrivals"
            onClick={() => setOpen(false)}
            className={cn("w-full justify-between", buttonVariants({ variant: "primary" }))}
          >
            Shop Winter &rsquo;26 <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
