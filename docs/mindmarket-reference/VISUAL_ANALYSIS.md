# MindMarket — Visual Analysis

Source: https://mindmarket.com/ (captured 2026-12-26 via Playwright, headless Chromium)
Evidence: `~/Downloads/Mercant-Review/MindMarket-Reference/01-original-reference/`

## Capture scope
- Desktop 1920x1080 (full page + 19 scroll-state screenshots, fold + fullpage)
- Desktop 1440x900 (full page + 17 scroll-state screenshots, fold + fullpage)
- Mobile 390x844 (full page + 16 scroll-state screenshots, fold + fullpage)
- Reduced-motion check: desktop 1440x900 fold + mid-scroll screenshots

Page title: `Real human insights | MindMarket`
Meta description: `MindMarket is a global leader in qualitative research. Since 1995 we have been helping companies understand consumer behavior and the "Why?" behind it.`

## Page metrics
- 1920x1080: scrollHeight 16377px, width 1920px
- 1440x900: scrollHeight 13732px, width 1440px
- 390x844: scrollHeight 11043px, width 390px
- No horizontal overflow observed at captured viewports (scrollWidth == viewport width).

## Global visual system
- Base: white page (`rgb(255,255,255)`), near-black text (`rgb(44,46,42)`), Inter sans-serif.
- Body type: 17px / 25.5px line-height desktop; 16.08px / 24.12px mobile.
- Dominant accent green: `rgb(142,212,98)` used for hero/major brand fields (observed in hero inner background).
- Warm paper/support neutrals observed in UI: `rgb(245,241,228)` (brand rail items), footer yellow/lime area seen in captures.
- Overall feel: editorial, confident, spacious, high-contrast typographic hero with illustrated/photographic story blocks and large color fields. Not card-grid SaaS.

## Navigation
- Desktop: fixed `nav.c-menu-desktop` (1440: 1222.5px wide, 68px high, centered at top with 17px offset; 1920: 1405px wide). White/clean bar floating over content.
- Mobile: `c-menu-mobile` fixed full-viewport overlay component (0 height in closed state observed, 390x844 when active structure present); desktop nav hidden.
- Nav stays present (fixed) while content scrolls, giving a stable anchor over changing color sections.

## Hero (above the fold)
- Structure: `c-hero-home` (full viewport height section) containing sticky inner/container layers.
  - 1440: hero container 900px high; sticky container at top.
  - 1920: hero container 1080px high.
  - Mobile: hero 879px total / 844px inner.
- H1: `Real human insights`
  - 1920: 186.24px / 500 / 176.93px line-height / -11.17px letter-spacing
  - 1440: 139.68px / 500 / 132.7px line-height / -8.38px letter-spacing
  - 390: 66.91px / 500 / 63.57px line-height / -4.01px letter-spacing
- H1 occupies a dominant but not full-width block (hero content ~265px text height at 1440 inside 352px content block, positioned left/center-left with generous margins). Huge type, tight leading, negative tracking = editorial poster feel.
- Hero uses large green field (`rgb(142,212,98)`) with illustration/character composition visible in captures (human/insight motif). The hero inner is sticky (`c-hero-home_inner -sticky`) creating a pinned-feel reveal as scroll begins.
- Content width: centered container with generous side margins (~109px each side at 1440 for nav; hero content inset further).

## Section map (high level)
1. **Hero / statement** — green field, massive H1, illustration. Sticky/pinned opening.
2. **Intro / “One global partner”** (H2 29.75px/500) — transitions from hero into story; warm paper/white context with illustration.
3. **Timeline / “No more chaos. One brief. One team. Speak their language. Global, for real.”** — sticky illustrated sequence (`c-homepage-timeline_intro_illustration_sticky`, 900px sticky at 1440). Text/illustration chapters advance with scroll.
4. **Horizontal/visual story panels** — large imagery/illustrations and editorial copy blocks; alternating density.
5. **Numbers / proof** — `A few numbers behind the insights we deliver` (H2 80.75px/500, 76.7px line-height, tight). Sticky content column (`c-numbers-stack_content_sticky`, 690px wide at 1440, sticky top ~158px) with stacked cards (`c-numbers-stack_list_item`, 423.8x550px, sticky). Green/cream/ink cards.
6. **Featured articles** — editorial cards, smaller H2 (17px label) with article titles as H3.
7. **Brands / trust** — `Brands that choose MindMarket` (H2 53.125px/500). Logo rails (`c-rail`, warm paper item backgrounds).
8. **Footer / CTA** — yellow/lime closing field (visible in captures), strong closing statement and contact/action.

## Typography scale (observed)
| Role | Desktop 1440 | Desktop 1920 | Mobile 390 |
|---|---:|---:|---:|
| H1 hero | 139.68 / 500 / 132.7 / -8.38 | 186.24 / 500 / 176.93 / -11.17 | 66.91 / 500 / 63.57 / -4.01 |
| H2 large | 80.75 / 500 / 76.71 | 80.75 / 500 / 76.71 | 46.59 / 500 / 44.26 |
| H2 section | 53.13 / 500 / 61.09 | 53.13 / 500 / 61.09 | 35.35 / 500 / 40.66 |
| H2 small | 29.75 / 500 / 35.7 | 29.75 / 500 / 35.7 | 24.41 / 500 / 29.29 |
| Label H2 | 17 / 500 / 25.5 | 17 / 500 / 25.5 | 16.08 / 500 / 24.12 |
| Body | 17 / 400 / 25.5 | 17 / 400 / 25.5 | 16.08 / 400 / 24.12 |

Notes: single family (Inter) used across roles; hierarchy comes from size, weight restraint (500 headlines), tight negative tracking at display sizes, and generous spacing. No decorative secondary display font observed.

## Layout & spacing
- Max content width around 1222–1405px desktop (nav width proxy), with content often narrower.
- Large vertical rhythm: hero full viewport; story sections 900-1080px sticky/pinned heights; generous paddings.
- Numbers stack: left content column 690px, right cards 423.8px at 1440 — asymmetric two-column editorial layout.
- Mobile collapses to single column; sticky behaviors adapt (timeline sticky full width, numbers stack becomes stacked sticky items 350px wide).

## Visual density / composition
- Low-to-medium density: one dominant idea per viewport.
- Big type + one illustration/photo + short supporting copy.
- Alternating full-bleed color fields (green, white/paper, dark/ink, yellow) create chapter breaks.
- Illustrations are integrated into composition, not boxed as small icons.
- Overlap/layering: sticky elements slide under/over subsequent content; cards stack.

## CTA / footer
- CTAs appear as clear buttons/links in nav and key sections (not overused).
- Footer closes with a strong colored field and brand/contact end state.

## Accessibility/reduced-motion notes (observed)
- Reduced-motion capture (1440) loaded the same structure; page still rendered full content. No broken layout observed.
- Detailed reduced-motion animation disabling requires runtime comparison; see MOTION_ANALYSIS.md.

## What makes it work (for Mercant adaptation)
- One story per viewport.
- Massive, confident type with tight tracking.
- Sticky scroll chapters that feel physical and paced.
- Illustration-led scenes with real composition, not icon rows.
- Color-field chapter changes.
- Restraint: few elements, each meaningful.
- Mobile re-composed, not shrunk.
