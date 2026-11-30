import { HomeHero } from "@/components/home/hero";
import { EditorialMarquee } from "@/components/home/editorial-marquee";
import { CategoryGrid } from "@/components/home/category-grid";
import { DesignersChoice } from "@/components/home/designers-choice";
import { FilmSection } from "@/components/home/film-section";
import { ValueProps } from "@/components/home/value-props";
import { AboutBand } from "@/components/home/about-band";
import { ProductCarousel } from "@/components/product/product-carousel";
import { ProductGrid } from "@/components/product/product-grid";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { banners, categoryTiles, getBestSellers, getDesignersChoice, getNewArrivals } from "@/lib/catalog";

export default function HomePage() {
  const newArrivals = getNewArrivals(12);
  const bestSellers = getBestSellers(8);
  const designersChoice = getDesignersChoice();

  return (
    <>
      <HomeHero images={banners} />
      <EditorialMarquee />
      <CategoryGrid />

      <section className="wrap pb-16 pt-2 md:pb-24">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="New arrivals"
            title="Freshly cut for the season."
            description="The first delivery of Winter '26 — warm khaddar co-ords, embroidered lawn and the pieces moving fastest."
            href="/collections/new-arrivals"
          />
        </Reveal>
        <div className="mt-2">
          <ProductCarousel products={newArrivals} />
        </div>
      </section>

      <DesignersChoice products={designersChoice} />

      <section className="border-y border-border bg-cream/40 py-16 md:py-24">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              index="04"
              eyebrow="Best sellers"
              title="The pieces everyone asks about."
              description="Restocked and ready — the quiet workhorses of the wardrobe, from lawn two-pieces to formal raw silk."
              href="/collections/pret-wear"
              linkLabel="Shop all"
            />
          </Reveal>
          <div className="mt-10">
            <ProductGrid products={bestSellers} />
          </div>
        </div>
      </section>

      <FilmSection poster={categoryTiles["festive-wear"] ?? banners[0]} />
      <ValueProps />
      <AboutBand />
    </>
  );
}
