"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MOODS, recommend, type Preferences } from "@/lib/ai";
import type { Product } from "@/data/products";
import { cn } from "@/lib/cn";
import { IconArrowRight, IconCheck, IconSpark } from "@/components/ui/Icon";
import { formatPrice } from "@/lib/format";

const FAMILIES: (Product["family"] | "Any")[] = [
  "Any",
  "Amber",
  "Oud",
  "Aqua",
  "Smoke",
  "Floral",
  "Chypre",
];
const SEASONS: Preferences["season"][] = ["Cold", "Warm", "Any"];

type Step = 0 | 1 | 2 | 3 | 4;

export function AIConcierge() {
  const [step, setStep] = useState<Step>(0);
  const [prefs, setPrefs] = useState<Preferences>({
    mood: "Nocturnal",
    family: "Any",
    intensity: 60,
    season: "Any",
    budget: 600,
  });
  const [thinking, setThinking] = useState(false);

  const results = useMemo(() => recommend(prefs, 3), [prefs]);

  useEffect(() => {
    if (step !== 4) return;
    setThinking(true);
    const t = setTimeout(() => setThinking(false), 1400);
    return () => clearTimeout(t);
  }, [step]);

  return (
    <div className="pt-[calc(var(--nav-height)+32px)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Hero */}
        <header className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <div className="chip">
              <IconSpark size={12} /> AI CONCIERGE · SESSION
            </div>
            <h1 className="display-hero mt-6">
              <span className="metallic-text">Match my</span>
              <br />
              <span className="italic-accent">signature.</span>
            </h1>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-fog md:col-span-5 md:text-base">
            In four short questions, our concierge composes a shortlist of three
            perfumes tuned to your mood, climate, and the way you move through a
            day.
          </p>
        </header>

        <div className="mt-16 grid gap-8 md:grid-cols-12">
          {/* Left: stepper */}
          <aside className="md:col-span-4">
            <ol className="sticky top-[calc(var(--nav-height)+24px)] space-y-2">
              {[
                "Mood",
                "Olfactive family",
                "Intensity & Season",
                "Budget",
                "Results",
              ].map((label, i) => {
                const active = step === i;
                const done = step > i;
                return (
                  <li
                    key={label}
                    className={cn(
                      "flex items-center justify-between rounded-2xl border px-5 py-4 transition",
                      active
                        ? "border-aurum/60 bg-white/[0.04]"
                        : done
                        ? "border-white/15 bg-white/[0.03]"
                        : "border-white/10 bg-white/[0.02]",
                    )}
                  >
                    <div className="font-mono text-[10px] uppercase tracking-widest2 text-fog">
                      0{i + 1}
                      <span className="ml-3 text-platinum">{label}</span>
                    </div>
                    {done ? (
                      <IconCheck size={14} className="text-aurumHi" />
                    ) : active ? (
                      <span className="dot animate-pulse bg-aurum" />
                    ) : (
                      <span className="dot bg-white/20" />
                    )}
                  </li>
                );
              })}
            </ol>
          </aside>

          {/* Right: active step */}
          <section className="md:col-span-8">
            <div className="card-bevel rounded-3xl p-6 md:p-10">
              <AnimatePresence mode="wait">
                {step === 0 && (
                  <StepFrame key="s0" eyebrow="01 · Mood" title="How do you want to feel?">
                    <div className="flex flex-wrap gap-2">
                      {MOODS.map((m) => (
                        <Chip
                          key={m}
                          active={prefs.mood === m}
                          onClick={() => setPrefs({ ...prefs, mood: m })}
                        >
                          {m}
                        </Chip>
                      ))}
                    </div>
                  </StepFrame>
                )}

                {step === 1 && (
                  <StepFrame key="s1" eyebrow="02 · Family" title="A family you’re drawn to?">
                    <div className="flex flex-wrap gap-2">
                      {FAMILIES.map((f) => (
                        <Chip
                          key={f}
                          active={prefs.family === f}
                          onClick={() =>
                            setPrefs({ ...prefs, family: f })
                          }
                        >
                          {f}
                        </Chip>
                      ))}
                    </div>
                  </StepFrame>
                )}

                {step === 2 && (
                  <StepFrame key="s2" eyebrow="03 · Intensity & Season" title="Set your signal.">
                    <div className="space-y-8">
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="font-mono text-[10px] uppercase tracking-widest2 text-fog">
                            Intensity
                          </div>
                          <div className="metallic-text font-display text-2xl">
                            {prefs.intensity}
                          </div>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          value={prefs.intensity}
                          onChange={(e) =>
                            setPrefs({
                              ...prefs,
                              intensity: Number(e.target.value),
                            })
                          }
                          className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-aurum"
                        />
                        <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-widest2 text-fog">
                          <span>Skin scent</span>
                          <span>Statement</span>
                        </div>
                      </div>

                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-widest2 text-fog">
                          Season
                        </div>
                        <div className="mt-3 flex gap-2">
                          {SEASONS.map((s) => (
                            <Chip
                              key={s}
                              active={prefs.season === s}
                              onClick={() =>
                                setPrefs({ ...prefs, season: s })
                              }
                            >
                              {s}
                            </Chip>
                          ))}
                        </div>
                      </div>
                    </div>
                  </StepFrame>
                )}

                {step === 3 && (
                  <StepFrame key="s3" eyebrow="04 · Budget" title="Where should we land?">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="font-mono text-[10px] uppercase tracking-widest2 text-fog">
                          Max from-price
                        </div>
                        <div className="metallic-text font-display text-3xl">
                          ${prefs.budget}
                        </div>
                      </div>
                      <input
                        type="range"
                        min={200}
                        max={1000}
                        step={20}
                        value={prefs.budget}
                        onChange={(e) =>
                          setPrefs({
                            ...prefs,
                            budget: Number(e.target.value),
                          })
                        }
                        className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-aurum"
                      />
                      <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-widest2 text-fog">
                        <span>$200</span>
                        <span>$1000</span>
                      </div>
                    </div>
                  </StepFrame>
                )}

                {step === 4 && (
                  <StepFrame
                    key="s4"
                    eyebrow="Shortlist"
                    title={thinking ? "Composing…" : "Three compositions for you."}
                  >
                    {thinking ? (
                      <ThinkingLoader />
                    ) : (
                      <ul className="space-y-3">
                        {results.map((r, i) => (
                          <ResultRow key={r.product.id} rec={r} rank={i + 1} />
                        ))}
                      </ul>
                    )}
                  </StepFrame>
                )}
              </AnimatePresence>

              {/* Navigation */}
              <div className="mt-10 flex items-center justify-between">
                <button
                  onClick={() =>
                    setStep((Math.max(0, step - 1)) as Step)
                  }
                  disabled={step === 0}
                  className="font-mono text-[10px] uppercase tracking-widest2 text-fog hover:text-platinum disabled:opacity-40"
                >
                  ← Back
                </button>
                {step < 4 ? (
                  <button
                    onClick={() => setStep(((step + 1) as Step))}
                    className="btn btn-primary"
                  >
                    Next · 0{step + 2} <IconArrowRight size={14} />
                  </button>
                ) : (
                  <button
                    onClick={() => setStep(0)}
                    className="btn btn-ghost"
                  >
                    Start over
                  </button>
                )}
              </div>
            </div>
          </section>
        </div>

        <div className="py-24" />
      </div>
    </div>
  );
}

