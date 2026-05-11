"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IconArrowRight, IconCheck } from "@/components/ui/Icon";

export function NewsletterForm() {
  const [sent, setSent] = useState(false);
  return (
    <form
      className="glass mt-8 flex w-full max-w-md items-center gap-2 rounded-full p-1.5"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <label htmlFor="nl-email" className="sr-only">
        Email
      </label>
      <input
        id="nl-email"
        type="email"
        required
        placeholder="you@studio.com"
        className="flex-1 bg-transparent px-4 py-2 text-sm text-platinum placeholder:text-fog focus:outline-none"
        disabled={sent}
      />
      <motion.button
        whileTap={{ scale: 0.97 }}
        type="submit"
        className="btn btn-primary !px-5 !py-2 text-[10px]"
      >
        <AnimatePresence mode="wait" initial={false}>
          {sent ? (
            <motion.span
              key="ok"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="inline-flex items-center gap-2"
            >
              <IconCheck size={12} /> Subscribed
            </motion.span>
          ) : (
            <motion.span
              key="send"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="inline-flex items-center gap-2"
            >
              Subscribe <IconArrowRight size={12} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </form>
  );
}
