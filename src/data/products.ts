/**
 * Mock Shopify-shaped catalog for LUMINITE.
 * Mirrors Shopify Storefront API field names so the data layer can later be
 * swapped to Hydrogen / GraphQL with minimal changes.
 */

export type Money = { amount: number; currencyCode: "USD" };

export type ProductImage = {
  url: string;
  alt: string;
  width: number;
  height: number;
};

export type ProductVariant = {
  id: string;
  title: string;
  sku: string;
  size: string; // e.g. "50 ml"
  price: Money;
  compareAtPrice?: Money;
  availableForSale: boolean;
};

export type Note = {
  id: string;
  label: string;
  family: "top" | "heart" | "base";
  intensity: number; // 0..100
};

export type Hotspot = {
  id: string;
  title: string;
  description: string;
  // normalized coordinates on the hero product render
  x: number;
  y: number;
};

export type Product = {
  id: string;
  handle: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  story: string;
  family: "Amber" | "Oud" | "Aqua" | "Smoke" | "Floral" | "Chypre";
  gender: "Unisex" | "Feminine" | "Masculine";
  mood: string[];
  accentHex: string; // for UI lighting
  badge?: string;
  heroImage: ProductImage;
  gallery: ProductImage[];
  variants: ProductVariant[];
  notes: Note[];
  hotspots: Hotspot[];
  tags: string[];
  rating: number;
  reviews: number;
  featured?: boolean;
};

const img = (url: string, alt: string): ProductImage => ({
  url,
  alt,
  width: 1600,
  height: 2000,
});

