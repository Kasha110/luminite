# Conversion optimization

LUMINITE is "Awwwards-meets-commerce": cinematic _and_ designed for purchase. Every ornament has a CRO rationale.

## Principles

1. **Spectacle that sells.** Motion earns its keep by clarifying value — the exploded 3D view functions as a spec sheet.
2. **Price legibility.** Metallic price typography makes the money visible, never hidden in ornamental copy.
3. **Fewer decisions.** Three variant sizes, three shipping tiers, three payment options.
4. **Reciprocity.** Complimentary carbon-neutral courier, refill program, 30-day returns — surfaced next to every CTA.
5. **Social proof at the moment of choice.** Rating + review count on card, aggregate on PDP, quotes on homepage.

## Tactical surfaces

| Surface                       | Tactic                                               |
| ----------------------------- | ---------------------------------------------------- |
| Homepage hero CTA             | Primary action ("Discover NOCTIS 01") + soft assist ("Match my scent") |
| Announcement bar              | Reinforces shipping + drops without noise            |
| Product card                  | Hover reveals top notes — answers "what does it smell like?" before click |
| PDP variant buttons           | Highlight active variant with check-mark + aurum border |
| PDP Add-to-bag                | Animated swap to "Added" state — prevents duplicate clicks |
| Cart drawer                   | Full-height, above the fold, CTA always visible      |
| Free shipping threshold       | Currently unconditional — can be swapped to "$200+ complimentary" progress bar |
| Checkout progress             | Four pills visible at all times; lost progress anxiety → minimised |
| Confirmation                  | Cinematic, quiet — reinforces brand quality post-purchase |
| AI concierge                  | Alternative entry funnel for undecided visitors      |
| Wishlist                      | Persistent across sessions — re-engagement hook      |

## Test ideas

- **Pricing anchor:** Introduce a 200ml Atelier at $980 (done) to make the 100ml feel reasonable. Validate via price elasticity test.
- **Bundle configurator:** "Build your trio" for -10%. Likely winner based on editorial storytelling of collections.
- **Post-AI CTA:** After the concierge shortlist, auto-open cart drawer with a pre-filled 50ml variant and "Add all three" option.
- **Scent sample:** $10 discovery vial across the 3 top products, rebated on first full purchase — reduces fragrance purchase risk.
- **Gift route:** `/gift` with a gift message + schedule-a-ship mode.

## Analytics events

Minimum event set:

- `view_item`, `view_item_list`
- `select_item`, `select_variant`
- `add_to_cart`, `remove_from_cart`, `view_cart`
- `begin_checkout`, `add_shipping_info`, `add_payment_info`, `purchase`
- `wishlist_add`, `wishlist_remove`
- `concierge_start`, `concierge_step`, `concierge_result_click`

Instrument via a thin `track(eventName, payload)` helper plugged into GA4 + a warehouse (Segment / RudderStack → BigQuery).
