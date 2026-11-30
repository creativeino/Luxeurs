import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductInfo } from "@/components/product/product-info";
import { ProductGrid } from "@/components/product/product-grid";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { collections } from "@/lib/collections";
import { getProduct, products, relatedProducts } from "@/lib/catalog";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Piece not found" };
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.images[0] }],
    },
  };
}

export const instant = false;

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = relatedProducts(product, 4);
  const collection = collections[product.collections[0]] ?? collections["pret-wear"];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images.map((image) => `https://luxeurs.com${image}`),
    description: product.description,
    sku: product.id,
    brand: { "@type": "Brand", name: "Luxeurs" },
    material: product.fabric,
    offers: {
      "@type": "Offer",
      priceCurrency: "PKR",
      price: product.price,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      url: `https://luxeurs.com/products/${product.slug}`,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviews,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="wrap pt-5">
        <div className="flex items-center justify-between gap-4">
          <Breadcrumbs
            items={[
              { label: collection.title, href: `/collections/${collection.slug}` },
              { label: product.name },
            ]}
          />
          <Link
            href={`/collections/${collection.slug}`}
            className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-stone hover:text-ink"
          >
            <ArrowLeft className="size-3" /> Back
          </Link>
        </div>
      </div>

      <section className="wrap grid gap-9 pb-14 pt-6 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14 lg:pb-20">
        <ProductGallery product={product} />
        <ProductInfo product={product} />
      </section>

      {related.length > 0 && (
        <section className="border-t border-border bg-cream/30 py-16 md:py-20">
          <div className="wrap">
            <Reveal>
              <SectionHeading
                index="—"
                eyebrow="Complete the look"
                title="You may also like."
                href={`/collections/${collection.slug}`}
                linkLabel={`All ${collection.title}`}
              />
            </Reveal>
            <div className="mt-9">
              <ProductGrid products={related} />
            </div>
          </div>
        </section>
      )}
    </>
  );
}
