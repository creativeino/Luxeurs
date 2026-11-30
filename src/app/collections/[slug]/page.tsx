import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Reveal, RevealImage } from "@/components/shared/reveal";
import { CollectionToolbar } from "@/components/product/collection-toolbar";
import { collections } from "@/lib/collections";
import { getProductsByCollection } from "@/lib/catalog";

export function generateStaticParams() {
  return Object.keys(collections).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = collections[slug];
  if (!collection) return { title: "Collection not found" };
  return {
    title: collection.title,
    description: collection.description,
  };
}

export const instant = false;

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = collections[slug];
  if (!collection) notFound();

  const products = getProductsByCollection(slug);

  return (
    <>
      <section className="border-b border-border/70">
        <div className="wrap pt-5">
          <Breadcrumbs items={[{ label: collection.title }]} />
        </div>
        <div className="wrap grid gap-8 pb-10 pt-6 md:grid-cols-[1.15fr_0.85fr] md:items-center md:pb-12 md:pt-8">
          <Reveal>
            <p className="eyebrow text-oxblood">{collection.eyebrow}</p>
            <h1 className="mt-3 text-[clamp(2.8rem,7vw,6rem)] leading-[0.9] text-ink">
              {collection.title}
            </h1>
            <p className="mt-5 max-w-lg text-[13.5px] leading-relaxed text-stone">
              {collection.description}
            </p>
            <p className="mt-5 text-[10px] uppercase tracking-[0.2em] text-stone/80">
              {products.length} {products.length === 1 ? "piece" : "pieces"} · Ready to ship
            </p>
          </Reveal>

          {collection.image && (
            <RevealImage className="relative hidden md:block">
              <div className="relative aspect-[16/11] overflow-hidden bg-cream">
                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 40vw, 35vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/20 to-transparent" />
              </div>
              <div className="absolute -bottom-3 -left-3 hidden bg-paper px-4 py-3 lg:block">
                <p className="font-display text-2xl leading-none text-ink">Winter &rsquo;26</p>
                <p className="mt-1 text-[7px] uppercase tracking-[0.24em] text-stone">
                  The considered wardrobe
                </p>
              </div>
            </RevealImage>
          )}
        </div>
      </section>

      <section className="wrap py-8 md:py-10">
        <CollectionToolbar products={products} />
      </section>
    </>
  );
}
