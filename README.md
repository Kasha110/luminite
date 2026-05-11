# LUMINITE

> A cinematic, futuristic luxury perfume storefront — engineered like hardware.

LUMINITE is a production-shaped reference implementation of a premium Shopify-compatible storefront. It targets the design bar of Apple Vision Pro, Nothing.tech, Neuralink, and Awwwards-winning commerce sites.

**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · React Three Fiber · Framer Motion · Lenis · Zustand · GSAP

---

## Quick start

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
npm run typecheck # tsc --noEmit
```

Node 20+ recommended.

---

## Highlights

- **Live WebGL hero** — a fully procedural perfume bottle in R3F; mouse-reactive aurora, animated reveal typography, HUD overlay
- **Scroll-driven exploded view** — sticky 3D teardown synchronised to scroll via a `MotionValue` → r3f bridge
- **Cinematic transitions** — Lenis smooth scroll, Framer's `AnimatePresence` per-route, layered spring easings (`cubic-bezier(0.22, 1, 0.36, 1)`)
- **Cart & wishlist** — persistent Zustand store, animated slide-in drawer, optimistic cart additions
- **4-step checkout** — Delivery → Shipping → Payment → Review, with a final cinematic confirmation screen
- **AI Concierge** — `/ai` conversational 4-question flow with a transparent scoring engine (`src/lib/ai.ts`)
- **Editorial typography** — Cormorant Garamond display, Inter body, JetBrains Mono UI
- **Metallic gradient + obsidian palette** — dark-first, aurum-gold highlight, plasma/neon accents
- **Fully responsive** — mobile hero, fullscreen mobile menu, touch-friendly hit areas, `prefers-reduced-motion` honoured
- **Static-generated product & collection pages** (`generateStaticParams`)

---

## Pages

| Route                       | Purpose                                           |
| --------------------------- | ------------------------------------------------- |
| `/`                         | Cinematic homepage (hero, storytelling, features, reel, social proof, CTA) |
| `/collections`              | All collections index                             |
| `/collections/[handle]`     | Filtered, sorted, animated collection grid        |
| `/products/[handle]`        | PDP with 3D viewer + hotspots + notes pyramid     |
| `/cart`                     | Full-page bag with cross-sell                     |
| `/checkout`                 | Multi-step checkout with confirmation             |
| `/about`                    | Atelier story, philosophy, sustainability, journal |
| `/contact`                  | Channels, form, FAQ                               |
| `/ai`                       | AI Concierge recommendation flow                  |

---

## Further reading

- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — folder layout, rendering model, data flow
- [`docs/SHOPIFY.md`](./docs/SHOPIFY.md) — Storefront/Hydrogen integration plan, schema, webhooks
- [`docs/MOTION.md`](./docs/MOTION.md) — motion system, easing tokens, scroll orchestration
- [`docs/CMS.md`](./docs/CMS.md) — editorial content model (metafields + optional Sanity)
- [`docs/SEO.md`](./docs/SEO.md) — SEO, structured data, performance budgets
- [`docs/CRO.md`](./docs/CRO.md) — conversion strategy
