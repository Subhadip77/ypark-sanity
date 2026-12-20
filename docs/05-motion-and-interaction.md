# 05. Motion and interaction (v0.1)

Goal: animation that feels like a precise product, not a template. The two things that make a site look AI-built are (a) every block fading up on scroll and (b) every card lifting on hover. We do neither.

## 1. Principles
1. **Motion answers a person's action or explains a change.** Opening, switching, confirming, scrolling through a story.
2. **Spend motion in three places per page at most:** one entrance (hero), one signature scroll or interactive piece, and micro-interactions on controls.
3. **Text is never held back for animation.** The H1 is the LCP element and must be visible without JavaScript.
4. **Physics, not decoration.** Use springs and one easing family. Same easing means same feel.
5. **Quiet at rest.** Ambient motion (mesh drift, pulse on "Live") is slow, low contrast and pauses off-screen and under reduced motion.
6. **Only cheap properties:** `transform`, `opacity`, `clip-path`, small `filter`. Never animate `width`, `height`, `top`, `left`, box-shadow blur size or large blurs.

## 2. Tokens (from `tokens.css`, mirrored in `src/lib/motion`)
| Name | Value | Use |
|---|---|---|
| `ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrances, reveals |
| `ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Hover, state changes |
| `ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Loops, progress |
| spring `soft` | stiffness 220, damping 26, mass 1 | Layout moves, tab indicator |
| spring `snappy` | stiffness 380, damping 30, mass 0.8 | Toggles, toasts |
| `fast / base / slow / hero` | 150 / 240 / 480 / 900 ms | Durations |
Stagger step 60 ms (max 8 items). Never delay interactive elements more than 300 ms in total.

## 3. Library choices
- **CSS first** for: hero headline entrance, mesh drift, "Live" pulse, bay-grid loop, button sheen, hover colour changes, accordion arrows, scroll-driven progress where supported (`animation-timeline: view()` with a JS fallback).
- **`motion/react`** for: layout animation (tab indicator, menu hover highlight), spring physics, `useScroll` / `useTransform` for the journey section, `AnimatePresence` for panels and toasts.
- No GSAP, no Lottie, no Three.js, no scroll-hijacking libraries. No smooth-scroll library (Lenis and similar) in v1: native scroll feels faster and avoids accessibility problems. Revisit after launch with a decision entry.
- Wrap the app in `<MotionConfig reducedMotion="user">`.

## 4. Catalogue (build exactly these; ask before adding more)
| ID | Where | What it does | How |
|---|---|---|---|
| M1 | Home hero | Headline appears line by line from a mask (translateY 100% to 0 inside `overflow: clip`), 700 ms, 60 ms stagger. Sub-copy fades 400 ms later, CTAs 120 ms after that. | **CSS keyframes only**, server-rendered, no hydration dependency. Text is in the DOM from first paint. Under reduced motion: no animation |
| M2 | Home hero | Phone mockup and two floating cards enter with depth: cards at +24 px and +40 px offsets settle with `soft` spring. After 1.2 s the bay grid starts its slow loop: bays fill with brand light in a pseudo-random pattern, 14 s loop. | Client leaf. Bay loop is CSS animation on SVG rects. Paused when off-screen (IntersectionObserver toggles a class) |
| M3 | Hero (desktop, fine pointer only) | Phone and cards shift up to ±8 px toward the cursor, spring `soft`. | `useMotionValue` + `useSpring`. Disabled on touch and reduced motion |
| M4 | Header | Transparent to blurred bar with hairline after 8 px scroll, 200 ms. | CSS transition on a class toggled by an IntersectionObserver sentinel (no scroll listener) |
| M5 | Solutions menu | Panel fades and rises 6 px in 180 ms. A highlight rectangle slides between rows following hover and focus. Arrow keys move focus. | `layoutId` highlight. Close on Escape and outside click |
| M6 | Audience tabs (home) | Tabs for Owners, Cities, Drivers. The active indicator slides (`soft` spring). The panel cross-fades with an 8 px shift. The phone or browser mock inside swaps with a 240 ms scale from 0.98. | `layoutId` + `AnimatePresence mode="popLayout"`. Keyboard: arrow keys, Home, End. Uses proper `tablist` roles |
| M7 | Journey (home and How it works) | Sticky scroll story: Search, Book, Pay, Monitor, Analyze. A route line draws across a row of bays as the user scrolls (`pathLength` bound to `scrollYProgress`). The phone or dashboard mock swaps screen per step with a 300 ms cross-fade. Current step text is full contrast, others 40%. | `useScroll`, container height about 100svh × steps, `position: sticky`. **Below 768 px or under reduced motion: stacked steps, no sticky, route line static** |
| M8 | Capability bento | Cursor-following radial spotlight inside interactive tiles; tile border brightens. Mini-visuals inside tiles run once when first in view (bars fill 600 ms, ring draws 800 ms). | CSS variables `--mx` and `--my` set with rAF-throttled pointer handler. Spotlight only on `(hover: hover) and (pointer: fine)` |
| M9 | Buttons | Primary: single 600 ms light sheen on hover, 1 px press-down on active. Links: underline grows left to right 200 ms. | CSS only |
| M10 | Forms | Field focus ring 150 ms. Submit button shows an inline spinner, then morphs to a check and the form collapses to a confirmation panel (240 ms). Errors slide in 4 px with `aria-live="polite"`. | `AnimatePresence` for panel. Never clear the user's input on error |
| M11 | Reveals (restricted) | Only for: mockups, the final CTA band and blog post header. 16 px rise and fade, 500 ms, once. **Never** for paragraphs, headings or card grids. | `whileInView` with `viewport={{ once: true, margin: "-10% 0px" }}` |
| M12 | Status pill (Live) | A 2.4 s soft ring pulse around the green dot. | CSS keyframes. Stops under reduced motion |
| M13 | FAQ accordion | Height animates 240 ms, icon rotates 90°. | `motion` height auto animation or `grid-template-rows` transition |
| M14 | Blog | Reading progress bar (2 px, brand-500) at top of post pages. Table of contents highlights the current heading. | `useScroll`; ToC via IntersectionObserver |
| M15 | Counters | Number tween only inside mockups and only once when visible (700 ms). Never for marketing statistics. | `animate()` from `motion` |
| M16 | Route changes | None. No page transition animations in v1. | |

## 5. Performance rules
- Home route first-load JS target: under 170 KB gzipped, including `motion`. Import only what you use (`import { motion, useScroll } from "motion/react"`). Prefer `LazyMotion` with `domAnimation` for simple components.
- Heavy client sections (Journey, mockups) load with `next/dynamic` and a sized skeleton so there is no layout shift.
- No animation starts before hydration unless it is CSS.
- Pointer handlers use `requestAnimationFrame` and passive listeners. No scroll event listeners (use IntersectionObserver, `useScroll`, or CSS scroll-driven animations).
- Ambient animations stop when `document.hidden`, when off-screen, and under `prefers-reduced-motion`.
- `will-change` only during an active animation, never permanently.
- Profile once on a throttled CPU (4x slowdown) in the phase report. Target 60 fps for scroll pieces on a mid-range phone, or fall back to the static version.

## 6. Reduced motion and fallbacks
- Under `prefers-reduced-motion: reduce`: no entrances, no parallax, no pulse, no mesh drift, no sticky story (stacked and static), tab and accordion changes are instant. Opacity cross-fades at 100 ms are allowed.
- If JavaScript fails, every section must still be readable and every link must work.
- Test with the OS setting on and note it in the phase report.

## 7. Implementation helpers to create in P1
- `src/lib/motion/easings.ts`, `springs.ts`, `variants.ts` exporting the values from section 2.
- `<Reveal>` for M11 only. Add a code comment listing where it may be used (mockups, final CTA band, post header) and where it must not (paragraphs, headings, card grids).
- `<Spotlight>` wrapper (M8). `<Magnetic>` is not in the catalogue: do not build it.
- `<MeshBackground>` (CSS only, accepts `intensity`).
- `<BayGrid>` SVG component (props: rows, cols, loop, seed). Deterministic seed so server and client render match.

## 8. Review checklist (every phase with motion)
- [ ] Did every animation answer an action or explain a change?
- [ ] No fade-up on text blocks or card grids?
- [ ] H1 visible with JavaScript disabled?
- [ ] Reduced motion tested? Keyboard tested?
- [ ] No layout shift (CLS under 0.1)? No jank in a 4x CPU slowdown?
- [ ] Removed one animation before reporting?
