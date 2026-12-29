# Mercant Immersive — Creative Direction

Route: `/preview/mercant-immersive` (isolated preview; production homepage and previous previews untouched).

## Visual system

- Warm paper `#FAF6EE`, deep ink `#15151D`, butter `#F8D66D`, lavender `#DDD3FA`, mint `#C7E8D3`, coral `#EF6548`, cobalt `#3559E0`, approval green `#16834B`.
- Display: Instrument Serif; body/UI: Manrope; receipts/data: Geist Mono.
- Recurring characters: Mira (shopper) and Dev (merchant), plus a compact storefront, desk lamp, laptop stand, coffee cup, plant, and hand-drawn doodles.
- One living world: sections transition through paper → butter → lavender → mint → paper → lavender/butter, with organic section boundaries and a continuous Mercant Thread.

## Narrative chapters

1. Hero — "A new way to buy. / A better way to sell." with Mira, Dev/storefront, request bubble, approval stamp, product tags, and the thread's first draw.
2. Chaos — five scattered shopping tasks converge into "Get me a desk setup under ₹5,000."
3. Business — interactive shop window: add/remove the matching stand, live revenue/margin, real Policy Gate verdict.
4. Shopper — interactive spending-limit dial, approved/stopped/expired outcomes, animated receipt, local checkout ribbon.
5. Journey — Ask → Recommend → Check → Complete, scroll-driven sticky stage with objects.
6. Trust — both sides, plus real Policy Gate blocked scenarios (over limit, changed price, thin margin, expired pass).
7. Finale — lavender shopper world / butter merchant world, recurring characters, thread conclusion, minimal footer.

## Research references

- MindMarket (primary): live scroll captures in `.scratch/immersive-research/` (`mm-d-*.png`, `mm-m-*.png`) plus DOM metadata.
- Prior reference set: 18 sites and 49 screenshots in `.scratch/creative-reset/research/screens/` (mindmarket, vibrant, 21st, reactbits, hover, godly, basement, unseen, antinomy, dennissnellenberg, koto, pentagram, onyx, fellow, etc.).
- Inaccessible/blocked during research: inspora.com (redirect), awwwards.com (bot protection), lapa.ninja (render blocked).

## Real logic

- All interactive verdicts are produced by `lib/policy/gate.ts` `evaluate()` through `components/immersive/interactions/policy.ts`.
- Unit tests: `components/immersive/interactions/policy.test.ts` (10 tests, all passing).

## Component architecture

- `components/immersive/brand/` — tokens, copy, (future) brand helpers.
- `components/immersive/artwork/` — Mira, Dev, Avatar, Storefront, Lamp, Stand, CoffeeCup, ChatBubble, Receipt, GateObject, product/doodle SVGs.
- `components/immersive/motion/` — `MercantThread` global scroll-linked ribbon.
- `components/immersive/sections/` — Nav, Hero, Chaos, Business, Shopper, Journey, Trust, Finale, Footer.
- `components/immersive/interactions/` — policy demo data, evaluators, tests.
- `components/immersive/ImmersivePage.tsx` — page shell.
- `app/preview/mercant-immersive/page.tsx` — route + metadata.
- `components/immersive/immersive.module.css` — page-scoped styles.
- `components/immersive/immersive-globals.css` — page-specific micro-interaction keyframes.
## Phase A initial proposal (2026-12-26) — superseded, not visually approved

Historical status: **The initial Phase A hero was implemented but was not visually approved. It was superseded by Phase A.2. Do not treat the hand-drawn character kit or collage described below as the current hero direction.**

### Illustration direction (replacement for amateur avatar kit)

- Image generation was **not available** in this environment: `opencode/muse-image-2.0` (default), `opencode/seedream-5.5`, and `opencode/grok-imagine-image-2.0` all failed with `Invalid credential`. Limitation reported explicitly; no simplistic avatar set shipped.
- Replaced the hero art with a hand-crafted editorial flat-vector kit in `components/immersive/artwork/editorial.tsx`: outline-free flat shapes, selective ink detail lines, exaggerated expressive limbs/hands, 3/4-profile faces, flat brand palette, patterned garment accents, bold still-life products, decorative sparkles/flowers/sprigs. No gradients/glows.
- Kit exports (independently composable, transparent SVG assets): `EditorialMira`, `EditorialDev`, `EditorialStorefront`, `EditorialLamp`, `EditorialStand`, `EditorialTable`, `EditorialBag`, `EditorialReceipt`, `EditorialSpark`, `EditorialFlower`, `EditorialSprig`. Existing artwork files/exports were left intact.

### Hero composition (Phase A)

