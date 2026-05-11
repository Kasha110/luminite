"use client";

import dynamic from "next/dynamic";
import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  MotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { Product } from "@/data/products";

const BottleStage = dynamic(
  () => import("@/components/three/BottleStage").then((m) => m.BottleStage),
  { ssr: false },
);

type Props = { product: Product };

export function Storytelling({ product }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  const explode = useTransform(smooth, [0.2, 0.55, 0.85], [0, 1, 0.35]);
  const rot = useTransform(smooth, [0, 1], [0.1, 0.4]);

  return (
    <section
      ref={ref}
      className="relative mx-auto max-w-[1440px] px-6 py-32 md:px-10 md:py-48"
    >
      <header className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="eyebrow">02 · Architecture</div>
          <h2 className="display-lg mt-3 max-w-[16ch] text-balance">
            Every layer <span className="italic-accent">engineered</span> to
            hold a note.
          </h2>
        </div>
        <p className="max-w-[44ch] text-sm leading-relaxed text-fog md:text-base">
          {product.title} is assembled from four precision components. Scroll
          through the atelier teardown to see how light, mass, and formula
          cooperate.
        </p>
      </header>

      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <div className="sticky top-[calc(var(--nav-height)+24px)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/5 bg-gradient-to-b from-white/[0.02] to-transparent">
              <MotionBottle
                accent={product.accentHex}
                explode={explode}
                rot={rot}
              />

              <div className="pointer-events-none absolute inset-0 p-6 font-mono text-[9px] uppercase tracking-widest2 text-fog">
                <div className="absolute left-6 top-6 flex items-center gap-2 text-platinum">
                  <span className="dot bg-aurum" /> Teardown · Live
                </div>
                <div className="absolute right-6 top-6">{product.family}</div>
                <div className="absolute bottom-6 left-6">4 modules</div>
                <div className="absolute bottom-6 right-6">
                  ∑ {product.variants[0].size}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-20 md:col-span-5">
          {(product.hotspots.length > 0
            ? product.hotspots.map((h) => ({
                title: h.title,
                body: h.description,
              }))
            : defaultSteps
          ).map((s, i) => (
            <StoryStep key={s.title} index={i + 1} title={s.title} body={s.body} />
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Bridges framer-motion values to r3f props by reading the motion values on
 * rAF and re-rendering the BottleStage. Keeps the 3D scene in sync with scroll
 * without placing <Canvas> inside a motion.div transform.
 */
function MotionBottle({
  accent,
  explode,
  rot,
}: {
  accent: string;
  explode: MotionValue<number>;
  rot: MotionValue<number>;
}) {
  const [explodeVal, setExplodeVal] = useState(0);
  const [rotVal, setRotVal] = useState(0.2);

  useEffect(() => {
    const u1 = explode.on("change", setExplodeVal);
    const u2 = rot.on("change", setRotVal);
    return () => {
      u1();
      u2();
    };
  }, [explode, rot]);

  return <BottleStage accent={accent} exploded={explodeVal} spin={rotVal} />;
}

function StoryStep({
  index,
  title,
  body,
}: {
  index: number;
  title: string;
  body: string;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20% 0px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="card-bevel relative rounded-2xl p-7"
    >
      <div className="flex items-baseline justify-between">
        <div className="font-mono text-[11px] uppercase tracking-widest2 text-fog">
          Module {String(index).padStart(2, "0")}
        </div>
        <div className="mx-6 h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="metallic-text font-display text-lg">0{index}</div>
      </div>
      <h3 className="display-md mt-5">{title}</h3>
      <p className="mt-4 text-sm leading-relaxed text-fog">{body}</p>
    </motion.article>
  );
}

const defaultSteps = [
  {
    title: "Milled Cap",
    body: "Solid aluminium, diamond-turned, rebalanced for resonance in hand.",
  },
  {
    title: "Sensor Collar",
    body: "Haptic ring communicates remaining formula — volume by touch, not sight.",
  },
  {
    title: "Obsidian Glass",
    body: "Twice-tempered, vapor-deposited with a prismatic film that catches light.",
  },
  {
    title: "Anchor Base",
    body: "Counterweighted to 2g tolerance. The bottle lands with intent.",
  },
];
