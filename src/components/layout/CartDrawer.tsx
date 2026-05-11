"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { cartSubtotal, useCart } from "@/store/cart";
import { formatPrice } from "@/lib/format";
import { IconClose, IconMinus, IconPlus } from "@/components/ui/Icon";

export function CartDrawer() {
  const { isOpen, closeCart, lines, updateQuantity, removeItem } = useCart();
  const subtotal = cartSubtotal(lines);
  const shipping = lines.length > 0 ? 0 : 0;
  const total = subtotal + shipping;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="backdrop"
          className="fixed inset-0 z-[70]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <button
            type="button"
            aria-label="Close cart"
            onClick={closeCart}
            className="absolute inset-0 bg-obsidian/80 backdrop-blur-md"
          />

          <motion.aside
            role="dialog"
            aria-label="Shopping bag"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 flex h-full w-full max-w-[460px] flex-col border-l border-white/10 bg-graphite"
          >
            <header className="flex items-center justify-between border-b border-white/5 px-6 py-5">
              <div>
                <div className="eyebrow">Your bag</div>
                <div className="mt-1 font-display text-2xl">
                  {lines.length} item{lines.length === 1 ? "" : "s"}
                </div>
              </div>
              <button
                onClick={closeCart}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-platinum"
                aria-label="Close"
              >
                <IconClose />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {lines.length === 0 ? (
                <EmptyState onClose={closeCart} />
              ) : (
                <ul className="flex flex-col gap-4">
                  {lines.map((line) => (
                    <motion.li
                      key={line.lineId}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="card-bevel flex gap-4 rounded-2xl p-3"
                    >
                      <div
                        className="relative h-24 w-20 overflow-hidden rounded-xl"
                        style={{
                          background: `radial-gradient(120% 80% at 50% 20%, ${line.accentHex}22, transparent 60%), #0a0a10`,
                        }}
                      >
                        <Image
                          src={line.image}
                          alt={line.productTitle}
                          fill
                          sizes="80px"
                          className="object-cover opacity-90"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <Link
                              href={`/products/${line.productHandle}`}
                              onClick={closeCart}
                              className="font-display text-lg leading-tight hover:text-aurumHi"
                            >
                              {line.productTitle}
                            </Link>
                            <span className="font-mono text-sm text-platinum">
                              {formatPrice(
                                line.unitPrice * line.quantity,
                                line.currency,
                              )}
                            </span>
                          </div>
                          <div className="mt-1 font-mono text-[10px] uppercase tracking-widest2 text-fog">
                            {line.size} · {line.variantTitle}
                          </div>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <QuantityPicker
                            value={line.quantity}
                            onChange={(q) => updateQuantity(line.lineId, q)}
                          />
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
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <footer className="border-t border-white/5 bg-gradient-to-b from-transparent to-black/40 px-6 py-5">
                <dl className="space-y-2 font-mono text-[12px] text-fog">
                  <div className="flex justify-between">
                    <dt>Subtotal</dt>
                    <dd className="text-platinum">
                      {formatPrice(subtotal, "USD")}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Shipping</dt>
                    <dd className="text-platinum">Complimentary</dd>
                  </div>
                  <div className="flex justify-between border-t border-white/5 pt-2 text-platinum">
                    <dt>Total</dt>
                    <dd className="font-display text-lg">
                      {formatPrice(total, "USD")}
                    </dd>
                  </div>
                </dl>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="btn btn-primary mt-5 w-full"
                >
                  Checkout
                </Link>
                <div className="mt-3 text-center font-mono text-[10px] uppercase tracking-widest2 text-fog">
                  Couriered worldwide · Carbon-neutral
                </div>
              </footer>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function QuantityPicker({
  value,
  onChange,
}: {
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.02] font-mono text-sm">
      <button
        onClick={() => onChange(value - 1)}
        className="flex h-7 w-7 items-center justify-center rounded-l-full text-fog hover:text-platinum"
        aria-label="Decrease"
      >
        <IconMinus size={14} />
      </button>
      <span className="min-w-6 text-center text-platinum">{value}</span>
      <button
        onClick={() => onChange(value + 1)}
        className="flex h-7 w-7 items-center justify-center rounded-r-full text-fog hover:text-platinum"
        aria-label="Increase"
      >
        <IconPlus size={14} />
      </button>
    </div>
  );
}

function EmptyState({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center py-24 text-center">
      <div className="relative h-24 w-24 rounded-full border border-white/10">
        <div className="absolute inset-2 rounded-full bg-gradient-to-br from-aurum/30 via-transparent to-plasma/20 blur-md" />
        <div className="absolute inset-0 animate-pulseRing rounded-full border border-aurum/40" />
      </div>
      <div className="mt-6 font-display text-2xl">Your bag is empty.</div>
      <p className="mt-2 max-w-[28ch] text-sm text-fog">
        A quiet state. Begin with a signature composition.
      </p>
      <Link
        href="/collections/signature"
        onClick={onClose}
        className="btn btn-ghost mt-6"
      >
        Explore Collection
      </Link>
    </div>
  );
}
