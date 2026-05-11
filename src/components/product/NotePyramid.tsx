"use client";

import { motion } from "framer-motion";
import type { Note } from "@/data/products";

const groups: { key: Note["family"]; label: string; eyebrow: string }[] = [
  { key: "top", label: "Top · Opening", eyebrow: "0–15 min" },
  { key: "heart", label: "Heart · Body", eyebrow: "15 min–2 h" },
  { key: "base", label: "Base · Trail", eyebrow: "2 h → night" },
];

export function NotePyramid({ notes }: { notes: Note[] }) {
  return (
    <div className="space-y-6">
      {groups.map((g) => {
        const list = notes.filter((n) => n.family === g.key);
        if (list.length === 0) return null;
        return (
          <section key={g.key}>
            <header className="flex items-baseline justify-between">
              <div className="eyebrow">{g.label}</div>
              <div className="font-mono text-[10px] uppercase tracking-widest2 text-fog">
                {g.eyebrow}
              </div>
            </header>
            <ul className="mt-4 space-y-3">
              {list.map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.06 }}
                  className="flex items-center gap-4"
                >
                  <span className="flex-1 font-display text-xl text-platinum">
                    {n.label}
                  </span>
                  <span className="relative block h-[2px] w-40 overflow-hidden rounded-full bg-white/5">
                    <motion.span
                      initial={{ width: 0 }}
                      whileInView={{ width: `${n.intensity}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.1,
                        ease: [0.22, 1, 0.36, 1],
                        delay: i * 0.08,
                      }}
                      className="block h-full bg-gradient-to-r from-aurum via-aurumHi to-plasma"
                    />
                  </span>
                  <span className="w-10 text-right font-mono text-[10px] uppercase tracking-widest2 text-fog">
                    {n.intensity}
                  </span>
                </motion.li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
