import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/info/contact-form";
import { TrackOrderForm } from "@/components/info/track-order-form";
import { buttonVariants } from "@/components/ui/button";
import { infoPages } from "@/lib/content";

export function generateStaticParams() {
  return Object.keys(infoPages).map((slug) => ({ slug }));
}

export const instant = false;

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = infoPages[slug];
  if (!page) notFound();
  return (
    <section className="wrap max-w-3xl py-12">
      <p className="eyebrow text-oxblood">{page.eyebrow}</p>
      <h1 className="mt-3 font-display text-5xl text-ink">{page.title}</h1>
      <p className="mt-4 text-sm text-stone">{page.intro}</p>
      {page.kind === "contact" && (
        <div className="mt-8">
          <ContactForm />
        </div>
      )}
      {page.kind === "track" && (
        <div className="mt-8">
          <TrackOrderForm />
        </div>
      )}
      {page.sections.map((s) => (
        <div key={s.heading} className="mt-8 border-t border-border pt-6">
          <h2 className="font-display text-2xl text-ink">{s.heading}</h2>
          {s.body?.map((p) => (
            <p key={p} className="mt-3 text-sm leading-relaxed text-stone">{p}</p>
          ))}
          {s.list && (
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-stone">
              {s.list.map((i) => <li key={i}>{i}</li>)}
            </ul>
          )}
        </div>
      ))}
      {page.kind !== "contact" && page.kind !== "track" && (
        <div className="mt-10 flex flex-wrap gap-3 border-t border-border pt-8">
          <Link href="/collections/new-arrivals" className={buttonVariants({ size: "sm" })}>
            Shop new arrivals
          </Link>
          <Link
            href="/pages/contact"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Contact us
          </Link>
        </div>
      )}
    </section>
  );
}
