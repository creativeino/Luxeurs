"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function FilmSection({ poster }: { poster: string }) {
  const ref = React.useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = React.useState(true);
  const [playing, setPlaying] = React.useState(true);
  const [progress, setProgress] = React.useState(0);

  function toggleSound() {
    const video = ref.current;
    if (!video) return;
    video.muted = !muted;
    setMuted(!muted);
    if (video.paused) {
      void video.play();
      setPlaying(true);
    }
  }

  function togglePlay() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return (
    <section className="relative h-[78svh] min-h-[480px] overflow-hidden bg-ink text-paper md:h-[82svh] md:min-h-[560px]">
      <video
        ref={ref}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          setProgress(v.duration ? (v.currentTime / v.duration) * 100 : 0);
        }}
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/video/atelier.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-ink/25" />

      <div aria-hidden className="pointer-events-none absolute inset-4 z-[7] md:inset-6">
        <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-paper/30" />
        <span className="absolute right-0 top-0 h-5 w-5 border-r border-t border-paper/30" />
        <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-paper/30" />
        <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-paper/30" />
      </div>

      <div className="wrap relative flex h-full flex-col justify-between py-9 md:py-12">
        <div className="flex items-start justify-between gap-4">
          <p className="eyebrow text-paper/70">In motion · Winter &rsquo;26</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pause film" : "Play film"}
              className="flex size-9 items-center justify-center border border-paper/30 text-paper/80 backdrop-blur-sm transition-colors hover:bg-paper hover:text-ink"
            >
              {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
            </button>
            <button
              type="button"
              onClick={toggleSound}
              className="flex h-9 items-center gap-2 border border-paper/30 px-3 text-[9px] uppercase tracking-[0.18em] text-paper/80 backdrop-blur-sm transition-colors hover:bg-paper hover:text-ink"
            >
              {muted ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
              {muted ? "Sound on" : "Sound off"}
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <h2 className="max-w-3xl font-display text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.9]">
              The winter film.
            </h2>
            <p className="mt-3 max-w-md text-[13px] leading-relaxed text-paper/65">
              A quiet morning in Karachi, shot on 35mm. Warm khaddar, gold thread and the pieces
              we&rsquo;ll be wearing all season.
            </p>
          </div>
          <Button asChild variant="light" size="sm" className="group">
            <Link href="/collections/new-arrivals">
              Shop the looks
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 h-[2px] bg-paper/15">
        <div
          className="h-full bg-gold-soft transition-[width] duration-150 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>
    </section>
  );
}
