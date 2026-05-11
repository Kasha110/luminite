"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IconArrowRight, IconCheck } from "@/components/ui/Icon";

const topics = ["General", "Press", "Wholesale", "Refills", "Visit"] as const;

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [topic, setTopic] = useState<(typeof topics)[number]>("General");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="card-bevel rounded-3xl p-6 md:p-10"
    >
      <div className="eyebrow">New message</div>

      <div className="mt-6 flex flex-wrap gap-2">
        {topics.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTopic(t)}
            className={`rounded-full border px-4 py-1.5 font-mono text-[10px] uppercase tracking-widest2 transition ${
              topic === t
                ? "border-aurum/60 bg-metallic-gold text-obsidian"
                : "border-white/10 bg-white/[0.02] text-fog hover:text-platinum"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Field label="Name" name="name" />
        <Field label="Email" name="email" type="email" />
        <Field label="Subject" name="subject" className="md:col-span-2" />
        <div className="md:col-span-2">
          <div className="eyebrow">Message</div>
          <textarea
            name="message"
            rows={6}
            placeholder="Tell us what you want us to know…"
            className="mt-3 w-full rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-sm text-platinum placeholder:text-fog focus:border-aurum/60 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <p className="text-xs text-fog">
          We answer every message within 1 working day.
        </p>
        <motion.button
          type="submit"
          whileTap={{ scale: 0.98 }}
          className="btn btn-primary"
        >
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.span
                key="ok"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="inline-flex items-center gap-2"
              >
                <IconCheck size={14} /> Message received
              </motion.span>
            ) : (
              <motion.span
                key="send"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="inline-flex items-center gap-2"
              >
                Send <IconArrowRight size={14} />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  className,
}: {
  label: string;
  name: string;
  type?: string;
  className?: string;
}) {
  return (
    <label className={className}>
      <span className="eyebrow">{label}</span>
      <input
        name={name}
        type={type}
        className="mt-3 w-full rounded-full border border-white/10 bg-white/[0.02] px-5 py-3 text-sm text-platinum placeholder:text-fog focus:border-aurum/60 focus:outline-none"
        placeholder={label}
        autoComplete="off"
      />
    </label>
  );
}
