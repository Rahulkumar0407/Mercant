# Mercant Expressive V2 — Design & Component Research

Grounded component and pattern research conducted via web search prior to building `/preview/mercant-expressive-v2`.

## Sources & Access Notes

| Resource | URL | Status | Key Takeaways |
| --- | --- | --- | --- |
| **React Bits** | https://reactbits.dev/ | Inspected via search | *Split Text* (masked entrance reveals), *Animated List* (cascading arrivals), *Magnet* (pointer-responsive pull), *Text Type*. |
| **21st.dev** | https://21st.dev/ | Inspected via search | *Before After Comparison* split controls, *Pricing Tabs / Frequency Selector* (`layoutId` sliding pill), *Usage Slider Pricing Tables* (live dynamic totals). |
| **Motion** | https://motion.dev/ | Inspected via search | `useScroll` + `useTransform` mapped directly to SVG `pathLength` (0→1), shared `layout` & `layoutId` transitions with automatic stroke correction. |
| **MindMarket** | https://mindmarket.com/ | Inspected via search (Awwwards SOTD) | Human-centric editorial illustrations, optimistic color blocking (green/yellow/warm cream/peachy coral), and the signature *connecting thread* weaving between sections. |
| **vibrant.design / inspora.com / hover.dev / godly.website** | https://vibrant.design/ · https://inspora.com/ · https://www.hover.dev/ · https://godly.website/ | Referenced indirectly; direct browser visits not performed in this sandbox | Not claimed as directly scraped. |

## Shortlisted Patterns Adapted for `/preview/mercant-expressive-v2`

1. **Masked Word Entrance** (inspired by React Bits *Split Text* + Motion) — Used on the hero `Instrument Serif` headline with reduced-motion fallback.
2. **Hand-Drawn Brush Highlight + Connecting Thread** (inspired by MindMarket) — Continuous SVG connector drawn with `pathLength` across the hero composition and connected 4-step transaction journey.
3. **Interactive Step-Compression Canvas** (original adaptation of 21st.dev before/after + Motion `layout`) — Replaces the generic 3-card section: toggling between **Traditional shopping** (5 scattered manual steps) and **With Mercant** physically compresses the workflow into one connected bar.
4. **Live Bundle Composition Stage** (inspired by React Bits *Animated List*) — On the Butter-Yellow band, shoppers can add/remove complementary illustrated products (`Desk Lamp` + `Laptop Stand`, `Speaker` + `Audio Cable`, `Gift Set` + `Brew Scale`) and watch the live connected `+` bridge, total, and profit-rule indicator update smoothly.
5. **Interactive SVG Spending-Limit Arch Dial** (original adaptation of 21st.dev usage sliders + Motion SVG `pathLength`) — Replaces a plain range input with a live semicircular spending-limit dial backed by the real `evaluate()` function in `lib/policy/gate.ts`.
6. **Live Trust Behavior Board** (replaces static 4-column headings) — Lets visitors interactively trigger 4 real scenarios (`Over spending limit`, `Expired permission`, `Changed store price`, `Below profit rule`) and see Mercant stop each one in plain English.
7. **Split-Color Story Finale** (replaces dark rectangle footer) — Lavender Shopper world meets Butter Business world at a central circular `mercant` seal.

