# SEO

## Metadata

- `generateMetadata` on every dynamic route (`/products/[handle]`, `/collections/[handle]`) sets title, description, OpenGraph, Twitter.
- Root `layout.tsx` provides a `title.template` (`%s · LUMINITE`) and a metadata base URL.
- All pages are statically generated where possible.

## Structured data

Add JSON-LD in the relevant page's `<Script type="application/ld+json">` block (or via `metadata.other`):

- **Product** (`@type: Product`) — title, image, description, brand (`LUMINITE`), offers, aggregateRating.
- **Organization** — logo, sameAs, contactPoint.
- **BreadcrumbList** — home → collection → product.
- **Article** — for journal entries.

Example product JSON-LD:

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "NOCTIS 01",
  "image": "https://.../noctis.jpg",
  "description": "A midnight architecture of amber…",
  "brand": { "@type": "Brand", "name": "LUMINITE" },
  "offers": {
    "@type": "AggregateOffer",
    "priceCurrency": "USD",
    "lowPrice": "320",
    "highPrice": "980",
    "offerCount": 3
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "2841"
  }
}
```

## Technical

- Canonical URLs via Next's built-in `metadata.alternates.canonical`.
- `robots.txt` and `sitemap.xml` via `app/robots.ts` and `app/sitemap.ts` (easy to add from `products` + `collections`).
- Semantic HTML: every page has a single `<h1>`, section hierarchy follows visual hierarchy.
- Image `alt` text sourced from product data (`product.heroImage.alt`).
- Preload fonts via `next/font` with `display: "swap"`.

## Performance

| Metric | Target | Primary lever                        |
| ------ | ------ | ------------------------------------ |
| LCP    | < 2.0s | Preloaded hero image + font swap     |
| INP    | < 200ms| Client boundaries only where needed  |
| CLS    | < 0.05 | Fixed aspect ratios on all media     |

Avoid loading three.js on routes that don't need it. `BottleStage` is dynamically imported and `ssr: false`.

## Accessibility

- Every icon button has `aria-label`.
- Cart drawer uses `role="dialog"` and an `aria-label`.
- Motion respects `prefers-reduced-motion` globally.
- Colour contrast: body text `#d6d6dc` on `#050507` ≈ 14:1.
- Focus styles preserved (never `outline: none` without a replacement).
