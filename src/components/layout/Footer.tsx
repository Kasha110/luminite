import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { NewsletterForm } from "@/components/layout/NewsletterForm";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "Signature", href: "/collections/signature" },
      { label: "Nocturne", href: "/collections/nocturne" },
      { label: "Daylight", href: "/collections/daylight" },
      { label: "Gift Sets", href: "/collections/signature" },
    ],
  },
  {
    title: "Atelier",
    links: [
      { label: "About", href: "/about" },
      { label: "Formulation", href: "/about#formulation" },
      { label: "Sustainability", href: "/about#sustainability" },
      { label: "Journal", href: "/about#journal" },
    ],
  },
  {
    title: "Care",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Shipping & Returns", href: "/contact#shipping" },
      { label: "Refills", href: "/contact#refills" },
      { label: "AI Concierge", href: "/ai" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/5 bg-obsidian/60">
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-aurum/40 to-transparent" />

      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10">
        <div className="grid gap-12 md:grid-cols-[1.2fr,2fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-[36ch] text-sm text-fog">
              LUMINITE is an independent perfume atelier engineering
              compositions at the intersection of scent, material, and
              cinematic experience.
            </p>

            <NewsletterForm />
            <p className="mt-3 font-mono text-[10px] uppercase tracking-widest2 text-fog">
              No noise. Only drops & releases. ~1 / mo.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
            {columns.map((c) => (
              <div key={c.title}>
                <div className="eyebrow">{c.title}</div>
                <ul className="mt-5 space-y-3">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-sm text-platinum transition hover:text-aurumHi"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-6 border-t border-white/5 pt-8 font-mono text-[10px] uppercase tracking-widest2 text-fog md:flex-row">
          <div>© {new Date().getFullYear()} LUMINITE Atelier · Zurich</div>
          <div className="flex gap-6">
            <Link href="/contact">Privacy</Link>
            <Link href="/contact">Terms</Link>
            <Link href="/contact">Accessibility</Link>
          </div>
          <div className="flex items-center gap-2">
            <span className="dot bg-neon" />
            All systems quiet
          </div>
        </div>
      </div>
    </footer>
  );
}
