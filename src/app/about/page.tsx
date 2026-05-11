import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { metrics } from "@/data/reviews";
import { IconArrowRight } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Atelier",
  description:
    "LUMINITE is an independent perfume atelier engineering compositions at the intersection of scent, material, and cinematic experience.",
};

const pillars = [
  {
    title: "Formulation",
    body: "We cold-distill at −4°C to preserve the most volatile top notes. Every batch is hand-poured and nose-checked against a reference pyramid.",
    meta: "04 stages · 12 macerations",
  },
  {
    title: "Materials",
    body: "Glass twice-tempered, aluminium diamond-turned, suede wrapped by hand. Hardware specs applied to a perfume bottle.",
    meta: "4 components · 2 g tolerance",
  },
  {
    title: "Sustainability",
    body: "Refillable vessels, carbon-neutral couriers, and a take-back program for atelier-numbered editions.",
    meta: "0 kg offset · 100% refillable",
  },
];

const timeline = [
  { year: "2021", body: "Atelier founded in Zurich. First composition milled." },
  { year: "2023", body: "Global launch. Drop 01 sells out in 48 hours." },
  { year: "2025", body: "Refill Program opens. Carbon-neutral courier rolled out." },
  { year: "2026", body: "AI Concierge enters beta. Drop 07 released." },
];

export default function AboutPage() {
  return (
    <div className="pt-[calc(var(--nav-height)+32px)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Hero */}
        <header className="grid gap-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <div className="eyebrow">Atelier · Zurich</div>
            <h1 className="display-hero mt-3">
              <span className="italic-accent">Scent,</span>
              <br />
              <span className="metallic-text">as architecture.</span>
            </h1>
          </div>
          <p className="max-w-[44ch] text-pretty text-base leading-relaxed text-fog md:col-span-5 md:text-lg">
            LUMINITE is an independent perfume atelier. We engineer compositions
            at the intersection of scent, material, and cinematic experience —
            for people who pay attention to the last five percent.
          </p>
        </header>

        {/* Hero visual */}
        <div className="relative mt-16 aspect-[16/7] overflow-hidden rounded-[28px] border border-white/10">
          <Image
            src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=2000&q=80"
            alt="Atelier"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/30 to-transparent" />
          <div className="absolute inset-0 flex items-end p-8 md:p-12">
            <div className="font-mono text-[10px] uppercase tracking-widest2 text-fog">
              <div>Zurich, CH</div>
              <div className="mt-1 text-platinum">LAT 47.37 · LNG 8.55</div>
            </div>
          </div>
        </div>

        {/* Metrics */}
        <section className="mt-24 grid gap-3 md:grid-cols-4">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="card-bevel rounded-2xl p-6"
            >
              <div className="metallic-text font-display text-4xl leading-none">
                {m.value < 10 ? m.value.toFixed(2) : m.value.toLocaleString()}
              </div>
              <div className="mt-3 font-mono text-[10px] uppercase tracking-widest2 text-fog">
                {m.label}
              </div>
            </div>
          ))}
        </section>

        {/* Pillars */}
        <section id="formulation" className="mt-32">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="eyebrow">Philosophy</div>
              <h2 className="display-lg mt-3 max-w-[20ch]">
                Three <span className="italic-accent">disciplines,</span> one object.
              </h2>
            </div>
          </div>
          <ul className="grid gap-4 md:grid-cols-3">
            {pillars.map((p, i) => (
              <li
                key={p.title}
                className="card-bevel group relative overflow-hidden rounded-2xl p-7"
              >
                <div className="font-mono text-[10px] uppercase tracking-widest2 text-fog">
                  0{i + 1} · {p.meta}
                </div>
                <h3 className="mt-4 font-display text-3xl">{p.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-fog">{p.body}</p>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 translate-y-4 opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(400px 220px at 50% 110%, rgba(201,169,106,0.2), transparent 70%)",
                  }}
                />
              </li>
            ))}
          </ul>
        </section>

        {/* Sustainability */}
        <section id="sustainability" className="mt-32 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="eyebrow">Sustainability</div>
            <h2 className="display-lg mt-3">
              <span className="italic-accent">Circular</span> by design.
            </h2>
            <p className="mt-6 max-w-[44ch] text-sm leading-relaxed text-fog md:text-base">
              The bottle is engineered to outlive its formula. Bring it back,
              and we refill it — sealed, re-numbered, re-engraved. Each
              courier is offset at the source.
            </p>
            <Link
              href="/contact#refills"
              className="btn btn-ghost mt-8 inline-flex"
            >
              Refill program <IconArrowRight size={14} />
            </Link>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 md:col-span-7">
            <Image
              src="https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=1600&q=80"
              alt="Refill program"
              fill
              className="object-cover"
            />
          </div>
        </section>

        {/* Timeline */}
        <section id="journal" className="mt-32 pb-32">
          <div className="eyebrow">Journal</div>
          <h2 className="display-lg mt-3 max-w-[20ch]">
            A <span className="italic-accent">short</span> history.
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-4">
            {timeline.map((t) => (
              <li
                key={t.year}
                className="rounded-2xl border border-white/5 bg-white/[0.02] p-6"
              >
                <div className="metallic-text font-display text-3xl">
                  {t.year}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-fog">{t.body}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
