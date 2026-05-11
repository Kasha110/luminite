import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductByHandle, products } from "@/data/products";
import { ProductViewer } from "@/components/product/ProductViewer";
import { ProductBuy } from "@/components/product/ProductBuy";
import { NotePyramid } from "@/components/product/NotePyramid";
import { ProductCard } from "@/components/shop/ProductCard";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ handle: p.handle }));
}

export function generateMetadata({
  params,
}: {
  params: { handle: string };
}): Metadata {
  const product = getProductByHandle(params.handle);
  if (!product) return { title: "Product" };
  return {
    title: `${product.title} — ${product.subtitle}`,
    description: product.description,
    openGraph: {
      title: `${product.title} — ${product.subtitle}`,
      description: product.description,
      images: [{ url: product.heroImage.url }],
    },
  };
}

export default function ProductPage({
  params,
}: {
  params: { handle: string };
}) {
  const product = getProductByHandle(params.handle);
  if (!product) notFound();

  const related = products.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="pt-[calc(var(--nav-height)+32px)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Breadcrumb */}
        <nav className="mb-8 font-mono text-[10px] uppercase tracking-widest2 text-fog">
          <Link href="/" className="hover:text-platinum">Home</Link>
          <span className="mx-2">/</span>
          <Link
            href="/collections/signature"
            className="hover:text-platinum"
          >
            Collection
          </Link>
          <span className="mx-2">/</span>
          <span className="text-platinum">{product.title}</span>
        </nav>

        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="md:sticky md:top-[calc(var(--nav-height)+24px)]">
              <ProductViewer product={product} />
            </div>
          </div>
          <div className="md:col-span-5">
            <ProductBuy product={product} />
          </div>
        </div>

        {/* Story strip */}
        <section className="mt-24 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="eyebrow">Atelier Notes</div>
            <h2 className="display-lg mt-3">
              The <span className="italic-accent">story</span>
            </h2>
            <p className="mt-5 max-w-[44ch] text-sm leading-relaxed text-fog md:text-base">
              {product.story}
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {product.mood.map((m) => (
                <li key={m} className="chip">
                  {m}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-7">
            <div className="grid grid-cols-2 gap-3">
              {product.gallery.slice(0, 2).map((g) => (
                <div
                  key={g.url}
                  className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/5"
                >
                  <Image
                    src={g.url}
                    alt={g.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Notes pyramid */}
        <section className="mt-24 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="eyebrow">Composition</div>
            <h2 className="display-lg mt-3">
              The <span className="italic-accent">pyramid</span>
            </h2>
            <p className="mt-5 max-w-[44ch] text-sm leading-relaxed text-fog md:text-base">
              The formula unfolds in three acts across the skin. Each bar
              reflects the measured intensity of its note in the blend.
            </p>
          </div>
          <div className="md:col-span-7">
            <NotePyramid notes={product.notes} />
          </div>
        </section>

        {/* Specs */}
        <section className="mt-24">
          <div className="eyebrow">Specifications</div>
          <dl className="mt-6 grid gap-3 font-mono text-sm md:grid-cols-2">
            {[
              ["Family", product.family],
              ["Gender", product.gender],
              ["Concentration", "Parfum 24%"],
              ["Longevity", "8–12 hours"],
              ["Sillage", "Moderate–strong"],
              ["Origin", "Zurich · Grasse"],
              ["Rating", `${product.rating} · ${product.reviews} reviews`],
              ["Edition", "Atelier 007"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex items-baseline justify-between border-b border-white/5 py-3"
              >
                <dt className="text-[11px] uppercase tracking-widest2 text-fog">
                  {k}
                </dt>
                <dd className="text-platinum">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Related */}
        <section className="mt-24 pb-24">
          <header className="mb-8 flex items-end justify-between">
            <div>
              <div className="eyebrow">You may also consider</div>
              <h2 className="display-lg mt-3">
                <span className="italic-accent">Sister</span> compositions
              </h2>
            </div>
          </header>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
