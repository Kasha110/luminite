export type Review = {
  id: string;
  author: string;
  handle: string;
  location: string;
  rating: number;
  quote: string;
  product: string;
  date: string;
};

export const reviews: Review[] = [
  {
    id: "rev_01",
    author: "Mariana V.",
    handle: "@marianav",
    location: "Mexico City",
    rating: 5,
    quote:
      "It smells the way a film looks. I get stopped in elevators. Seriously.",
    product: "NOCTIS 01",
    date: "2025-11-14",
  },
  {
    id: "rev_02",
    author: "Jonas L.",
    handle: "@jonasleclair",
    location: "Paris",
    rating: 5,
    quote:
      "AETHER 02 is the closest thing I’ve found to wearing cold architecture.",
    product: "AETHER 02",
    date: "2025-12-03",
  },
  {
    id: "rev_03",
    author: "Priya R.",
    handle: "@priyar",
    location: "Mumbai",
    rating: 4.9,
    quote:
      "VELVETIS 03 lasts through a full day of flights. The suede drydown is ridiculous.",
    product: "VELVETIS 03",
    date: "2026-01-20",
  },
  {
    id: "rev_04",
    author: "Adeola K.",
    handle: "@adeola.k",
    location: "Lagos",
    rating: 5,
    quote:
      "Packaging feels like unboxing hardware. The scent itself is the real thing though.",
    product: "HELION 06",
    date: "2026-02-11",
  },
  {
    id: "rev_05",
    author: "Tomás D.",
    handle: "@tomasd",
    location: "Buenos Aires",
    rating: 5,
    quote:
      "My third bottle of ORION 04. It's quiet on me and people keep asking.",
    product: "ORION 04",
    date: "2026-03-02",
  },
];

export const press = [
  "VOGUE",
  "WIRED",
  "GQ",
  "HIGHSNOBIETY",
  "DEZEEN",
  "ELLE",
  "MONOCLE",
  "WALLPAPER*",
];

export const metrics = [
  { label: "Bottles shipped", value: 842_000 },
  { label: "Countries", value: 62 },
  { label: "Avg. rating", value: 4.9 },
  { label: "Artisans", value: 38 },
];
