"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { cartSubtotal, useCart } from "@/store/cart";
import { formatPrice } from "@/lib/format";
import { products, getProductByHandle } from "@/data/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { IconArrowRight, IconMinus, IconPlus } from "@/components/ui/Icon";

export function CartView() {
  const { lines, updateQuantity, removeItem, wishlist } = useCart();
  const subtotal = cartSubtotal(lines);

  const suggestions = products
    .filter((p) => !lines.some((l) => l.productHandle === p.handle))
    .slice(0, 3);

  const saved = wishlist
    .map((h) => getProductByHandle(h))
    .filter(Boolean)
    .slice(0, 3);

  return (
    <div className="pt-[calc(var(--nav-height)+32px)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <header className="mb-14 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <div className="eyebrow">Bag</div>
            <h1 className="display-hero mt-3">
              <span className="metallic-text">Your</span>{" "}
              <span className="italic-accent">composition</span>
            </h1>
          </div>
          <p className="text-sm text-fog md:col-span-4">
            {lines.length} item{lines.length === 1 ? "" : "s"} in your bag.
            Couriered worldwide, carbon-neutral.
          </p>
        </header>

        <div className="grid gap-10 md:grid-cols-12">
          <section className="md:col-span-8">
            {lines.length === 0 ? (
              <EmptyCart />
            ) : (
              <ul className="flex flex-col gap-3">
                <AnimatePresence>
                  {lines.map((line) => (
                    <motion.li
                      key={line.lineId}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16, height: 0 }}
                      transition={{
                        duration: 0.5,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="card-bevel flex gap-4 rounded-2xl p-4 md:p-5"
                    >
                      <div
                        className="relative h-32 w-28 shrink-0 overflow-hidden rounded-xl md:h-36 md:w-32"
                        style={{
                          background: `radial-gradient(120% 80% at 50% 20%, ${line.accentHex}33, transparent 60%), #0a0a10`,
                        }}
                      >
                        <Image
                          src={line.image}
                          alt={line.productTitle}
                          fill
                          sizes="128px"
                          className="object-cover opacity-90"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <Link
                              href={`/products/${line.productHandle}`}
                              className="font-display text-2xl text-platinum hover:text-aurumHi"
                            >
                              {line.productTitle}
                            </Link>
                            <div className="mt-1 font-mono text-[10px] uppercase tracking-widest2 text-fog">
                              {line.size} · {line.variantTitle}
                            </div>
                          </div>
                          <div className="metallic-text font-display text-2xl">
                            {formatPrice(
                              line.unitPrice * line.quantity,
                              line.currency,
                            )}
                          </div>
                        </div>
                        <div className="mt-3 flex items-end justify-between">
                          <div className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.02] font-mono text-sm">
                            <button
                              onClick={() =>
                                updateQuantity(line.lineId, line.quantity - 1)
                              }
                              className="flex h-9 w-9 items-center justify-center rounded-l-full text-fog hover:text-platinum"
                              aria-label="Decrease"
                            >
                              <IconMinus size={14} />
                            </button>
                            <span className="min-w-8 text-center text-platinum">
                              {line.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(line.lineId, line.quantity + 1)
                              }
                              className="flex h-9 w-9 items-center justify-center rounded-r-full text-fog hover:text-platinum"
                              aria-label="Increase"
                            >
                              <IconPlus size={14} />
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(line.lineId)}
                            className="font-mono text-[10px] uppercase tracking-widest2 text-fog hover:text-platinum"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </section>

          <aside className="md:col-span-4">
            <div className="sticky top-[calc(var(--nav-height)+24px)] space-y-6">
              <div className="card-bevel rounded-3xl p-6">
                <div className="eyebrow">Summary</div>
                <dl className="mt-5 space-y-3 font-mono text-sm text-fog">
                  <Row label="Subtotal" value={formatPrice(subtotal, "USD")} />
                  <Row label="Shipping" value="Complimentary" />
                  <Row label="Tax" value="Calculated at checkout" />
                </dl>
                <div className="mt-6 flex items-baseline justify-between border-t border-white/5 pt-4">
                  <span className="eyebrow">Total</span>
                  <span className="metallic-text font-display text-3xl">
                    {formatPrice(subtotal, "USD")}
                  </span>
                </div>
                <Link
                  href="/checkout"
                  aria-disabled={lines.length === 0}
                  className="btn btn-primary mt-6 w-full justify-center"
                >
                  Checkout
                  <IconArrowRight size={14} />
                </Link>
                <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-widest2 text-fog">
                  256-bit secure · Apple Pay · Cards
                </p>
              </div>

              <div className="rounded-3xl border border-white/5 bg-white/[0.02] p-6">
                <div className="eyebrow">Benefits</div>
                <ul className="mt-4 space-y-3 text-sm text-fog">
                  <li>Carbon-neutral global courier</li>
                  <li>Atelier-numbered edition</li>
                  <li>30-day returns</li>
                  <li>Refill program included</li>
                </ul>
              </div>
            </div>
          </aside>
        </div>

        {saved.length > 0 && (
          <section className="mt-24">
            <header className="mb-6">
              <div className="eyebrow">Saved</div>
              <h2 className="display-md mt-3">Your wishlist</h2>
            </header>
            <div className="grid gap-6 md:grid-cols-3">
              {saved.map((p) => p && <ProductCard key={p!.id} product={p!} />)}
            </div>
          </section>
        )}

        <section className="mt-24 pb-24">
          <header className="mb-6">
            <div className="eyebrow">Add · complete the composition</div>
            <h2 className="display-md mt-3">You may also consider</h2>
          </header>
          <div className="grid gap-6 md:grid-cols-3">
            {suggestions.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between">
      <dt>{label}</dt>
      <dd className="text-platinum">{value}</dd>
    </div>
  );
}

function EmptyCart() {
  return (
    <div className="card-bevel flex flex-col items-center justify-center rounded-3xl px-10 py-24 text-center">
      <div className="relative h-20 w-20 rounded-full border border-white/10">
        <div className="absolute inset-2 rounded-full bg-gradient-to-br from-aurum/30 via-transparent to-plasma/20 blur-md" />
        <div className="absolute inset-0 animate-pulseRing rounded-full border border-aurum/40" />
      </div>
      <h2 className="mt-6 display-md">
        A <span className="italic-accent">quiet</span> state.
      </h2>
      <p className="mt-2 max-w-[32ch] text-sm text-fog">
        Your bag is empty. Begin with a signature composition.
      </p>
      <Link href="/collections/signature" className="btn btn-primary mt-8">
        Explore the collection <IconArrowRight size={14} />
      </Link>
    </div>
  );
}
