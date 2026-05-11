"use client";

import { motion } from "framer-motion";
import { reviews, press, metrics } from "@/data/reviews";
import { formatNumber } from "@/lib/format";

export function SocialProof() {
  return (
    <section className="relative mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-36">
      {/* Press ticker */}
      <div className="mask-fade-x overflow-hidden">
        <div className="ticker-track items-center font-display text-2xl tracking-wider text-fog md:text-3xl">
          {[...press, ...press].map((p, i) => (
            <span key={i} className="flex items-center gap-10 opacity-70">
              <span>{p}</span>
              <span className="dot bg-aurum" />
            </span>
          ))}
        </div>
      </div>

      <div className="mt-20 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="eyebrow">05 · Reception</div>
          <h2 className="display-lg mt-3">
            A cult, <span className="italic-accent">quietly.</span>
          </h2>
          <p className="mt-5 max-w-[36ch] text-sm leading-relaxed text-fog">
            Shipped to 62 countries. Reviewed by the publications that matter.
            Worn by people who don’t talk about it.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-4">
            {metrics.map((m) => (
              <MetricCard key={m.label} label={m.label} value={m.value} />
            ))}
          </dl>
        </div>

        <ul className="grid gap-4 md:col-span-8 md:grid-cols-2">
          {reviews.slice(0, 4).map((r, i) => (
            <motion.li
              key={r.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
                delay: (i % 2) * 0.08,
              }}
              className="card-bevel rounded-2xl p-6"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest2 text-fog">
                <span>{r.product}</span>
                <span className="metallic-text">★ {r.rating.toFixed(1)}</span>
              </div>
              <p className="mt-4 text-pretty font-display text-2xl leading-snug text-platinum">
                “{r.quote}”
              </p>
              <div className="mt-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest2 text-fog">
                <span>
                  {r.author} · {r.location}
                </span>
                <span>{r.handle}</span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function MetricCard({ label, value }: { label: string; value: number }) {
  const display =
    value < 10 ? value.toFixed(2) : formatNumber(Math.round(value));
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="rounded-2xl border border-white/5 bg-white/[0.02] p-5"
    >
      <div className="metallic-text font-display text-4xl leading-none">
        {display}
      </div>
      <div className="mt-3 font-mono text-[10px] uppercase tracking-widest2 text-fog">
        {label}
      </div>
    </motion.div>
  );
}
