# Mercant Creative Reset — Design Report

Route: `/preview/mercant-creative` (preserves all existing previews, production routes, backend, payments, auth).

## Phase 1 — Research references (18 sites visited, screenshots captured)

Screenshots: `.scratch/creative-reset/research/screens/` (and verify: `.scratch/creative-reset/verify/`).

| # | Site | URL | Screenshot prefix | Key observations |
|---|---|---|---|---|
| 1 | MindMarket | https://mindmarket.com/ | mindmarket-0/1/2 | Inter, h1 140px, white paper, 14 canvases, 49 SVGs, editorial big type |
| 2 | Vibrant Design | https://vibrant.design/ | vibrant-0/1/2 | Inter Variable, design-inspiration gallery, backdrop blur, video |
| 3 | Inspora | https://inspora.com/ | inspora-0/1/2 | **Inaccessible** — redirected to unrelated slot/gambling content; excluded |
| 4 | 21st.dev | https://21st.dev/ | 21st-0/1/2 | General Sans + V3Inter + serif accents, h1 60px, taste/canvas concept |
| 5 | Godly | https://godly.website/ | godly-0/1/2 | Redirects to recent.design; Inter, white, video, Departure Mono |
| 6 | Awwwards | https://www.awwwards.com/ | awwwards-0 | Bot-protected (empty render); excluded |
| 7 | Siteinspire | https://www.siteinspire.com/ | siteinspire-0/1/2 | fontSctoGroteskA, showcase, fixed chrome |
| 8 | Lapa Ninja | https://www.lapa.ninja/ | lapa-0 | Render blocked in headless; referenced via text |
| 9 | React Bits | https://reactbits.dev/ | reactbits-0/1/2 | Dark bg, Geist, 240 animated components, canvas, big type |
| 10 | Hover.dev | https://www.hover.dev/ | hover-0/1/2 | Dark, Poppins, animated UI components |
| 11 | Basement Studio | https://basement.studio/ | basement-0/1/2 | Black, Geist, h1 87px, 3 canvases, bold agency |
| 12 | Unseen Studio | https://unseen.co/ | unseen-0/1/2 | Neue Montreal + Saol Display serif, agency, video |
| 13 | Antinomy Studio | https://www.antinomy.studio/ | antinomy-0/1/2 | ABCDiatype, white, video, canvas, frontier-tech positioning |
| 14 | Dennis Snellenberg | https://dennissnellenberg.com/ | dennissnellenberg-0/1/2 | Dark gray, h1 216px, GSAP + ScrollTrigger, multilingual |
| 15 | Koto | https://koto.studio/ | koto-0/1/2 | gtKotoheimCondensed, dark, video, agency |
| 16 | Pentagram | https://www.pentagram.com/ | pentagram-0/1/2 | Plain, white, video, gsap, showcase grid |
| 17 | Onyx Coffee Lab | https://onyxcoffeelab.com/ | onyx-0/1/2 | Cream paper #FBFAF3, Montserrat + custom fonts, coffee editorial, 12 videos |
| 18 | Fellow Products | https://fellowproducts.com/ | fellow-0/1/2 | White, Fellow Solar display, Sohne, product commerce |

## Components / patterns explored

- React Bits: masked word entrances (Split Text), cascading lists (Animated List), magnet pointer pull, Text Type.
- 21st.dev: before/after split controls, pricing tabs with sliding pill (`layoutId`), usage sliders with live totals.
- Motion (motion.dev): `useScroll` + `useTransform` mapped to SVG `pathLength`, shared `layout`/`layoutId`, springs.
- MindMarket: human-centric editorial illustrations, optimistic color blocking, connecting-thread motif.
- Unseen/Antinomy/Basement/Koto/Pentagram: agency-grade typography scale, sticky scroll storytelling, video, canvas.
- Onyx/Fellow: coffee editorial product imagery, warm paper, custom display type, product-led commerce.

## Art direction

Concept: **"The Receipt Ribbon"** — a continuous unspooling receipt connecting shopper and merchant. Receipts are core to Mercant (signed receipts, audit trail). A receipt is a human, trustworthy object: a physical proof that protects the shopper and records the sale.

- Palette: warm paper `#F2EDE2` + ink `#12100D` + cobalt `#2B5FD9` (shopper/buy/AI) + brick `#B8422E` (merchant/sell) + gold `#D9A441` (receipt highlight) + olive `#2A6B4F` (approved). Deliberately avoids the warm-cream + terracotta + serif default by pairing warm paper with a cool cobalt and a brick (not clay) red.
- Type: Instrument Serif (display, italic emphasis) + Manrope (body) + Geist Mono (receipts/data). Three families with clearly distinct roles.
- Grain overlay (SVG feTurbulence) over the page at low opacity. Asymmetric, overlapping compositions. Oversized type (hero h1 clamp 3.4–7.4rem). Meaningful negative space.

## Sections (each distinct composition)

1. Hero — oversized serif headline + receipt composition (receipt, shopping bag, coffee cup, AI spark).
2. Handoff — sticky scrollytelling: shopper request → AI builds bundle → merchant sale, with a progress line.
3. Merchant — full-bleed demo: "Sell more through relevant recommendations" with a live bundle toggle and real Policy Gate verdict.
4. Shopper — dark navy world: spending-limit dial + scenario buttons + signed receipt verdict.
5. Trust — receipt-roll marquee of hash-chained audit entries + trust pillars.
6. Finale — split world (shopper paper / merchant navy) with CTAs and a central Mercant seal.

## Motion

- Hero: masked word entrance (y 110%→0) for headline; receipt + products fade/slide in with staggered delays.
- Handoff: scroll-driven opacity ramps via `useScroll`/`useTransform` + a progress line height.
- Merchant/Shopper: `whileInView` reveals; animated margin bar; dial.
- Trust: CSS marquee (transform, GPU) with pause-on-hover implicit via animation.
- Reduced motion: `useReducedMotion` disables transforms; motion collapses to opacity. CSS marquee pauses under `prefers-reduced-motion`.
- No scroll hijacking (native scroll + useScroll).

## Real vs illustrative

- Merchant bundle uses real products (`lib/data/products.ts`) and the real `evaluate()` Policy Gate.
- Shopper scenarios use the real `evaluate()` with constructed proposals/mandates.
- All labeled "ILLUSTRATIVE · REAL POLICY GATE · NO TRANSACTION".

## Verification

- TypeScript: `tsc --noEmit` passed.
- Lint: no errors/warnings in new files (pre-existing errors elsewhere in repo untouched).
- Tests: `vitest run` — 6 files, 47 tests passed.
- Production build: `next build` succeeded.
- A11y: heading order h1→h2→h3, no console errors, 24 focusable elements.
- Screenshots: 13 captured (desktop hero/merchant/single/shopper/over/trust/finale/full, tablet hero/merchant, mobile hero/menu/merchant) in `.scratch/creative-reset/verify/`.

## Limitations

- Could not visually inspect screenshots (model has no image input); relied on DOM/CSS extraction + structural checks. User should review screenshots directly.
- No video recording captured (Playwright video available; deferred to keep build light). Screenshots cover key states.
- `inspora.com` and `awwwards.com` were inaccessible/blocked; replaced with other references (basement, unseen, antinomy, dennissnellenberg, koto, pentagram, onyx, fellow).
- The receipt marquee uses CSS animation; paused only via reduced-motion (no hover-pause implemented).
- Image generation not used; all artwork is hand-coded SVG.