function StepFrame({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="eyebrow">{eyebrow}</div>
      <h2 className="display-md mt-3">{title}</h2>
      <div className="mt-8">{children}</div>
    </motion.div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-widest2 transition",
        active
          ? "border-aurum/60 bg-metallic-gold text-obsidian"
          : "border-white/10 bg-white/[0.02] text-fog hover:text-platinum",
      )}
    >
      {children}
    </button>
  );
}

function ThinkingLoader() {
  return (
    <div className="flex flex-col items-center gap-6 py-10">
      <div className="relative h-20 w-20">
        <div className="absolute inset-0 rounded-full border border-white/10" />
        <div className="absolute inset-0 animate-pulseRing rounded-full border border-aurum/60" />
        <div className="absolute inset-3 animate-pulse rounded-full bg-gradient-to-br from-aurum/40 via-aurumHi/40 to-plasma/30 blur-md" />
      </div>
      <div className="space-y-1 text-center font-mono text-[10px] uppercase tracking-widest2 text-fog">
        <div>Indexing olfactive vectors…</div>
        <div>Scoring 6 compositions…</div>
        <div className="text-platinum">Calibrating for your mood</div>
      </div>
    </div>
  );
}

function ResultRow({
  rec,
  rank,
}: {
  rec: { product: Product; score: number; reasoning: string[] };
  rank: number;
}) {
  const from = Math.min(...rec.product.variants.map((v) => v.price.amount));
  return (
    <motion.li
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: rank * 0.08 }}
      className="card-bevel flex flex-wrap items-center gap-5 rounded-2xl p-4 md:flex-nowrap md:p-5"
    >
      <div
        className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl"
        style={{
          background: `radial-gradient(120% 80% at 50% 20%, ${rec.product.accentHex}33, transparent 60%), #0a0a10`,
        }}
      >
        <Image
          src={rec.product.heroImage.url}
          alt={rec.product.title}
          fill
          sizes="96px"
          className="object-cover opacity-90"
        />
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest2 text-fog">
          <span>Match 0{rank}</span>
          <span className="dot bg-aurum" />
          <span className="metallic-text">{rec.score}% match</span>
        </div>
        <div className="mt-2 font-display text-2xl text-platinum">
          {rec.product.title}
        </div>
        <p className="mt-1 text-sm text-fog">{rec.product.subtitle}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {rec.reasoning.slice(0, 3).map((r) => (
            <li
              key={r}
              className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 font-mono text-[10px] uppercase tracking-widest2 text-fog"
            >
              {r}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col items-end gap-3">
        <div className="metallic-text font-display text-2xl">
          From {formatPrice(from, "USD")}
        </div>
        <Link
          href={`/products/${rec.product.handle}`}
          className="btn btn-ghost !py-2 !px-4"
        >
          View
          <IconArrowRight size={14} />
        </Link>
      </div>
    </motion.li>
  );
}
