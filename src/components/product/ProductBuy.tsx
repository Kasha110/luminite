"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/store/cart";
import { cn } from "@/lib/cn";
import { IconCheck, IconHeart } from "@/components/ui/Icon";

export function ProductBuy({ product }: { product: Product }) {
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const addItem = useCart((s) => s.addItem);
  const toggleWishlist = useCart((s) => s.toggleWishlist);
  const wishlisted = useCart((s) => s.isWishlisted(product.handle));

  const variant =
    product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const price = variant.price.amount * qty;

  const handleAdd = () => {
    addItem(product, variant, qty);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div>
      <div className="eyebrow">{product.family} · {product.gender}</div>
      <h1 className="display-lg mt-3">
        <span className="metallic-text">{product.title}</span>
      </h1>
      <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-fog md:text-base">
        {product.subtitle}
      </p>

      <p className="mt-6 max-w-[52ch] text-pretty text-sm leading-relaxed text-platinum md:text-base">
        {product.description}
      </p>

      <div className="mt-8 flex items-baseline gap-4">
        <div className="metallic-text font-display text-5xl leading-none">
          {formatPrice(price, variant.price.currencyCode)}
        </div>
        {variant.compareAtPrice ? (
          <div className="font-mono text-sm text-fog line-through">
            {formatPrice(
              variant.compareAtPrice.amount * qty,
              variant.compareAtPrice.currencyCode,
            )}
          </div>
        ) : null}
      </div>

      {/* Variant picker */}
      <div className="mt-8">
        <div className="eyebrow">Size</div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {product.variants.map((v) => (
            <button
              key={v.id}
              onClick={() => setVariantId(v.id)}
              className={cn(
                "group relative rounded-2xl border px-4 py-4 text-left transition",
                v.id === variantId
                  ? "border-aurum/70 bg-white/[0.03]"
                  : "border-white/10 bg-white/[0.02] hover:border-white/30",
              )}
            >
              <div className="font-display text-xl text-platinum">{v.size}</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest2 text-fog">
                {formatPrice(v.price.amount, v.price.currencyCode)}
              </div>
              {v.id === variantId ? (
                <span className="absolute right-3 top-3 inline-flex h-5 w-5 items-center justify-center rounded-full bg-metallic-gold text-obsidian">
                  <IconCheck size={12} />
                </span>
              ) : null}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div className="mt-6">
        <div className="eyebrow">Quantity</div>
        <div className="mt-3 inline-flex items-center rounded-full border border-white/10 bg-white/[0.02] font-mono text-sm">
          <button
            onClick={() => setQty(Math.max(1, qty - 1))}
            className="flex h-11 w-11 items-center justify-center rounded-l-full text-fog hover:text-platinum"
          >
            −
          </button>
          <span className="min-w-10 text-center text-platinum">{qty}</span>
          <button
            onClick={() => setQty(qty + 1)}
            className="flex h-11 w-11 items-center justify-center rounded-r-full text-fog hover:text-platinum"
          >
            +
          </button>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleAdd}
          className="btn btn-primary flex-1 min-w-[220px] justify-center"
        >
          <AnimatePresence mode="wait" initial={false}>
            {justAdded ? (
              <motion.span
                key="ok"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="inline-flex items-center gap-2"
              >
                <IconCheck size={14} /> Added to bag
              </motion.span>
            ) : (
              <motion.span
                key="add"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="inline-flex items-center gap-2"
              >
                Add to bag · {formatPrice(price, "USD")}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
        <button
          onClick={() => toggleWishlist(product.handle)}
          className="btn btn-ghost"
          aria-pressed={wishlisted}
        >
          <IconHeart
            size={14}
            className={wishlisted ? "fill-aurum text-aurum" : ""}
          />
          {wishlisted ? "Saved" : "Save"}
        </button>
      </div>

      {/* Trust row */}
      <ul className="mt-8 grid grid-cols-2 gap-4 border-t border-white/5 pt-6 font-mono text-[10px] uppercase tracking-widest2 text-fog md:grid-cols-3">
        <li>Carbon-neutral courier</li>
        <li>30-day return</li>
        <li>Refill program</li>
        <li>Edition numbered</li>
        <li>Crafted in Zurich</li>
        <li>Atelier-signed</li>
      </ul>
    </div>
  );
}