export const products: Product[] = [
  {
    id: "prod_noctis_01",
    handle: "noctis-01",
    title: "NOCTIS 01",
    subtitle: "Obsidian Amber — Eau de Parfum",
    tagline: "A midnight architecture of amber, smoked oud, and liquid gold.",
    description:
      "NOCTIS 01 is an editorial composition built around an obsidian amber base, laced with smoked oud and a radiant metallic trail. Engineered in our Zurich atelier, it unfolds in three cinematic acts.",
    story:
      "Designed to feel like dusk in a monolithic city — cold surfaces warmed by slow embers. A perfume for those who move first, speak last.",
    family: "Amber",
    gender: "Unisex",
    mood: ["Nocturnal", "Magnetic", "Architectural"],
    accentHex: "#c9a96a",
    badge: "Signature",
    featured: true,
    heroImage: img(
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1600&q=80",
      "NOCTIS 01 bottle",
    ),
    gallery: [
      img(
        "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1600&q=80",
        "NOCTIS 01 side",
      ),
      img(
        "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=1600&q=80",
        "NOCTIS 01 macro",
      ),
      img(
        "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=1600&q=80",
        "NOCTIS 01 detail",
      ),
    ],
    variants: [
      {
        id: "var_noctis_50",
        title: "50 ml",
        sku: "NOCT-01-50",
        size: "50 ml",
        price: { amount: 320, currencyCode: "USD" },
        availableForSale: true,
      },
      {
        id: "var_noctis_100",
        title: "100 ml",
        sku: "NOCT-01-100",
        size: "100 ml",
        price: { amount: 520, currencyCode: "USD" },
        availableForSale: true,
      },
      {
        id: "var_noctis_200",
        title: "200 ml · Atelier",
        sku: "NOCT-01-200",
        size: "200 ml",
        price: { amount: 980, currencyCode: "USD" },
        compareAtPrice: { amount: 1100, currencyCode: "USD" },
        availableForSale: true,
      },
    ],
    notes: [
      { id: "bergamot", label: "Black Bergamot", family: "top", intensity: 70 },
      { id: "pink-pepper", label: "Pink Pepper", family: "top", intensity: 55 },
      { id: "iris", label: "Silver Iris", family: "heart", intensity: 82 },
      { id: "oud", label: "Smoked Oud", family: "heart", intensity: 95 },
      { id: "amber", label: "Obsidian Amber", family: "base", intensity: 100 },
      { id: "musk", label: "Metallic Musk", family: "base", intensity: 72 },
    ],
    hotspots: [
      {
        id: "hs_cap",
        title: "Milled Cap",
        description: "Solid-block aluminium, diamond-turned in Geneva.",
        x: 0.52,
        y: 0.08,
      },
      {
        id: "hs_collar",
        title: "Sensor Collar",
        description: "Haptic ring indicates remaining formula by touch.",
        x: 0.5,
        y: 0.28,
      },
      {
        id: "hs_glass",
        title: "Obsidian Glass",
        description: "Twice-tempered, vapor-deposited with a prismatic film.",
        x: 0.5,
        y: 0.6,
      },
      {
        id: "hs_base",
        title: "Anchor Base",
        description: "Machined counterweight — balanced to 2g tolerance.",
        x: 0.5,
        y: 0.92,
      },
    ],
    tags: ["nocturnal", "signature", "unisex", "amber"],
    rating: 4.9,
    reviews: 2841,
  },
  {
    id: "prod_aether_02",
    handle: "aether-02",
    title: "AETHER 02",
    subtitle: "Aqua Chrome — Parfum Concentré",
    tagline: "An ionized breath of sea salt, vetiver and chromed mandarin.",
    description:
      "AETHER 02 behaves like a liquid signal. A cold mandarin top folds into mineral vetiver and an ambergris accord that reads like polished chrome.",
    story:
      "Built in response to deep-water imagery. We wanted a skin scent that evoked high atmosphere — the quiet just before a storm.",
    family: "Aqua",
    gender: "Unisex",
    mood: ["Crystalline", "Quiet", "Weightless"],
    accentHex: "#7bf1d2",
    featured: true,
    heroImage: img(
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1600&q=80",
      "AETHER 02 bottle",
    ),
    gallery: [
      img(
        "https://images.unsplash.com/photo-1587017539504-67cfbddac569?auto=format&fit=crop&w=1600&q=80",
        "AETHER 02 side",
      ),
      img(
        "https://images.unsplash.com/photo-1588405748880-b434362febfa?auto=format&fit=crop&w=1600&q=80",
        "AETHER 02 macro",
      ),
    ],
    variants: [
      {
        id: "var_aether_50",
        title: "50 ml",
        sku: "AETH-02-50",
        size: "50 ml",
        price: { amount: 280, currencyCode: "USD" },
        availableForSale: true,
      },
      {
        id: "var_aether_100",
        title: "100 ml",
        sku: "AETH-02-100",
        size: "100 ml",
        price: { amount: 460, currencyCode: "USD" },
        availableForSale: true,
      },
    ],
    notes: [
      { id: "mandarin", label: "Chromed Mandarin", family: "top", intensity: 60 },
      { id: "salt", label: "Sea Salt", family: "top", intensity: 48 },
      { id: "vetiver", label: "Mineral Vetiver", family: "heart", intensity: 76 },
      { id: "lotus", label: "White Lotus", family: "heart", intensity: 40 },
      { id: "ambergris", label: "Chrome Ambergris", family: "base", intensity: 84 },
      { id: "musk-w", label: "White Musk", family: "base", intensity: 55 },
    ],
    hotspots: [
      {
        id: "hs_a_cap",
        title: "Mirror Cap",
        description: "PVD-coated, frost-finished on the inside.",
        x: 0.5,
        y: 0.12,
      },
      {
        id: "hs_a_body",
        title: "Halo Glass",
        description: "Cast with a centered halo lens that refracts light.",
        x: 0.5,
        y: 0.55,
      },
    ],
    tags: ["fresh", "unisex", "aqua"],
    rating: 4.8,
    reviews: 1523,
  },
  {
    id: "prod_velvetis_03",
    handle: "velvetis-03",
    title: "VELVETIS 03",
    subtitle: "Rose Smoke — Extrait",
    tagline: "A burnt-rose and tobacco leaf study, wrapped in suede.",
    description:
      "VELVETIS 03 is our most tactile composition. Turkish rose absolute is set against a charred tobacco heart, finished with a plush suede accord.",
    story:
      "We drew from brutalist interiors and vintage auto upholstery — a perfume that feels stitched rather than worn.",
    family: "Smoke",
    gender: "Unisex",
    mood: ["Plush", "Smoky", "Romantic"],
    accentHex: "#bf8cff",
    badge: "New",
    heroImage: img(
      "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=1600&q=80",
      "VELVETIS 03 bottle",
    ),
    gallery: [
      img(
        "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1600&q=80",
        "VELVETIS 03 side",
      ),
      img(
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1600&q=80",
        "VELVETIS 03 macro",
      ),
    ],
    variants: [
      {
        id: "var_velv_30",
        title: "30 ml · Extrait",
        sku: "VELV-03-30",
        size: "30 ml",
        price: { amount: 390, currencyCode: "USD" },
        availableForSale: true,
      },
      {
        id: "var_velv_75",
        title: "75 ml · Extrait",
        sku: "VELV-03-75",
        size: "75 ml",
        price: { amount: 740, currencyCode: "USD" },
        availableForSale: true,
      },
    ],
    notes: [
      { id: "saffron", label: "Saffron", family: "top", intensity: 68 },
      { id: "rose", label: "Turkish Rose Absolute", family: "heart", intensity: 92 },
      { id: "tobacco", label: "Charred Tobacco", family: "heart", intensity: 78 },
      { id: "suede", label: "Black Suede", family: "base", intensity: 88 },
      { id: "benzoin", label: "Benzoin", family: "base", intensity: 64 },
    ],
    hotspots: [
      {
        id: "hs_v_cap",
        title: "Suede Cap",
        description: "Wrapped in Nappa leather, hand-stitched in Florence.",
        x: 0.5,
        y: 0.11,
      },
    ],
    tags: ["smoky", "rose", "extrait"],
    rating: 4.95,
    reviews: 987,
  },
  {
    id: "prod_orion_04",
    handle: "orion-04",
    title: "ORION 04",
    subtitle: "Vetiver Halo — Eau de Parfum",
    tagline: "A cold vetiver spine, polished with frankincense and iris.",
    description:
      "ORION 04 traces a clean vertical line from mineral vetiver up to frankincense smoke. Dry, architectural, quietly luminous.",
    story:
      "Inspired by astronomical architecture and observatory interiors. A scent for precise, cold mornings.",
    family: "Chypre",
    gender: "Masculine",
    mood: ["Clean", "Vertical", "Luminous"],
    accentHex: "#d6d6dc",
    heroImage: img(
      "https://images.unsplash.com/photo-1587017539504-67cfbddac569?auto=format&fit=crop&w=1600&q=80",
      "ORION 04 bottle",
    ),
    gallery: [
      img(
        "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=1600&q=80",
        "ORION 04 side",
      ),
    ],
    variants: [
      {
        id: "var_orion_50",
        title: "50 ml",
        sku: "ORIO-04-50",
        size: "50 ml",
        price: { amount: 260, currencyCode: "USD" },
        availableForSale: true,
      },
      {
        id: "var_orion_100",
        title: "100 ml",
        sku: "ORIO-04-100",
        size: "100 ml",
        price: { amount: 430, currencyCode: "USD" },
        availableForSale: true,
      },
    ],
    notes: [
      { id: "grapefruit", label: "Grapefruit", family: "top", intensity: 58 },
      { id: "vetiver-h", label: "Haitian Vetiver", family: "heart", intensity: 90 },
      { id: "iris-silver", label: "Silver Iris", family: "heart", intensity: 66 },
      { id: "frankincense", label: "Frankincense", family: "base", intensity: 72 },
      { id: "cedar", label: "White Cedar", family: "base", intensity: 60 },
    ],
    hotspots: [],
    tags: ["vetiver", "masculine", "clean"],
    rating: 4.85,
    reviews: 654,
  },
  {
    id: "prod_sirena_05",
    handle: "sirena-05",
    title: "SIRENA 05",
    subtitle: "Jasmine Static — Parfum",
    tagline: "Jasmine grandiflorum crossed with ozonic static and coconut husk.",
    description:
      "SIRENA 05 is a floral with a signal. Jasmine grandiflorum over a charged ozone accord and a light coconut husk, finished with white amber.",
    story:
      "A tribute to coastline transmission towers at night — floral, electric, quietly insistent.",
    family: "Floral",
    gender: "Feminine",
    mood: ["Radiant", "Electric", "Warm"],
    accentHex: "#f1d79a",
    heroImage: img(
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1600&q=80",
      "SIRENA 05 bottle",
    ),
    gallery: [
      img(
        "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1600&q=80",
        "SIRENA 05 side",
      ),
    ],
    variants: [
      {
        id: "var_sirena_50",
        title: "50 ml",
        sku: "SIRE-05-50",
        size: "50 ml",
        price: { amount: 310, currencyCode: "USD" },
        availableForSale: true,
      },
      {
        id: "var_sirena_100",
        title: "100 ml",
        sku: "SIRE-05-100",
        size: "100 ml",
        price: { amount: 500, currencyCode: "USD" },
        availableForSale: true,
      },
    ],
    notes: [
      { id: "ozone", label: "Static Ozone", family: "top", intensity: 62 },
      { id: "jasmine", label: "Jasmine Grandiflorum", family: "heart", intensity: 94 },
      { id: "coconut", label: "Coconut Husk", family: "heart", intensity: 48 },
      { id: "amber-w", label: "White Amber", family: "base", intensity: 70 },
      { id: "tonka", label: "Tonka", family: "base", intensity: 55 },
    ],
    hotspots: [],
    tags: ["floral", "feminine"],
    rating: 4.82,
    reviews: 1220,
  },
  {
    id: "prod_helion_06",
    handle: "helion-06",
    title: "HELION 06",
    subtitle: "Solar Oud — Eau de Parfum",
    tagline: "Saffron, solar oud, and a trail of honeyed benzoin.",
    description:
      "HELION 06 is our warmest composition. Saffron opens onto a solar oud treated to feel golden rather than dark, with a long honeyed benzoin drydown.",
    story:
      "A perfume tuned to the idea of heat as luxury — slow, patient, generous.",
    family: "Oud",
    gender: "Unisex",
    mood: ["Warm", "Regal", "Slow"],
    accentHex: "#f4a85b",
    heroImage: img(
      "https://images.unsplash.com/photo-1588405748880-b434362febfa?auto=format&fit=crop&w=1600&q=80",
      "HELION 06 bottle",
    ),
    gallery: [
      img(
        "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1600&q=80",
        "HELION 06 side",
      ),
    ],
    variants: [
      {
        id: "var_helion_50",
        title: "50 ml",
        sku: "HELI-06-50",
        size: "50 ml",
        price: { amount: 360, currencyCode: "USD" },
        availableForSale: true,
      },
      {
        id: "var_helion_100",
        title: "100 ml",
        sku: "HELI-06-100",
        size: "100 ml",
        price: { amount: 580, currencyCode: "USD" },
        availableForSale: true,
      },
    ],
    notes: [
      { id: "saffron-h", label: "Saffron", family: "top", intensity: 66 },
      { id: "oud-solar", label: "Solar Oud", family: "heart", intensity: 90 },
      { id: "rose-h", label: "Damask Rose", family: "heart", intensity: 70 },
      { id: "benzoin-h", label: "Honeyed Benzoin", family: "base", intensity: 80 },
    ],
    hotspots: [],
    tags: ["oud", "warm", "unisex"],
    rating: 4.88,
    reviews: 1104,
  },
];

export const collections = [
  {
    id: "col_signature",
    handle: "signature",
    title: "Signature",
    description:
      "Our core architecture — six compositions tuned to live together.",
    productHandles: products.map((p) => p.handle),
  },
  {
    id: "col_nocturne",
    handle: "nocturne",
    title: "Nocturne",
    description: "Designed for after-hours presence.",
    productHandles: ["noctis-01", "velvetis-03", "helion-06"],
  },
  {
    id: "col_daylight",
    handle: "daylight",
    title: "Daylight",
    description: "Cold, crystalline, skin-close.",
    productHandles: ["aether-02", "orion-04", "sirena-05"],
  },
];

export function getProductByHandle(handle: string): Product | undefined {
  return products.find((p) => p.handle === handle);
}

export function getCollectionByHandle(handle: string) {
  const col = collections.find((c) => c.handle === handle);
  if (!col) return undefined;
  return {
    ...col,
    products: col.productHandles
      .map(getProductByHandle)
      .filter((p): p is Product => Boolean(p)),
  };
}

export function getFeaturedProduct(): Product {
  return products.find((p) => p.featured) ?? products[0];
}
