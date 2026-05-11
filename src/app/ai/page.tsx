import type { Metadata } from "next";
import { AIConcierge } from "@/components/ai/AIConcierge";

export const metadata: Metadata = {
  title: "AI Concierge",
  description:
    "Describe how you want to feel. Our concierge composes a shortlist of three perfumes tuned to you.",
};

export default function AIPage() {
  return <AIConcierge />;
}
