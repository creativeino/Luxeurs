import { Gem, RefreshCcw, Truck } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";

const values = [
  {
    icon: RefreshCcw,
    number: "01",
    title: "Easy exchange",
    body: "100% refund and exchange within 14 days, with no questions asked. If it isn't right, we'll make it right.",
  },
  {
    icon: Truck,
    number: "02",
    title: "Free & fast delivery",
    body: "Complimentary delivery across Pakistan on orders over PKR 8,000, dispatched within 48 hours.",
  },
  {
    icon: Gem,
    number: "03",
    title: "Considered quality",
    body: "Premium fabrics, hand-finished embroidery and fit-tested silhouettes — at prices that stay honest.",
  },
];

export function ValueProps() {
  return (
    <section className="border-y border-border bg-cream/45">
      <div className="wrap py-14 md:py-16">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-display text-[clamp(1.9rem,3vw,2.6rem)] text-ink">Why Luxeurs</h2>
            <p className="text-[10px] uppercase tracking-[0.2em] text-stone">
              The quiet details, guaranteed
            </p>
          </div>
        </Reveal>
        <div className="mt-9 grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-ink/10">
          {values.map((value, i) => (
            <Reveal
              key={value.title}
              delay={i * 0.08}
              className="md:px-8 md:first:pl-0 md:last:pr-0"
            >
              <div className="flex items-center justify-between md:block">
                <value.icon className="size-6 text-oxblood" strokeWidth={1.1} />
                <span className="text-[9px] tracking-[0.2em] text-stone/60 md:mt-5 md:block">
                  {value.number}
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl text-ink md:mt-2">{value.title}</h3>
              <p className="mt-2.5 max-w-sm text-[13px] leading-relaxed text-stone">{value.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
