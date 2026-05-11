# Architecture

## Folder layout

```
src/
├── app/                        # Next.js App Router
│   ├── layout.tsx              # Root layout (fonts, smooth scroll, nav, footer, cart drawer)
│   ├── page.tsx                # Homepage
│   ├── not-found.tsx
│   ├── ai/page.tsx             # AI Concierge
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── cart/page.tsx
│   ├── checkout/page.tsx
│   ├── collections/
│   │   ├── page.tsx            # Index
│   │   └── [handle]/page.tsx   # Filtered collection
│   └── products/[handle]/page.tsx
├── components/
│   ├── ai/AIConcierge.tsx
│   ├── cart/CartView.tsx
│   ├── checkout/CheckoutView.tsx
│   ├── forms/ContactForm.tsx
│   ├── home/                   # Home sections
│   │   ├── Hero.tsx
│   │   ├── Storytelling.tsx
│   │   ├── Features.tsx
│   │   ├── VideoShowcase.tsx
│   │   ├── FeaturedProducts.tsx
│   │   ├── SocialProof.tsx
│   │   └── CTASection.tsx
│   ├── layout/                 # Shell
│   │   ├── Navigation.tsx
│   │   ├── Footer.tsx
│   │   ├── CartDrawer.tsx
│   │   ├── AnnouncementBar.tsx
│   │   └── ScrollProgress.tsx
│   ├── product/                # PDP
│   │   ├── ProductViewer.tsx
│   │   ├── ProductBuy.tsx
│   │   └── NotePyramid.tsx
│   ├── providers/SmoothScroll.tsx
│   ├── shop/                   # Grid
│   │   ├── CollectionView.tsx
│   │   └── ProductCard.tsx
│   ├── three/                  # WebGL
│   │   ├── Bottle.tsx
│   │   └── BottleStage.tsx
│   └── ui/                     # Primitive UI
│       ├── Icon.tsx
│       └── Logo.tsx
├── data/                       # Shopify-shaped mock data
│   ├── products.ts
│   └── reviews.ts
├── lib/                        # Pure helpers
│   ├── cn.ts
│   ├── format.ts
│   └── ai.ts                   # Recommendation engine
├── store/cart.ts               # Zustand store (cart + wishlist)
└── styles/globals.css
```

## Rendering model

- **App Router + Server Components by default.** Every page is SSG where possible.
- **`generateStaticParams`** for PDPs (`/products/[handle]`) and collection pages (`/collections/[handle]`) pre-renders every product/collection at build time.
- **Selective "use client"** on interactive islands: `Navigation`, `CartDrawer`, `ProductViewer`, `AIConcierge`, `CollectionView`. This keeps the JS payload lean while enabling motion and 3D where needed.
- **`dynamic(..., { ssr: false })`** wraps any component that mounts `<Canvas>`. R3F must not render server-side.
- **Image optimization** via `next/image`. `remotePatterns` allows `cdn.shopify.com` and demo sources.

## Data flow

```
Product source ─► src/data/products.ts ─► React tree (RSC) ─► Client islands
                                                    │
                                                    └─► Zustand (cart) ─► CartDrawer / CartView / CheckoutView
```

The data layer deliberately mirrors the Shopify Storefront GraphQL schema (handles, variants, Money, images). Replacing it is a single-file swap — see [`docs/SHOPIFY.md`](./SHOPIFY.md).

## State

| Concern            | Owner                              | Persistence           |
| ------------------ | ---------------------------------- | --------------------- |
| Cart & wishlist    | `useCart` (Zustand + persist)      | `localStorage` key `luminite-cart` |
| Filter/sort        | Local component state              | URL-ready (easy to hoist) |
| Checkout steps     | Local component state              | Ephemeral             |
| AI preferences     | Local component state              | Ephemeral             |
| Smooth scroll      | Lenis singleton (SmoothScroll provider) | n/a             |

## Performance budgets

| Metric       | Target            |
| ------------ | ----------------- |
| LCP          | < 2.0s on 4G Moto G |
| TBT          | < 200ms           |
| JS on home   | < 220 KB gzip     |
| Hero 3D      | < 60 draw calls   |
| Images       | AVIF/WebP via `next/image`, lazy by default |

The Bottle mesh is composed of primitives (no GLTF download); the only large asset is the optional drei `Environment` HDR, which can be swapped to a solid lighting rig if offline builds are required.
