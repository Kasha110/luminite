import { products, type Product } from "@/data/products";

export type Preferences = {
  mood: string; // e.g. "Nocturnal"
  family: Product["family"] | "Any";
  intensity: number; // 0..100 (0 = skin scent, 100 = statement)
  season: "Cold" | "Warm" | "Any";
  budget: number; // max from-price
};

export type Recommendation = {
  product: Product;
  score: number; // 0..100
  reasoning: string[];
};

/**
 * Deterministic client-side "AI" scoring — demo-friendly stand-in for a
 * real LLM pipeline. Each rule is tunable and explainable, which matches
 * how a good recommender actually feels at the product level.
 */
export function recommend(prefs: Preferences, topK = 3): Recommendation[] {
  const scored: Recommendation[] = products.map((p) => {
    const reasoning: string[] = [];
    let score = 50;

    // Mood alignment
    if (prefs.mood && p.mood.some((m) => m.toLowerCase() === prefs.mood.toLowerCase())) {
      score += 22;
      reasoning.push(`Mood match · ${prefs.mood}`);
    } else if (prefs.mood && p.mood.some((m) => similar(m, prefs.mood))) {
      score += 10;
      reasoning.push(`Adjacent mood · ${prefs.mood}`);
    }

    // Family
    if (prefs.family !== "Any") {
      if (p.family === prefs.family) {
        score += 18;
        reasoning.push(`Family · ${p.family}`);
      } else {
        score -= 8;
      }
    }

    // Intensity mapping — heavy base notes → statement, aqua → skin
    const statementFamilies: Product["family"][] = ["Oud", "Amber", "Smoke"];
    const skinFamilies: Product["family"][] = ["Aqua", "Chypre"];
    const productIntensity = statementFamilies.includes(p.family)
      ? 85
      : skinFamilies.includes(p.family)
      ? 35
      : 60;
    const delta = 100 - Math.abs(productIntensity - prefs.intensity);
    score += delta * 0.12;
    if (delta > 80) reasoning.push(`Intensity tuned · ${prefs.intensity}`);

    // Season
    if (prefs.season !== "Any") {
      const warm: Product["family"][] = ["Amber", "Oud", "Smoke"];
      const cold: Product["family"][] = ["Aqua", "Chypre", "Floral"];
      if (
        (prefs.season === "Warm" && warm.includes(p.family)) ||
        (prefs.season === "Cold" && cold.includes(p.family))
      ) {
        score += 10;
        reasoning.push(`${prefs.season} season fit`);
      }
    }

    // Budget
    const from = Math.min(...p.variants.map((v) => v.price.amount));
    if (from <= prefs.budget) {
      reasoning.push(`Within budget from $${from}`);
    } else {
      score -= 15;
    }

    // Global quality boost
    score += (p.rating - 4.5) * 10;

    return {
      product: p,
      score: Math.max(0, Math.min(100, Math.round(score))),
      reasoning,
    };
  });

  return scored.sort((a, b) => b.score - a.score).slice(0, topK);
}

function similar(a: string, b: string) {
  const A = a.toLowerCase();
  const B = b.toLowerCase();
  return A.includes(B) || B.includes(A);
}

export const MOODS = [
  "Nocturnal",
  "Magnetic",
  "Architectural",
  "Crystalline",
  "Quiet",
  "Weightless",
  "Plush",
  "Smoky",
  "Romantic",
  "Clean",
  "Vertical",
  "Luminous",
  "Radiant",
  "Electric",
  "Warm",
  "Regal",
  "Slow",
] as const;
