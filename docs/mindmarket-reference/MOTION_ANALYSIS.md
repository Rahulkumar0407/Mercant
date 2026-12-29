# MindMarket — Motion Analysis

Source: https://mindmarket.com/ (captured 2026-12-26 via Playwright)
Evidence: scroll-state screenshots in `01-original-reference/` + motion samples in `/tmp/opencode/mindmarket/*-motion-samples.json`.

## Method
- Captured desktop (1920/1440) and mobile (390) scroll states at ~0.85 viewport increments.
- Sampled visible element transforms/opacity/clip-path at 13 scroll positions per viewport.
- Inspected computed stylesheets for keyframes/transitions.
- Recorded reduced-motion viewport screenshots.

## Observed motion system (high confidence)

### 1. Preloader / entry
- A fixed preloader overlay exists (`c-preloader`, fixed, full viewport). On load it clears to reveal the hero.
- Hero content appears immediately readable (H1 present at top). Entry feels like a reveal rather than a blank-page wait.

### 2. Hero pin / sticky transition
- Hero has layered structure: `c-hero-home` (viewport) + `c-hero-home_inner -sticky` (2x viewport height at desktop) + sticky container. 
- This creates a pinned opening: the green hero holds while scroll progress drives internal change (text/illustration progression), then releases into next section.
- Effect: first screen feels intentional and cinematic without being long/empty.

### 3. Scroll-linked sticky chapters (timeline)
- `c-homepage-timeline_intro_illustration_sticky` is sticky (top 0, full viewport height) on desktop and mobile.
- A second sticky column (`sticky top-0 flex h-screen w-full items-end`) appears mid-page (desktop), indicating a two-column pinned story where visual and text progress together.
- As user scrolls, the illustration/scene side remains anchored while narrative steps change — classic scrollytelling with real spatial continuity.

### 4. Stacked cards / numbers
- Numbers section uses sticky left content (`c-numbers-stack_content_sticky`) and sticky stacked list items (`c-numbers-stack_list_item`, 550px desktop / 400px mobile, sticky top offsets).
- Cards stack/replace as scroll advances, giving a tangible “collecting proof” feeling.
- Motion is spatial (position/stack), not decorative fade.

### 5. Horizontal/rail motion
- Brand/logo rails (`c-rail`) present. Stylesheet shows `@keyframes wave-scroll` (mask-position moves by `--wave-w`) and `spin` keyframe.
- Wave-scroll indicates a masked horizontal/edge reveal or marquee-like motion tied to CSS variables.

### 6. Transform/opacity behavior
- Motion samples show many elements with identity transform at rest but scroll-position-dependent visibility/placement (sticky mechanics do most work).
- Clip-path/mask usage indicated by wave-scroll keyframe and class naming conventions.
- Transitions: many elements report `transition: all` in computed styles (common with this stack), but primary choreography is driven by scroll position / sticky / class state (`is-inview` appears on sections/items).

### 7. Section transitions
- Color-field changes (green hero -> warm/white sections -> dark/green/cream proof blocks -> yellow footer) create hard chapter breaks.
- Transitions are mostly structural (sticky release, stack progression, color field change) rather than opacity fades.

### 8. Hover / micro-interaction
- Buttons/links and nav items have standard interactive affordances.
- Rail/wave and sticky card states provide motion feedback.
- No gratuitous cursor effects required for understanding.

### 9. Mobile behavior
- Hero remains strong but type scales down (67px H1).
- Desktop nav hidden; mobile menu component used.
- Timeline illustration remains sticky and full width.
- Numbers stack becomes vertical sticky cards (350x400) — keeps the stacking metaphor.
- Horizontal overflow absent.

### 10. Reduced motion
- Reduced-motion load captured (fold/mid) shows same content structure.
- With only 2 keyframes and heavy reliance on sticky positioning, much of the experience remains understandable under reduced motion; scroll-linked JS motion should still be guarded in our implementation.

## Motion principles to reproduce (not copy)
1. **Sticky storytelling** — pin a scene, advance meaning with scroll.
2. **Spatial transitions** — stacking/sliding/reveal over fades.
3. **Measured pacing** — one idea per viewport, enough scroll distance to read.
4. **Color chaptering** — big background shifts mark narrative beats.
5. **Typography as motion anchor** — large type enters/holds with authority.
6. **Restraint** — very few animation primitives, consistently applied.
7. **Performance** — transform/opacity/clip-path/mask-position; avoid layout-thrashing properties.

## Per-interaction notes (observed/inferred)

| Interaction | Trigger | Start | End | Notes |
|---|---|---|---|---|
| Preloader dismiss | page load | overlay visible | hero revealed | fixed full-screen overlay |
| Hero pin | scroll enters hero | hero full frame | hero releases to next section | sticky inner 2x viewport height |
| Timeline chapter hold | scroll through story | illustration sticky | next chapter replaces | sticky top-0 full viewport |
| Numbers stack | scroll through proof | right card enters | cards stack/stick | sticky cards 550px, top offset |
| Brand rail wave | continuous/section in view | mask offset 0 | mask offset --wave-w | CSS keyframe mask-position |
| Section color shift | section boundary | previous color field | next color field | structural/background change |
| Nav persistence | all scroll | visible | visible | fixed, above content |

## Risks for our implementation
- Overusing GSAP scrub where sticky CSS would suffice.
- Adding fades/parallax everywhere (MindMarket is restrained).
- Making pinned sections too tall (blank-feel risk) — keep content meaningful.
- Copying proprietary artwork/SVG shapes. We must use original Mercant visuals.
