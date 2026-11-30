import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaInstagram, FaFacebookF, FaWhatsapp, FaPinterestP, FaCcVisa, FaCcMastercard, FaCcAmex, FaCcDiscover, FaCcDinersClub } from "react-icons/fa6";
import { Wordmark } from "@/components/shared/wordmark";
import { NewsletterForm } from "@/components/shared/newsletter-form";
import { CountryMenu } from "@/components/layout/country-menu";
import { footerLinks, site } from "@/lib/collections";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-[9px] uppercase tracking-[0.26em] text-paper/45">{title}</h3>
      <ul className="mt-5 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group inline-flex items-center gap-1.5 text-[12px] text-paper/70 transition-colors hover:text-paper"
            >
              {link.label}
              <ArrowUpRight className="size-3 opacity-0 transition-opacity group-hover:opacity-60" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="border-b border-paper/10">
        <div className="wrap grid gap-10 py-14 md:grid-cols-[1.1fr_0.9fr] md:items-end md:py-16">
          <div>
            <p className="eyebrow text-gold-soft">Letters from the atelier</p>
            <h2 className="mt-4 max-w-xl font-display text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[0.98]">
              Be first to know what we make next.
            </h2>
          </div>
          <NewsletterForm variant="dark" />
        </div>
      </div>

      <div className="wrap grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Wordmark light sub="Karachi · Est. 2019" className="items-start" />
          <p className="mt-6 max-w-xs text-[13px] leading-relaxed text-paper/55">
            A clothing solution with premium quality &amp; affordability. Embroidered pret, winter
            weights and occasion wear — made thoughtfully in Karachi.
          </p>
          <div className="mt-6 flex items-center gap-2">
            {[
              { href: site.instagram, label: "Instagram", Icon: FaInstagram },
              { href: site.facebook, label: "Facebook", Icon: FaFacebookF },
              { href: site.phoneHref, label: "WhatsApp", Icon: FaWhatsapp },
              { href: site.instagram, label: "Pinterest", Icon: FaPinterestP },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex size-9 items-center justify-center border border-paper/15 text-paper/65 transition-colors hover:border-paper/50 hover:text-paper"
              >
                <Icon className="size-3.5" />
              </a>
            ))}
          </div>
          <div className="mt-6 space-y-1.5 text-[11px] leading-relaxed text-paper/45">
            <p>{site.email}</p>
            <p>{site.whatsapp}</p>
            <p className="max-w-xs pt-2">{site.addressPK}</p>
          </div>
        </div>

        <FooterColumn title="Shop" links={footerLinks.shop} />
        <FooterColumn title="More info" links={footerLinks.help} />
        <FooterColumn title="Policies" links={footerLinks.policies} />
      </div>

      <div className="wrap flex flex-wrap items-center justify-between gap-5 border-t border-paper/10 py-6">
        <p className="text-[10px] tracking-[0.06em] text-paper/35">
          © 2026 Luxeurs. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <CountryMenu light />
          <div className="flex items-center gap-2 text-paper/40">
            <FaCcVisa className="size-6" />
            <FaCcMastercard className="size-6" />
            <FaCcAmex className="size-6" />
            <FaCcDiscover className="size-6" />
            <FaCcDinersClub className="size-6" />
          </div>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none select-none overflow-hidden">
        <p className="translate-y-[18%] whitespace-nowrap text-center font-display text-[19vw] uppercase leading-[0.72] tracking-[0.08em] text-paper/[0.045]">
          Luxeurs
        </p>
      </div>
    </footer>
  );
}
