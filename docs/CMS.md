# CMS

LUMINITE keeps commerce data in Shopify and optionally leans on a headless CMS for editorial content.

## Source of truth

| Concern                       | System                | Why                                  |
| ----------------------------- | --------------------- | ------------------------------------ |
| Products, variants, inventory | Shopify               | Commerce operations, tax, checkout   |
| Collections, editorial meta   | Shopify metafields    | Colocated with the product record    |
| Journal, lookbooks, films     | Sanity (optional)     | Rich editorial workflow              |
| Reviews                       | Yotpo / Judge.me      | Built-in moderation + media review   |

## Minimal approach (Shopify-only)

Use metafields (see [`SHOPIFY.md`](./SHOPIFY.md)). Long-form editorial → Shopify Online Store pages with a custom template.

## Preferred approach (Shopify + Sanity)

```
┌────────────────────┐          ┌──────────────────┐
│ Shopify (catalog)  │ ───SKU──▶│ Sanity Reference │
│  - products        │          │  Product ↔ Story │
│  - variants        │          │  Lookbook        │
│  - collections     │          │  Journal         │
└────────────────────┘          └──────────────────┘
         ▲                                 │
         │            webhooks             ▼
         └──────────── ISR / revalidate ──────────────▶ Next.js
```

### Sanity document types

- `journalEntry` — title, hero image, body (portable text), publishedAt
- `lookbook` — title, films, productReferences[]
- `film` — title, src, poster, credits
- `atelierPage` — story paragraphs (about page)

Each content doc references products by handle for easy cross-linking.

## Image CDN

- Shopify CDN for product photography.
- Sanity CDN for editorial media.
- Both consumed through `next/image` with `remotePatterns` configured.
