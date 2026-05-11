# Shopify / Hydrogen integration plan

The codebase ships with a Shopify-shaped mock catalog so it runs standalone for design review. Switching to live Shopify is a targeted change:

1. Replace `src/data/products.ts` with a GraphQL client.
2. Map the Storefront API response to the existing `Product` / `ProductVariant` / `Money` types.
3. Add a cart mutation layer that mirrors the existing `useCart` API shape.

The UI components do not import raw fetchers — they consume the typed domain model, so swapping the source does not touch any page.

---

## Storefront API queries

### Product (for `/products/[handle]`)

```graphql
query ProductByHandle($handle: String!) {
  product(handle: $handle) {
    id
    handle
    title
    description
    tags
    vendor
    productType
    featuredImage { url altText width height }
    images(first: 8) { nodes { url altText width height } }
    variants(first: 20) {
      nodes {
        id
        title
        sku
        availableForSale
        price { amount currencyCode }
        compareAtPrice { amount currencyCode }
        selectedOptions { name value }
      }
    }
    metafields(identifiers: [
      { namespace: "luminite", key: "family" }
      { namespace: "luminite", key: "gender" }
      { namespace: "luminite", key: "mood" }
      { namespace: "luminite", key: "story" }
      { namespace: "luminite", key: "accent_hex" }
      { namespace: "luminite", key: "notes" }
      { namespace: "luminite", key: "hotspots" }
    ]) {
      key
      value
    }
  }
}
```

### Collection (for `/collections/[handle]`)

```graphql
query CollectionByHandle($handle: String!) {
  collection(handle: $handle) {
    id
    title
    description
    handle
    products(first: 24) {
      nodes { ...ProductCardFields }
    }
  }
}
```

### Cart

```graphql
mutation CartCreate($lines: [CartLineInput!]) {
  cartCreate(input: { lines: $lines }) { cart { id checkoutUrl ... } }
}
mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) { ... }
mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) { ... }
mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) { ... }
```

The `useCart` Zustand store already exposes a symmetric API (`addItem`, `updateQuantity`, `removeItem`, `clear`). Replace it with a thin wrapper around these mutations while keeping identical method names.

---

## Metafields

LUMINITE's editorial data (story, mood, accent colour, notes, hotspots) lives in Shopify metafields under the namespace `luminite`.

| Namespace/Key         | Type                   | Purpose                               |
| --------------------- | ---------------------- | ------------------------------------- |
| `luminite.family`     | `single_line_text`     | `Amber`, `Oud`, `Aqua`, `Smoke`, …    |
| `luminite.gender`     | `single_line_text`     | `Unisex`, `Feminine`, `Masculine`     |
| `luminite.mood`       | `list.single_line_text`| Mood tags (`Nocturnal`, …)            |
| `luminite.story`      | `multi_line_text`      | PDP atelier story                     |
| `luminite.tagline`    | `single_line_text`     | Hero tagline                          |
| `luminite.accent_hex` | `color`                | Accent for UI lighting                |
| `luminite.badge`      | `single_line_text`     | Badge copy (`Signature`, `New`)       |
| `luminite.notes`      | `json`                 | `[{ id, label, family, intensity }]`  |
| `luminite.hotspots`   | `json`                 | `[{ id, title, description, x, y }]`  |

The JSON schemas mirror the TypeScript types in `src/data/products.ts`. Validate in CI with Zod.

---

## Hydrogen / Oxygen

For deployment on Shopify Hydrogen / Oxygen:

- The `app/` directory maps cleanly to Hydrogen's Remix routes.
- Replace `next/image` with Hydrogen's `Image` primitive (same contract).
- Replace `next/font` with Hydrogen's font loading primitive or the `<Link rel="preload">` pattern.
- Use Hydrogen's session-bound `cartId` instead of `localStorage` persistence; keep the `useCart` client shape.

---

## Webhooks

| Webhook                        | Action                          |
| ------------------------------ | ------------------------------- |
| `products/update`              | Invalidate ISR cache for PDP    |
| `products/delete`              | Rebuild `generateStaticParams`  |
| `collections/update`           | Invalidate collection page      |
| `inventory_levels/update`      | Recalculate PDP availability    |
| `orders/paid`                  | Trigger post-purchase email     |

Use `on-demand revalidation` via `revalidatePath("/products/[handle]")`.

---

## Checkout

Until full Hydrogen is wired, the `/checkout` page is a visual prototype. In production:

1. On "Place order", call `cartCreate` + `cartLinesAdd` to produce `cart.checkoutUrl`.
2. Redirect to `cart.checkoutUrl`, which is Shopify's fully-managed checkout.
3. OR keep the custom UI and use the Storefront API's `checkoutCreate` → `checkoutCompleteWithCreditCardV2` flow (subject to Shopify's recent API deprecations — confirm currency of docs at build time).

The cinematic confirmation screen becomes the `/checkout/success` landing target after Shopify redirects back.
