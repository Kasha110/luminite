"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/store/cart";
import { IconArrowRight, IconHeart } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

type Props = {
  product: Product;
  priority?: boolean;
  compact?: boolean;
};

/**
 * Premium interactive product card. On hover:
 * - Image subtly parallaxes + brightens
 * - Price pill slides down, CTA slides up
 * - Accent halo fades in
 * - Note ticker appears
 */
export function ProductCard({ product, priority = false, compact = false }: Props) {
  const fromPrice = Math.min(...product.variants.map((v) => v.price.amount));
  const toggleWishlist = useCart((s) => s.toggleWishlist);
  const isWishlisted = useCart((s) => s.isWishlisted(product.handle));

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5% 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-b from-white/[0.03] to-white/[0.01] transition-colors duration-500 hover:border-white/15",
      )}
    >
      <Link href={`/products/${product.handle}`} className="block">
        <div
          className={cn(
            "relative overflow-hidden",
            compact ? "aspect-[4/5]" : "aspect-[4/5] md:aspect-[4/5]",
          )}
        >
          {/* Halo */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            style={{
              background: `radial-gradient(closest-side, ${product.accentHex}33, transparent 70%)`,
            }}
          />

          <Image
            src={product.heroImage.url}
            alt={product.heroImage.alt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
          />

          {/* Badge */}
          {product.badge ? (
            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-obsidian/60 px-3 py-1 font-mono text-[10px] uppercase tracking-widest2 text-platinum backdrop-blur-md">
              <span className="dot bg-aurum" /> {product.badge}
            </div>
          ) : null}

          {/* Wishlist */}
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.handle);
            }}
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-obsidian/50 text-platinum backdrop-blur-md transition hover:bg-obsidian/80"
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <IconHeart
              size={16}
              className={cn(
                "transition",
                isWishlisted ? "fill-aurum text-aurum" : "",
              )}
            />
          </button>

          {/* Hover reveal — notes strip */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-obsidian/90 via-obsidian/60 to-transparent px-5 py-4 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0">
            <div className="font-mono text-[10px] uppercase tracking-widest2 text-fog">
              Notes
            </div>
            <div className="mt-1 line-clamp-2 text-sm text-platinum">
              {product.notes.slice(0, 3).map((n) => n.label).join(" · ")}
            </div>
          </div>
        </div>

        <div className="flex items-start justify-between gap-4 p-5">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest2 text-fog">
              {product.family} · {product.gender}
            </div>
            <h3 className="mt-2 font-display text-2xl leading-tight text-platinum">
              {product.title}
            </h3>
            <p className="mt-1 text-sm text-fog">{product.subtitle}</p>
          </div>
          <div className="text-right">
            <div className="font-mono text-[10px] uppercase tracking-widest2 text-fog">
              From
            </div>
            <div className="metallic-text font-display text-xl">
              {formatPrice(fromPrice, "USD")}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/5 px-5 py-3 font-mono text-[10px] uppercase tracking-widest2 text-fog">
          <span>★ {product.rating.toFixed(2)} · {product.reviews}</span>
          <span className="inline-flex items-center gap-2 text-platinum transition-all duration-500 group-hover:gap-3">
            View <IconArrowRight size={14} />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