- Rebuilt `components/immersive/sections/Hero.tsx` as one integrated first-viewport composition (not characters underneath text).
- Desktop/tablet stage: fixed-aspect `960×810` art board (`.heroArt`) with responsive scaling. Composition: headline/copy/CTAs on the left, editorial scene on the right — Mira request bubble (left) → cobalt Mercant thread (cased, readable over the window) → lamp + oak stand on a display table → Dev in the Mercant storefront doorway → dashed "Cleared by your rules" seal over the window. Product price tags sit on the table floor; decorative spark/flower accents stay clear of copy.
- Mobile stage: separate composed scene (`.heroArtMobile`, `aspect-ratio: 354/308`) with shorter copy, compact shelf, stacked price tags, and a shorter cased thread path; no global thread drawn through the hero.
- Entrance: CSS-first-paint keyframe animation (no JS hydration gate) with staggered ~20ms–680ms timeline and `prefers-reduced-motion: reduce` disabling via `immersive-globals.css`. Keeps the hero readable on load and avoids hydration-timed opacity artifacts.
- Real Policy Gate integration untouched (`components/immersive/interactions/policy.ts` / `evaluate()`).

### Phase A verification evidence

- Deterministic Playwright captures (headless, 1 worker, settled after hero CSS animations finished) at 1920×1080, 1440×900, 1280×800, 1199×800, 1024x768, 768×1024, 390×844, 360×800, plus reduced-motion captures (1440×900, 390×844). Zero console errors in capture runs; `scrollWidth === innerWidth` at every viewport.
- Review assets exported to `~/Downloads/Mercant-Review/` (viewport PNGs, reduced-motion PNGs, desktop/mobile/tablet crops, editorial art contact sheet).
- Checks: `npx tsc --noEmit` pass; `pnpm lint` pass (0 errors, existing warnings only); `pnpm test` pass (7 files / 57 tests); `pnpm build` pass (`/preview/mercant-immersive` prerendered).

### Known limitation / follow-up (Phase B/C)

- This model session could not visually inspect PNG screenshots via the `read` tool (image input not supported by the active model here), so composition was verified by DOM geometry diagnostics, animation timing, and exported screenshots for human review. Please review `~/Downloads/Mercant-Review/`.
- Phase B (full-page art direction + section-specific thread/choreography, integrated illustrated demos) and Phase C (mobile refinement, recordings, final independent review/export) were not started in the initial pass.

## Phase A.2 — editorial exchange and asset handoff (2026-12-26)

Status: **Implemented; final visual approval still pending. Phase B/C remain blocked.**

- Replaced the initial hero collage with a type-led shopper → Mercant AI → merchant exchange. The hero retains the existing Instrument Serif headline, warm paper, concise explanation, and functioning `#chaos` / `#shoppers` CTAs. It omits the temporary characters, storefront/product collage, yellow circle, decorative marks, product prices, and approval seal.
- The hero thread is one smooth, cased cobalt curve with clear endpoints, drawn once in about 820ms. Desktop, tablet, and mobile use separate paths and reading order. Static and reduced-motion states show the full path and content.
- New copy explains Mercant AI matching a shopper’s intent with a merchant’s relevant offer and checking spending rules before checkout. Request/response copy no longer discloses a price in the hero.
- The illustrated editorial kit remains in the repository but is not treated as approved art. Image generation is unavailable in this environment (the available models returned `Invalid credential`); the handoff now explicitly asks for professional independently composable artwork instead of adding more hand-drawn character substitutes. See `~/Downloads/Mercant-Review/Phase-A2/ILLUSTRATION_ASSET_BRIEF.md` and `illustration-contact-sheet.svg` / `.png`.
- Prepared the eight-beat full-page story proposal in `~/Downloads/Mercant-Review/Phase-A2/VISUAL_STORYBOARD.md` and `visual-storyboard.svg` / `.png`. This is planning only, not Phase B implementation.
- Research inspected 22 local MindMarket rendered captures (14 desktop, 8 mobile), local rendered sets for Vibrant Design, 21st.dev, Hover.dev, React Bits, Onyx Coffee Lab and Fellow, plus fetched reference documentation/pages: Vibrant `/styles/scroll-animations` and “Carousel Loop Motion Studies”; React Bits “Scroll Reveal” and “Scroll Expand”; Hover.dev `/components/heros`; 21st.dev Motion “Element scroll-linked animation”. Only chapter composition/rhythm, meaningful continuity and progressive clarity were adapted; no unrelated component was imported. Exact states and adaptation notes are in the storyboard.
- Reduced-motion hydration investigation: a prior browser run reported Motion style mismatches when `useReducedMotion` changed initial props between SSR and the client. A shared `useHydratedReducedMotion` hook now returns the same `false` snapshot during SSR/first hydration and subscribes to the browser preference afterwards; it is applied in Chaos, Business, Shopper, Journey, Trust, MercantThread and Finale. This is a source-level fix, not a reason to hide the Next.js indicator. Browser verification is required to confirm no DevTools “1 Issue” remains.
- A.2 verification assets are in `~/Downloads/Mercant-Review/Phase-A2/`: required desktop/tablet/mobile screenshots, reduced-motion screenshots, a hero load/CTA recording, asset brief/contact sheet, and the visual storyboard. The mobile/tablet layout has one known follow-up from the first capture (mobile quote width/overlap and excess empty tail); the focused correction is applied and a fresh capture is pending.

Phase B (chapter art direction and section-specific thread choreography) and Phase C (final mobile pass and complete recordings/review) are deliberately not started. Do not proceed without explicit user visual approval.
