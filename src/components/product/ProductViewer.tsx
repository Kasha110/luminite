"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Product, Hotspot } from "@/data/products";
import { cn } from "@/lib/cn";

const BottleStage = dynamic(
  () => import("@/components/three/BottleStage").then((m) => m.BottleStage),
  { ssr: false },
);

/**
 * Interactive 3D viewer for the PDP. Offers:
 * - Base / exploded / rotate modes
 * - Over-the-canvas hotspots with animated pulses
 */
export function ProductViewer({ product }: { product: Product }) {
  const [mode, setMode] = useState<"idle" | "exploded" | "rotate">("idle");
  const [active, setActive] = useState<Hotspot | null>(null);

  const explode = mode === "exploded" ? 1 : 0;
  const spin = mode === "rotate" ? 0.5 : 0.15;

  return (
    <div className="relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/5 bg-gradient-to-b from-white/[0.02] to-transparent">
        <BottleStage accent={product.accentHex} exploded={explode} spin={spin} />

        {/* HUD */}
        <div className="pointer-events-none absolute inset-0 p-5 font-mono text-[9px] uppercase tracking-widest2 text-fog md:p-6">
          <div className="absolute left-5 top-5 flex items-center gap-2 text-platinum md:left-6 md:top-6">
            <span className="dot bg-aurum" /> {product.title}
          </div>
          <div className="absolute right-5 top-5 md:right-6 md:top-6">
            3D · Interactive
          </div>
          <div className="absolute bottom-5 left-5 md:bottom-6 md:left-6">
            REF · {product.handle.toUpperCase()}
          </div>
          <div className="absolute bottom-5 right-5 md:bottom-6 md:right-6">
            {product.family}
          </div>
        </div>

        {/* Hotspots */}
        {product.hotspots.map((hs) => (
          <button
            key={hs.id}
            onClick={() => setActive(active?.id === hs.id ? null : hs)}
            style={{ left: `${hs.x * 100}%`, top: `${hs.y * 100}%` }}
            className="group absolute -translate-x-1/2 -translate-y-1/2"
            aria-label={hs.title}
          >
            <span className="relative block h-3 w-3">
              <span className="absolute inset-0 rounded-full bg-aurum" />
              <span className="absolute inset-0 animate-pulseRing rounded-full border border-aurum" />
            </span>
            <AnimatePresence>
              {active?.id === hs.id && (
                <motion.span
                  initial={{ opacity: 0, y: 4, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-5 top-5 w-[240px] -translate-y-1/2 rounded-xl border border-white/10 bg-obsidian/90 p-4 text-left shadow-halo backdrop-blur-lg"
                >
                  <span className="block font-display text-lg text-platinum">
                    {hs.title}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-fog">
                    {hs.description}
                  </span>
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        ))}
      </div>

      {/* Control bar */}
      <div className="mt-4 flex items-center justify-between">
        <div className="inline-flex rounded-full border border-white/10 bg-white/[0.02] p-1 font-mono text-[10px] uppercase tracking-widest2">
          {(["idle", "exploded", "rotate"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={cn(
                "rounded-full px-4 py-2 transition",
                mode === m
                  ? "bg-metallic-gold text-obsidian"
                  : "text-fog hover:text-platinum",
              )}
            >
              {m === "idle" ? "View" : m === "exploded" ? "Teardown" : "Orbit"}
            </button>
          ))}
        </div>
        <div className="font-mono text-[10px] uppercase tracking-widest2 text-fog">
          Tap hotspots for specs
        </div>
      </div>
    </div>
  );
}
