import Link from "next/link";
import { collections, products } from "@/data/products";
import { IconArrowRight } from "@/components/ui/Icon";

export const metadata = {
  title: "Collections",
  description: "Every LUMINITE composition, organized by atmosphere.",
};

export default function CollectionsIndex() {
  return (
    <div className="pt-[calc(var(--nav-height)+32px)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <header className="mb-16">
          <div className="eyebrow">Collections</div>
          <h1 className="display-hero mt-3">
            <span className="metallic-text">Atmospheres.</span>
          </h1>
        </header>

        <ul className="grid gap-6 md:grid-cols-3">
          {collections.map((c, i) => {
            const sample = products.find((p) =>
              c.productHandles.includes(p.handle),
            );
            return (
              <li key={c.id} className="group">
                <Link
                  href={`/collections/${c.handle}`}
                  className="block overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-b from-white/[0.03] to-white/[0.005] transition hover:border-white/15"
                >
                  <div
                    className="relative aspect-[4/5] overflow-hidden bg-cover bg-center"
                    style={{
                      backgroundImage: sample
                        ? `url(${sample.heroImage.url})`
                        : undefined,
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/40 to-transparent" />
                    <div className="absolute inset-0 flex items-end p-6">
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-widest2 text-fog">
                          0{i + 1} · {c.productHandles.length} compositions
                        </div>
                        <h2 className="mt-2 font-display text-4xl metallic-text">
                          {c.title}
                        </h2>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-5">
                    <p className="max-w-[30ch] text-sm text-fog">
                      {c.description}
                    </p>
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest2 text-platinum transition group-hover:gap-3">
                      Enter <IconArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
