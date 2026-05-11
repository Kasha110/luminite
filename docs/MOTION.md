# Motion system

## Principles

1. **Silk, not candy.** Motion should suggest weight, not delight.
2. **Always decelerate.** Ease-out endings only. `cubic-bezier(0.22, 1, 0.36, 1)` is the house curve.
3. **Overlap, don't queue.** Reveal, parallax, and mask should start offset by ~80–120ms.
4. **One camera per page.** A single scroll-driven "story" sequence per route. Multiple WebGL scenes per page are forbidden unless they share a `Canvas`.
5. **Respect reduced motion.** `@media (prefers-reduced-motion: reduce)` globally collapses durations to `0.001ms` in `globals.css`; Lenis disables itself.

## Easing tokens

| Token                 | Curve                                   | Use                               |
| --------------------- | --------------------------------------- | --------------------------------- |
| `--ease-cinematic`    | `cubic-bezier(0.22, 1, 0.36, 1)`        | Default — reveals, chips, drawers |
| `--ease-silk`         | `cubic-bezier(0.65, 0, 0.35, 1)`        | Symmetric — sliders, flips        |
| Framer `spring`       | `{ stiffness: 120, damping: 20, mass: 0.4 }` | Scroll-bound values          |

## Duration tiers

| Kind                | Ms       |
| ------------------- | -------- |
| Micro (hover)       | 250–350  |
| Reveal (text/line)  | 900–1100 |
| Surface (panel)     | 500–700  |
| Scroll lerp         | 1150     |

## Reveal pattern

```tsx
<span className="block overflow-hidden">
  <motion.span
    initial={{ y: "110%" }}
    animate={{ y: "0%" }}
    transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay }}
    className="block will-change-transform"
  >
    {children}
  </motion.span>
</span>
```

Used in the hero and several section headings. Clip-path masks also available via `.reveal-mask.is-in`.

## Scroll orchestration

- Page-level smoothing via **Lenis** (`SmoothScroll` provider).
- Section-level scroll progress via **Framer's `useScroll`** against a ref, smoothed with `useSpring`.
- 3D sync via `useMotionValueEvent` / `.on("change", cb)` that writes to a React state piped into `<BottleStage>` — the stage reads the latest values each frame. See `components/home/Storytelling.tsx → MotionBottle`.

## WebGL

- **R3F** for the bottle stage. Lighting is a 3-point rig: cool key, warm rim (accent coloured), neutral fill.
- **drei `<Environment preset="studio" />`** for subtle IBL; can be swapped for a solid studio if offline-only builds are needed.
- **`<ContactShadows />`** grounds the bottle.
- The bottle itself is procedural (no GLTF) so there are no runtime downloads beyond the HDR.

## Ticker & looping animation

Pure-CSS marquees animate `translateX` via the `ticker` keyframe in `globals.css`. Two copies of the content list are concatenated so the loop is visually continuous; the track is masked with `.mask-fade-x`.

## Motion inventory

| Surface                 | Motion                                       |
| ----------------------- | -------------------------------------------- |
| Nav                     | Opacity+Y reveal, underline-sweep on hover   |
| Hero typography         | Line-by-line clip reveal                     |
| Hero 3D                 | Mouse parallax (pointer → spring → transform) + ambient float |
| Storytelling            | Sticky scroll with progressive `exploded` value |
| Feature cards           | Stagger-in (100ms offset), hover radial gradient |
| Video showcase          | Scroll-bound `scale` + `y`, animated timecode bar |
| Product grid            | `AnimatePresence` on filter change           |
| Product card hover      | Image scale, halo fade, notes panel slide-in |
| Cart drawer             | `AnimatePresence` slide-in with backdrop     |
| Cart lines              | Layout animation on add/remove               |
| Checkout                | Step transitions (`AnimatePresence mode="wait"`) + confirmation spring |
| AI Concierge            | Step frames, chips toggle, thinking loader   |
