import Link from "next/link";
import { products } from "@/data/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { IconArrowRight } from "@/components/ui/Icon";

export function FeaturedProducts() {
  const picks = products.slice(0, 3);
  return (
    <section className="relative mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-36">
      <header className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="eyebrow">06 · Selection</div>
          <h2 className="display-lg mt-3 max-w-[18ch] text-balance">
            Three compositions, one <span className="italic-accent">architecture</span>.
          </h2>
        </div>
        <Link
          href="/collections/signature"
          className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest2 text-platinum"
        >
          View all
          <span className="transition-transform group-hover:translate-x-1">
            <IconArrowRight size={14} />
          </span>
        </Link>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        {picks.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
