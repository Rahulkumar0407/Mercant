# Mercant Immersive — Motion & Interaction Inventory

## Motion system

- Library: Motion (framer-motion-compatible) for entrances, scroll-linked transforms, layout/AnimatePresence; CSS for micro-interactions and reduced-motion.
- Easing: `[0.22, 1, 0.36, 1]` for entrances; 120–320ms for UI state changes; 400–900ms for section entrances.
- Reduced motion: `useReducedMotion` disables transforms; CSS `prefers-reduced-motion` disables animations; the Mercant Thread renders as a static full path.

## Signature interaction: Mercant Thread

- Global SVG path through `data-thread` anchors, measured on mount/resize and drawn with a scroll-linked `pathLength`.
- Intro animation draws the hero portion first; scroll then advances the thread through every chapter.
- Color gradient evolves by anchor (cobalt → coral → butter → lavender → mint → green).
- A bead follows the current tip via `getPointAtLength`.
- Mobile: anchors collapse to a centered vertical thread to avoid horizontal cusps.

## Chapter motion

1. Hero: masked headline lines (overflow-hidden + y 110%→0), staggered subcopy/CTAs, character spring entrances, request bubble pop, approval stamp scale/rotate, product tag fade, thread intro draw, micro-blinks/waves.
2. Chaos: scroll-linked scatter→converge (chips shrink/fade/rotate), messy scribble fades, clean ask assembles, clean ribbon draws, background wash.
3. Business: product enter/exit with AnimatePresence, revenue/margin updates, profit meter spring, Policy Gate stamp, toggle switch.
4. Shopper: drag/tap spending dial arc, knob follows pointer, receipt stamp transitions, checkout ribbon pathLength, approved/stopped/expired states.
5. Journey: scroll-driven sticky stage, active step, object enter/exit, path draw, clickable steps.
6. Trust: trigger buttons update a receipt, blocked stamp animation, real Policy Gate outcomes.
7. Finale: split worlds reveal, recurring characters wave, thread concludes at a central seal.

## Interactions

- Nav: fixed pill, desktop links, mobile sheet with scrim.
- Business: add/remove matching stand toggle (real `evaluate()`).
- Shopper: dial drag + presets + expire/renew permission (real `evaluate()`).
- Trust: four blocked-purchase scenarios (real `evaluate()`).
- Journey: clickable/scroll-driven steps.
- Footer: minimal links.

## Verification

- TypeScript: `tsc --noEmit` clean.
- Lint: 0 errors (10 warnings, mostly pre-existing prototype/img warnings).
- Tests: `pnpm test` — 57 passed (policy demos 10/10).
- Production build: `next build` succeeded; `/preview/mercant-immersive` is a static route.
- Playwright: 42 screenshots across 1920×1080, 1440×900, 1280×800, 768×1024, 390×844, 360×800; desktop and mobile scroll-through videos recorded (WebM).
- Independent visual review: image-capable agent inspected hero, sections, mobile full-page, and menu; findings and revisions documented below.