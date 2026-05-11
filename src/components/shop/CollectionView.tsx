"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { cn } from "@/lib/cn";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating";

const FAMILIES: Product["family"][] = [
  "Amber",
  "Oud",
  "Aqua",
  "Smoke",
  "Floral",
  "Chypre",
];
const GENDERS: Product["gender"][] = ["Unisex", "Feminine", "Masculine"];

export function CollectionView({
  title,
  description,
  products,
}: {
  title: string;
  description: string;
  products: Product[];
}) {
  const [family, setFamily] = useState<Product["family"] | "All">("All");
  const [gender, setGender] = useState<Product["gender"] | "All">("All");
  const [sort, setSort] = useState<SortKey>("featured");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    let list = [...products];
    if (family !== "All") list = list.filter((p) => p.family === family);
    if (gender !== "All") list = list.filter((p) => p.gender === gender);

    switch (sort) {
      case "price-asc":
        list.sort(
          (a, b) =>
            Math.min(...a.variants.map((v) => v.price.amount)) -
            Math.min(...b.variants.map((v) => v.price.amount)),
        );
        break;
      case "price-desc":
        list.sort(
          (a, b) =>
            Math.min(...b.variants.map((v) => v.price.amount)) -
            Math.min(...a.variants.map((v) => v.price.amount)),
        );
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
    }
    return list;
  }, [products, family, gender, sort]);

  return (
    <div className="pt-[calc(var(--nav-height)+32px)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Header */}
        <header className="mb-14 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <div className="eyebrow">Collection</div>
            <h1 className="display-hero mt-3">
              <span className="metallic-text">{title}.</span>
            </h1>
          </div>
          <p className="max-w-[42ch] text-sm leading-relaxed text-fog md:col-span-5 md:text-base">
            {description}
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-12">
          {/* Filter rail */}
          <aside className="md:col-span-3">
            <div className="sticky top-[calc(var(--nav-height)+20px)] space-y-10 rounded-3xl border border-white/5 bg-white/[0.02] p-6">
              <FilterGroup label="Olfactive Family">
                <Chip
                  active={family === "All"}
                  onClick={() => setFamily("All")}
                >
                  All
                </Chip>
                {FAMILIES.map((f) => (
                  <Chip
                    key={f}
                    active={family === f}
                    onClick={() => setFamily(f)}
                  >
                    {f}
                  </Chip>
                ))}
              </FilterGroup>

              <FilterGroup label="For">
                <Chip
                  active={gender === "All"}
                  onClick={() => setGender("All")}
                >
                  Everyone
                </Chip>
                {GENDERS.map((g) => (
                  <Chip
                    key={g}
                    active={gender === g}
                    onClick={() => setGender(g)}
                  >
                    {g}
                  </Chip>
                ))}
              </FilterGroup>

              <FilterGroup label="Sort">
                {(
                  [
                    ["featured", "Featured"],
                    ["price-asc", "Price · low"],
                    ["price-desc", "Price · high"],
                    ["rating", "Rating"],
                  ] as [SortKey, string][]
                ).map(([k, l]) => (
                  <Chip
                    key={k}
                    active={sort === k}
                    onClick={() => setSort(k)}
                  >
                    {l}
                  </Chip>
                ))}
              </FilterGroup>

              <div className="flex items-center justify-between border-t border-white/5 pt-6">
                <div className="font-mono text-[10px] uppercase tracking-widest2 text-fog">
                  {filtered.length} results
                </div>
                <button
                  onClick={() => {
                    setFamily("All");
                    setGender("All");
                    setSort("featured");
                  }}
                  className="font-mono text-[10px] uppercase tracking-widest2 text-platinum hover:text-aurumHi"
                >
                  Reset
                </button>
              </div>
            </div>
          </aside>

          {/* Grid */}
          <section className="md:col-span-9">
            <div className="mb-6 flex items-center justify-between">
              <div className="font-mono text-[10px] uppercase tracking-widest2 text-fog">
                {filtered.length} composition{filtered.length === 1 ? "" : "s"}
                {family !== "All" ? ` · ${family}` : ""}
                {gender !== "All" ? ` · ${gender}` : ""}
              </div>
              <div className="inline-flex rounded-full border border-white/10 p-1 font-mono text-[10px] uppercase tracking-widest2">
                {(["grid", "list"] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => setView(v)}
                    className={cn(
                      "rounded-full px-3 py-1 transition",
                      view === v
                        ? "bg-metallic-gold text-obsidian"
                        : "text-fog hover:text-platinum",
                    )}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {filtered.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="card-bevel rounded-3xl px-10 py-24 text-center"
                >
                  <div className="eyebrow">No matches</div>
                  <h2 className="display-md mt-3">
                    A clean slate. Relax a filter.
                  </h2>
                </motion.div>
              ) : view === "grid" ? (
                <motion.div
                  key="grid"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
                >
                  {filtered.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </motion.div>
              ) : (
                <motion.ul
                  key="list"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-4"
                >
                  {filtered.map((p) => (
                    <ListRow key={p.id} product={p} />
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </section>
        </div>
      </div>
    </div>
  );
}

function FilterGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="eyebrow">{label}</div>
      <div className="mt-4 flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Chip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest2 transition",
        active
          ? "border-aurum/60 bg-metallic-gold text-obsidian"
          : "border-white/10 bg-white/[0.02] text-fog hover:text-platinum",
      )}
    >
      {children}
    </button>
  );
}

import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/format";
import { IconArrowRight } from "@/components/ui/Icon";

function ListRow({ product }: { product: Product }) {
  const from = Math.min(...product.variants.map((v) => v.price.amount));
  return (
    <motion.li
      layout
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 10 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={`/products/${product.handle}`}
        className="group flex items-center gap-6 rounded-3xl border border-white/5 bg-white/[0.02] p-4 transition hover:border-white/15"
      >
        <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl">
          <Image
            src={product.heroImage.url}
            alt={product.heroImage.alt}
            fill
            sizes="96px"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
          />
        </div>
        <div className="flex-1">
          <div className="font-mono text-[10px] uppercase tracking-widest2 text-fog">
            {product.family} · {product.gender}
          </div>
          <div className="mt-1 font-display text-2xl text-platinum">
            {product.title}
          </div>
          <div className="mt-1 text-sm text-fog">{product.subtitle}</div>
        </div>
        <div className="hidden text-right md:block">
          <div className="font-mono text-[10px] uppercase tracking-widest2 text-fog">
            From
          </div>
          <div className="metallic-text font-display text-2xl">
            {formatPrice(from, "USD")}
          </div>
        </div>
        <IconArrowRight className="ml-2 shrink-0 text-fog transition-transform group-hover:translate-x-1" />
      </Link>
    </motion.li>
  );
}
