"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * Cinematic "video reel" slot. We render a CSS-only faux film frame that
 * would host an <video> in production — keeps the demo fully offline while
 * still selling the feel.
 */
export function VideoShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1.02, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["10%", "90%"]);

  return (
    <section ref={ref} className="relative mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-36">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="eyebrow">04 · The Reel</div>
          <h2 className="display-lg mt-3 max-w-[20ch] text-balance">
            A perfume shot like a <span className="italic-accent">film</span>.
          </h2>
        </div>
        <p className="max-w-[44ch] text-sm leading-relaxed text-fog">
          Directed by our in-house motion team. Filmed on 65mm, graded on a
          reference monitor, cut for the rhythm of the drydown.
        </p>
      </div>

      <motion.div
        style={{ scale, y }}
        className="relative aspect-video overflow-hidden rounded-[28px] border border-white/10 shadow-halo"
      >
        {/* Cinematic still */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=1900&q=80)",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.2), rgba(0,0,0,0.6) 80%), radial-gradient(600px 400px at 80% 20%, rgba(201,169,106,0.35), transparent 60%)",
          }}
        />

        {/* Film grain */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.25) 1px, transparent 1px)",
            backgroundSize: "3px 3px",
          }}
        />

        {/* HUD */}
        <div className="absolute inset-0 p-6 font-mono text-[10px] uppercase tracking-widest2 text-white/80 md:p-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="dot animate-pulse bg-red-500" />
              REC · 48FPS · 65MM
            </div>
            <div>SCENE 07 · TAKE 04</div>
          </div>
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between md:bottom-10 md:left-10 md:right-10">
            <div>
              <div className="font-display text-3xl normal-case tracking-normal text-white md:text-5xl">
                NOCTIS <span className="italic-accent">Rising</span>
              </div>
              <div className="mt-2">Directed by Atelier Luminite · 2026</div>
            </div>
            <PlayButton />
          </div>
        </div>

        {/* Timecode bar */}
        <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10">
          <motion.div
            style={{ width: progressWidth }}
            className="h-full bg-gradient-to-r from-aurum via-aurumHi to-plasma"
          />
        </div>
      </motion.div>
    </section>
  );
}

function PlayButton() {
  return (
    <button
      type="button"
      className="group relative inline-flex h-20 w-20 items-center justify-center rounded-full border border-white/40 bg-white/10 backdrop-blur-md transition hover:bg-white/20 md:h-24 md:w-24"
      aria-label="Play reel"
    >
      <span className="absolute inset-0 animate-pulseRing rounded-full border border-white/40" />
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" className="text-white">
        <path d="M8 5v14l11-7z" />
      </svg>
    </button>
  );
}
