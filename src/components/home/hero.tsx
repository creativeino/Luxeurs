"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const COLS = 10;
const ROWS = 7;

export function HomeHero({ images }: { images: string[] }) {
  const root = useRef<HTMLElement>(null);
  const image = images[0] ?? "/banners/banner-1.webp";

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-img", { scale: 1.2 }, { scale: 1, duration: 2.8, ease: "power2.out" });
      gsap.to(".px-cell", {
        opacity: 0,
        duration: 0.55,
        ease: "power2.inOut",
        stagger: { each: 0.03, from: "random" },
        delay: 0.15,
      });
      gsap.from(".hero-rail", { y: -18, opacity: 0, duration: 0.8, delay: 0.45 });
      gsap.from(".hero-line", {
        yPercent: 120,
        duration: 1.1,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.6,
      });
      gsap.from(".hero-sub", { y: 24, opacity: 0, duration: 0.8, delay: 1 });
      gsap.from(".hero-cta", { y: 24, opacity: 0, duration: 0.8, delay: 1.1 });
      gsap.from(".hero-bottom", { opacity: 0, duration: 0.9, delay: 1.25 });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative isolate flex h-[100svh] min-h-[660px] flex-col overflow-hidden bg-ink text-paper">
      <div className="hero-img absolute inset-0">
        <Image src={image} alt="Luxeurs Winter 26 campaign" fill priority sizes="100vw" className="object-cover object-[50%_26%]" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[5] grid"
        style={{
          gridTemplateColumns: `repeat(${COLS}, 1fr)`,
          gridTemplateRows: `repeat(${ROWS}, 1fr)`,
        }}
      >
        {Array.from({ length: COLS * ROWS }).map((_, i) => {
          const col = i % COLS;
          const row = Math.floor(i / COLS);
          return (
            <div
              key={i}
              className="px-cell"
              style={{
                backgroundImage: `url(${image})`,
                backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
                backgroundPosition: `${(col / (COLS - 1)) * 100}% ${(row / (ROWS - 1)) * 100}%`,
                filter: "blur(7px) brightness(0.7)",
                transform: "scale(1.02)",
              }}
            />
          );
        })}
      </div>
      <div className="pointer-events-none absolute inset-0 z-[6] bg-gradient-to-t from-ink via-ink/35 to-ink/10" />
      <div className="pointer-events-none absolute inset-0 z-[6] bg-gradient-to-r from-ink/70 via-ink/10 to-transparent" />
      <div className="relative z-10 flex h-full flex-col px-5 pb-6 pt-24 sm:px-8 lg:px-12 lg:pt-28 xl:px-16">
        <div className="hero-rail flex items-center justify-between gap-4 border-b border-paper/20 pb-4">
          <p className="eyebrow text-gold-soft">Winter &rsquo;26 — The new edit</p>
          <p className="hidden text-[9px] uppercase tracking-[0.26em] text-paper/55 sm:block">Karachi · Est. 2019</p>
        </div>

        <div className="mt-auto max-w-5xl pb-8">
          <h1 className="font-display text-[clamp(2.7rem,6.8vw,6.2rem)] leading-[0.88] text-paper">
            {["Winter,", "wrapped in", "quiet gold."].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <span className="hero-line block">
                  {i === 1 ? (
                    <>
                      <em className="italic text-gold-soft">wrapped</em> in
                    </>
                  ) : (
                    line
                  )}
                </span>
              </span>
            ))}
          </h1>
          <p className="hero-sub mt-6 max-w-xl text-[16px] leading-relaxed text-paper/80 md:text-[17px]">
            Hand-embroidered khaddar, co-ords and occasion wear for the season ahead. Cut in small
            runs, finished by hand in Karachi.
          </p>
          <div className="hero-cta mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-paper text-ink hover:bg-gold-soft hover:text-ink">
              <Link href="/collections/new-arrivals">
                Shop the drop <ArrowUpRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="light" size="lg">
              <Link href="/collections/festive-wear">Explore festive</Link>
            </Button>
          </div>
        </div>

        <div className="hero-bottom flex items-end justify-between gap-4 border-t border-paper/15 pt-4">
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-[8px] uppercase tracking-[0.2em] text-paper/55">
            <span>Free delivery over PKR 8,000</span>
            <span>14-day exchange</span>
            <span className="hidden sm:inline">Hand-finished in Karachi</span>
          </div>
          <span className="flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-paper/65">
            Scroll <ArrowDown className="size-3.5" />
          </span>
        </div>
      </div>
    </section>
  );
}
