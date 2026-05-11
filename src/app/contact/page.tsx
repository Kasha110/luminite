import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach the LUMINITE atelier — for press, wholesale, refills, or a quiet conversation about scent.",
};

const channels = [
  { label: "Atelier", value: "Zurich, CH · Zürichbergstrasse 204" },
  { label: "Hours", value: "Mon – Fri · 10 – 18 CET" },
  { label: "Email", value: "hello@luminite.studio" },
  { label: "Press", value: "press@luminite.studio" },
  { label: "Wholesale", value: "trade@luminite.studio" },
  { label: "Phone", value: "+41 44 000 00 07" },
];

const faqs = [
  {
    q: "Where do you ship?",
    a: "Everywhere. Carbon-neutral courier to 62 countries. Complimentary on orders over $200.",
  },
  {
    q: "How does the refill program work?",
    a: "Send the empty bottle back in the provided sleeve. We refill, re-seal, re-engrave, and return it.",
  },
  {
    q: "Are your compositions vegan & cruelty-free?",
    a: "Yes. Every ingredient is plant- or lab-sourced, never tested on animals.",
  },
  {
    q: "Can I visit the atelier?",
    a: "By appointment. Email concierge@luminite.studio with a preferred date.",
  },
];

export default function ContactPage() {
  return (
    <div className="pt-[calc(var(--nav-height)+32px)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <header className="mb-16 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <div className="eyebrow">Contact</div>
            <h1 className="display-hero mt-3">
              <span className="metallic-text">Say</span>{" "}
              <span className="italic-accent">something.</span>
            </h1>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-fog md:col-span-5 md:text-base">
            Press, wholesale, refills, or a quiet conversation about scent —
            we answer every message within a working day.
          </p>
        </header>

        <div className="grid gap-10 md:grid-cols-12">
          <aside className="md:col-span-4">
            <ul className="space-y-5">
              {channels.map((c) => (
                <li
                  key={c.label}
                  className="border-b border-white/5 pb-4 font-mono text-sm"
                >
                  <div className="text-[10px] uppercase tracking-widest2 text-fog">
                    {c.label}
                  </div>
                  <div className="mt-1 text-platinum">{c.value}</div>
                </li>
              ))}
            </ul>

            <div id="shipping" className="mt-10 rounded-2xl border border-white/5 bg-white/[0.02] p-6">
              <div className="eyebrow">Shipping</div>
              <p className="mt-3 text-sm leading-relaxed text-fog">
                Orders dispatch within 48 hours. 30-day returns on unopened
                compositions.
              </p>
            </div>
          </aside>

          <section className="md:col-span-8">
            <ContactForm />
          </section>
        </div>

        <section id="refills" className="mt-32">
          <div className="eyebrow">FAQ</div>
          <h2 className="display-lg mt-3 max-w-[20ch]">
            Quiet <span className="italic-accent">answers.</span>
          </h2>

          <ul className="mt-10 grid gap-3 md:grid-cols-2">
            {faqs.map((f) => (
              <li
                key={f.q}
                className="rounded-2xl border border-white/5 bg-white/[0.02] p-6"
              >
                <div className="font-display text-xl text-platinum">{f.q}</div>
                <p className="mt-2 text-sm leading-relaxed text-fog">{f.a}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="py-24" />
      </div>
    </div>
  );
}
