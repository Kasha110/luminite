"use client";

import { motion } from "framer-motion";
import {
  IconDroplet,
  IconFlask,
  IconOrbit,
  IconShield,
  IconSpark,
} from "@/components/ui/Icon";

type Feature = {
  title: string;
  body: string;
  icon: React.ReactNode;
  metric?: string;
  tag?: string;
};

const features: Feature[] = [
  {
    title: "24% parfum concentration",
    body: "Formulas carry up to 8× the pigment of a standard EDT. Trails linger through the night.",
    icon: <IconFlask size={20} />,
    metric: "24%",
    tag: "Formulation",
  },
  {
    title: "Refillable by design",
    body: "Milled cap + threaded collar release the inner vessel. One bottle, many years.",
    icon: <IconShield size={20} />,
    metric: "∞",
    tag: "Circular",
  },
  {
    title: "Cold-distilled ingredients",
    body: "We cold-distill to preserve volatile top notes others burn away.",
    icon: <IconDroplet size={20} />,
    metric: "−4°C",
    tag: "Process",
  },
  {
    title: "Atelier-numbered edition",
    body: "Each bottle is laser-etched with its composition and release number.",
    icon: <IconOrbit size={20} />,
    metric: "007",
    tag: "Edition",
  },
  {
    title: "Haptic volume sensor",
    body: "The collar communicates remaining formula through fine haptic pulses.",
    icon: <IconSpark size={20} />,
    metric: "50ms",
    tag: "Hardware",
  },
  {
    title: "Carbon-neutral shipping",
    body: "Every courier is offset through direct carbon-capture partnerships.",
    icon: <IconShield size={20} />,
    metric: "0 kg",
    tag: "Planet",
  },
];

export function Features() {
  return (
    <section className="relative mx-auto max-w-[1440px] px-6 py-32 md:px-10 md:py-48">
      <header className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="eyebrow">03 · Specifications</div>
          <h2 className="display-lg mt-3 max-w-[18ch] text-balance">
            Specifications you can <span className="italic-accent">feel</span>.
          </h2>
        </div>
        <p className="max-w-[46ch] text-sm leading-relaxed text-fog md:text-base">
          Treat perfume like hardware and these numbers start to matter.
          Precision ingredients, precision assembly, precision shipment.
        </p>
      </header>

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {features.map((f, i) => (
          <FeatureCard key={f.title} feature={f} index={i} />
        ))}
      </ul>
    </section>
  );
}

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
        delay: (index % 3) * 0.08,
      }}
      className="group relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.03] to-white/[0.005] p-6 transition hover:border-white/15"
    >
      {/* Hover gradient */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 translate-y-4 opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(400px 200px at 50% 0%, rgba(201,169,106,0.18), transparent 70%)",
        }}
      />
      <div className="flex items-start justify-between">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-platinum">
          {feature.icon}
        </div>
        <div className="metallic-text font-display text-3xl leading-none">
          {feature.metric}
        </div>
      </div>
      <div className="mt-8 font-mono text-[10px] uppercase tracking-widest2 text-fog">
        {feature.tag}
      </div>
      <h3 className="mt-2 font-display text-2xl leading-tight">
        {feature.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-fog">{feature.body}</p>
      <div className="mt-6 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest2 text-fog">
        <span>Spec {String(index + 1).padStart(2, "0")}</span>
        <span className="dot bg-aurum animate-pulse" />
      </div>
    </motion.li>
  );
}
