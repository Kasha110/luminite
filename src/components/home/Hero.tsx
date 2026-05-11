"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import type { Product } from "@/data/products";
import { IconArrowDown, IconArrowRight } from "@/components/ui/Icon";

const BottleStage = dynamic(
  () => import("@/components/three/BottleStage").then((m) => m.BottleStage),
  { ssr: false, loading: () => <StageFallback /> },
);

export function Hero({ product }: { product: Product }) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse-reactive light/parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 80, damping: 20, mass: 0.4 });
  const smy = useSpring(my, { stiffness: 80, damping: 20, mass: 0.4 });

  const rotateX = useTransform(smy, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smx, [-0.5, 0.5], [-8, 8]);
  const lightX = useTransform(smx, [-0.5, 0.5], ["0%", "100%"]);
  const lightY = useTransform(smy, [-0.5, 0.5], ["0%", "100%"]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mx.set((e.clientX - r.left) / r.width - 0.5);
      my.set((e.clientY - r.top) / r.height - 0.5);
    };
    const onLeave = () => {
      mx.set(0);
      my.set(0);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [mx, my]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100svh] w-full overflow-hidden pt-[calc(var(--nav-height)+12px)]"
    >
      {/* Background aurora + grid */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 600px at var(--lx,50%) var(--ly,40%), rgba(201,169,106,0.22), transparent 60%), radial-gradient(900px 700px at 80% 100%, rgba(191,140,255,0.18), transparent 60%)",
          ["--lx" as any]: lightX,
          ["--ly" as any]: lightY,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40 mask-fade-b"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-6 pb-12 md:grid-cols-12 md:px-10 md:pb-20">
        {/* Side meta */}
        <motion.aside
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="order-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest2 text-fog md:order-1 md:col-span-2 md:flex-col md:items-start md:justify-between md:gap-10"
        >
          <div>
            <div className="text-platinum">DROP 07</div>
            <div className="mt-1">CINEMATIC RELEASE</div>
          </div>
          <div className="hidden flex-col gap-3 md:flex">
            <span className="dot bg-aurum" />
            <span>RENDER · LIVE WEBGL</span>
            <span>FPS · 60</span>
            <span>ATELIER · ZRH</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="dot bg-neon animate-pulse" />
            <span>LIVE</span>
          </div>
        </motion.aside>

        {/* Left copy */}
        <div className="order-1 md:order-2 md:col-span-6 md:pt-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="chip mb-6"
          >
            <span className="dot bg-aurum" />
            {product.title} · {product.subtitle.split(" — ")[0]}
          </motion.div>

          <h1 className="display-hero">
            <RevealLine delay={0.05}>
              <span className="italic-accent">Scent,</span>
            </RevealLine>
            <RevealLine delay={0.15}>
              <span className="metallic-text">engineered</span>
            </RevealLine>
            <RevealLine delay={0.25}>
              <span>like hardware.</span>
            </RevealLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9 }}
            className="mt-8 max-w-[46ch] text-pretty text-base leading-relaxed text-fog md:text-lg"
          >
            {product.tagline} LUMINITE is a cinematic perfume atelier — editorial
            compositions, milled aluminium, and an architecture of light.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.9 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Link href={`/products/${product.handle}`} className="btn btn-primary">
              Discover {product.title}
              <IconArrowRight size={14} />
            </Link>
            <Link href="/ai" className="btn btn-ghost">
              Match my scent
            </Link>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 1 }}
            className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-white/5 pt-6 font-mono text-[11px] uppercase tracking-widest2 text-fog"
          >
            <div>
              <dt>Composition</dt>
              <dd className="mt-1 font-display text-lg normal-case tracking-normal text-platinum">
                {product.family}
              </dd>
            </div>
            <div>
              <dt>Concentration</dt>
              <dd className="mt-1 font-display text-lg normal-case tracking-normal text-platinum">
                Parfum 24%
              </dd>
            </div>
            <div>
              <dt>Profile</dt>
              <dd className="mt-1 font-display text-lg normal-case tracking-normal text-platinum">
                {product.mood[0]}
              </dd>
            </div>
          </motion.dl>
        </div>

        {/* 3D stage */}
        <motion.div
          style={{ rotateX, rotateY, transformPerspective: 1200 }}
          className="order-3 md:col-span-4"
        >
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[520px]">
            <div className="absolute inset-0 overflow-hidden rounded-[28px] border border-white/5 bg-gradient-to-b from-white/[0.02] to-transparent">
              <BottleStage accent={product.accentHex} spin={0.18} />

              {/* Corner readouts */}
              <div className="pointer-events-none absolute inset-0 p-5 font-mono text-[9px] uppercase tracking-widest2 text-fog">
                <div className="absolute left-5 top-5 flex items-center gap-2">
                  <span className="dot bg-aurum" /> REF · {product.handle.toUpperCase()}
                </div>
                <div className="absolute right-5 top-5">100 ML</div>
                <div className="absolute bottom-5 left-5">
                  LAT 47.37 · LNG 8.55
                </div>
                <div className="absolute bottom-5 right-5 text-platinum">
                  <span className="metallic-text">∞</span> edition 007
                </div>
                {/* Reticle */}
                <svg
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white/10"
                  width="240"
                  height="240"
                  viewBox="0 0 240 240"
                  fill="none"
                >
                  <circle cx="120" cy="120" r="90" stroke="currentColor" />
                  <circle cx="120" cy="120" r="50" stroke="currentColor" />
                  <path d="M120 0v240M0 120h240" stroke="currentColor" />
                </svg>
              </div>
            </div>

            {/* Orbit glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-10 -z-10 rounded-full opacity-70 blur-3xl"
              style={{
                background: `radial-gradient(closest-side, ${product.accentHex}33, transparent 70%)`,
              }}
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="pointer-events-none absolute inset-x-0 bottom-6 flex items-center justify-center"
      >
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest2 text-fog">
          <IconArrowDown size={14} />
          Scroll · the formula unfolds
        </div>
      </motion.div>
    </section>
  );
}

function RevealLine({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay }}
        className="block will-change-transform"
      >
        {children}
      </motion.span>
    </span>
  );
}

function StageFallback() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="h-40 w-40 animate-pulse rounded-3xl bg-gradient-to-br from-white/5 to-white/0" />
    </div>
  );
}
