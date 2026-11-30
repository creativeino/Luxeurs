import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categoryTiles } from "@/lib/catalog";
import { collections } from "@/lib/collections";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const tiles = [
  {
    slug: "winters",
    label: "Winters",
    note: "Khaddar & herringbone",
    image: "/products/dia-khaddar-3pc/1.webp",
    className: "col-span-2 md:col-span-7",
    ratio: "aspect-[16/11] md:aspect-[16/10]",
    large: true,
  },
  {
    slug: "co-ord-sets",
    label: "Co-ord Sets",
    note: "The everyday edit",
    image: categoryTiles["co-ord-sets"],
    className: "col-span-2 md:col-span-5",
    ratio: "aspect-[16/11] md:aspect-[16/10]",
    large: true,
  },
  {
    slug: "luxe-pret-3pc",
    label: "3-Piece",
    note: "Luxe pret",
    image: categoryTiles["luxe-pret-3pc"],
    className: "col-span-1 md:col-span-3",
    ratio: "aspect-[3/4]",
    large: false,
  },
  {
    slug: "festive-wear",
    label: "Festive",
    note: "Raw silk & chiffon",
    image: categoryTiles["festive-wear"],
    className: "col-span-1 md:col-span-3",
    ratio: "aspect-[3/4]",
    large: false,
  },
  {
    slug: "kaftaan",
    label: "Kaftaan",
    note: "Fluid silhouettes",
    image: categoryTiles.kaftaan,
    className: "col-span-1 md:col-span-3",
    ratio: "aspect-[3/4]",
    large: false,
  },
  {
    slug: "orhni",
    label: "Orhni",
    note: "Stoles & dupattas",
    image: categoryTiles.orhni,
    className: "col-span-1 md:col-span-3",
    ratio: "aspect-[3/4]",
    large: false,
  },
];

export function CategoryGrid() {
  return (
    <section className="wrap py-16 md:py-24">
      <Reveal>
        <SectionHeading
          index="01"
          eyebrow="Shop by category"
          title="Six ways to dress for the season."
          href="/collections/pret-wear"
          linkLabel="All collections"
        />
      </Reveal>

      <div className="mt-9 grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
        {tiles.map((tile, i) => (
          <Reveal
            key={tile.slug}
            delay={i * 0.05}
            className={cn(tile.className)}
          >
            <Link
              href={`/collections/${tile.slug}`}
              className="group relative block overflow-hidden bg-cream"
            >
              <div className={cn("relative w-full", tile.ratio)}>
                {tile.image && (
                  <Image
                    src={tile.image}
                    alt={collections[tile.slug]?.title ?? tile.label}
                    fill
                    sizes={tile.large ? "(max-width: 768px) 100vw, 55vw" : "(max-width: 768px) 50vw, 25vw"}
                    className="object-cover object-top transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/5 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 md:inset-x-5 md:bottom-5">
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.26em] text-paper/65">{tile.note}</p>
                    <h3
                      className={cn(
                        "mt-1.5 font-display leading-none text-paper",
                        tile.large ? "text-[30px] md:text-[42px]" : "text-[24px] md:text-[28px]",
                      )}
                    >
                      {tile.label}
                    </h3>
                  </div>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-paper/45 text-paper transition-colors duration-300 group-hover:border-paper group-hover:bg-paper group-hover:text-ink md:size-10">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <Link
          href="/collections/handbags"
          className="group mt-4 grid overflow-hidden border border-border bg-cream md:grid-cols-[0.8fr_1.2fr]"
        >
          <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[220px]">
            {categoryTiles.handbags && (
              <Image
                src={categoryTiles.handbags}
                alt="Luxeurs handbag"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover object-center transition-transform duration-[1200ms] group-hover:scale-105"
              />
            )}
          </div>
          <div className="flex flex-col justify-center px-6 py-8 md:px-10">
            <p className="eyebrow text-oxblood">Accessories</p>
            <h3 className="mt-3 font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-tight text-ink">
              The petal bag, in four quiet colours.
            </h3>
            <p className="mt-3 max-w-md text-[13px] leading-relaxed text-stone">
              Structured, soft-edged and roomy enough for the day. Finished with our signature
              antique-gold hardware.
            </p>
            <span
              className={cn(
                "group/cta mt-5",
                buttonVariants({ variant: "dark", size: "sm" }),
              )}
            >
              Shop handbags
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>
      </Reveal>
    </section>
  );
}
