import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal, RevealImage } from "@/components/shared/reveal";
import { StatCounter } from "@/components/shared/stat-counter";
import { buttonVariants } from "@/components/ui/button";
import { banners } from "@/lib/catalog";
import { cn } from "@/lib/utils";

const stats = [
  { value: "2019", label: "Founded in Karachi" },
  { value: "40k+", label: "Pieces delivered" },
  { value: "100%", label: "Hand-finished" },
];

export function AboutBand() {
  return (
    <section className="wrap py-16 md:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <RevealImage className="relative">
          <div className="relative aspect-[4/5] overflow-hidden bg-cream">
            <Image
              src={banners[1] ?? banners[0]}
              alt="Luxeurs studio, Karachi"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-top"
            />
          </div>
          <div className="absolute -bottom-4 -right-4 hidden border border-border bg-paper px-5 py-4 sm:block">
            <p className="font-display text-3xl leading-none text-oxblood">Est. 2019</p>
            <p className="mt-1 text-[8px] uppercase tracking-[0.22em] text-stone">Korangi, Karachi</p>
          </div>
        </RevealImage>

        <div>
          <Reveal>
            <SectionHeading
              index="06"
              eyebrow="The house"
              title="A clothing solution with premium quality & affordability."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-6 max-w-xl space-y-4 text-[13.5px] leading-relaxed text-stone">
              <p>
                Luxeurs began with a simple frustration: occasion-worthy clothing that felt
                considered, without the occasion-worthy price. We work with a small studio in Korangi,
                cutting in limited runs and finishing every piece by hand.
              </p>
              <p>
                Our embroideries are drawn in-house, our khaddar is woven for weight and warmth, and
                every co-ord is fit-tested until it moves the way we want it to. Nothing leaves the
                studio unless we would wear it ourselves.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-8 grid grid-cols-3 divide-x divide-ink/10 border-y border-ink/10 py-5">
              {stats.map((stat) => (
                <StatCounter key={stat.label} value={stat.value} label={stat.label} />
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <Link
              href="/pages/about"
              className={cn("group mt-7", buttonVariants({ variant: "outline", size: "sm" }))}
            >
              Read our story
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
