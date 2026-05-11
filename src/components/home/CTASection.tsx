"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { IconArrowRight, IconSpark } from "@/components/ui/Icon";

export function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const smx = useSpring(mx, { stiffness: 60, damping: 20 });
  const smy = useSpring(my, { stiffness: 60, damping: 20 });
  const gx = useTransform(smx, (v) => `${v * 100}%`);
  const gy = useTransform(smy, (v) => `${v * 100}%`);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mx.set((e.clientX - r.left) / r.width);
      my.set((e.clientY - r.top) / r.height);
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, [mx, my]);

  return (
    <section className="relative mx-auto max-w-[1440px] px-6 py-28 md:px-10 md:py-40">
      <div
        ref={ref}
        className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-b from-graphite to-obsidian p-10 md:p-20"
      >
        {/* Dynamic lighting */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(600px 400px at var(--cx) var(--cy), rgba(201,169,106,0.30), transparent 60%), radial-gradient(600px 400px at calc(100% - var(--cx)) calc(100% - var(--cy)), rgba(191,140,255,0.25), transparent 60%)",
            ["--cx" as any]: gx,
            ["--cy" as any]: gy,
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
            maskImage:
              "radial-gradient(70% 70% at 50% 50%, #000, transparent 80%)",
          }}
        />

        <div className="relative grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="chip">
              <IconSpark size={12} /> AI CONCIERGE · BETA
            </div>
            <h2 className="display-hero mt-6">
              <span className="metallic-text">Find your</span>
              <br />
              <span className="italic-accent">signature.</span>
            </h2>
            <p className="mt-6 max-w-[46ch] text-pretty text-base leading-relaxed text-fog md:text-lg">
              Tell our concierge how you want to feel. It composes a shortlist
              of three perfumes tuned to your mood, climate, and the way you
              move through a day.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/ai" className="btn btn-primary">
                Start the session
                <IconArrowRight size={14} />
              </Link>
              <Link href="/collections/signature" className="btn btn-ghost">
                Browse the collection
              </Link>
            </div>
          </div>

          <div className="md:col-span-5">
            <GlassPanel />
          </div>
        </div>
      </div>
    </section>
  );
}

function GlassPanel() {
  return (
    <div className="glass relative h-full overflow-hidden rounded-3xl p-6">
      <div className="font-mono text-[10px] uppercase tracking-widest2 text-fog">
        Concierge · session 0824
      </div>
      <div className="mt-4 space-y-4 text-sm leading-relaxed text-platinum">
        <ChatBubble role="concierge">
          Describe today in three words.
        </ChatBubble>
        <ChatBubble role="user">
          Cold. Analog. Unhurried.
        </ChatBubble>
        <ChatBubble role="concierge">
          Composing…
        </ChatBubble>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
        >
          <div className="metallic-text font-display text-2xl">
            AETHER 02 · ORION 04 · NOCTIS 01
          </div>
          <div className="mt-2 font-mono text-[10px] uppercase tracking-widest2 text-fog">
            Match score 96% · 94% · 91%
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function ChatBubble({
  role,
  children,
}: {
  role: "user" | "concierge";
  children: React.ReactNode;
}) {
  return (
    <div
      className={`flex ${role === "user" ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${
          role === "user"
            ? "bg-metallic-gold text-obsidian"
            : "border border-white/10 bg-white/[0.02] text-platinum"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
