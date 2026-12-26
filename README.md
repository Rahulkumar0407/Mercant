# SlashCheckout

**AI makes the sale. You set the limits.**

[![Next.js](https://img.shields.io/badge/Next.js-16.4.2-black)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6)](https://www.typescriptlang.org)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%2B%20Auth-3ECF8E)](https://supabase.com)
[![Razorpay](https://img.shields.io/badge/Razorpay-test%20mode-0C2451)](https://razorpay.com)
[![Tests](https://img.shields.io/badge/tests-Vitest-6E9F18)](https://vitest.dev)

SlashCheckout is a working agentic-commerce demo built for the **Razorpay AI Buildathon (Track 01: AI Growth & Agentic Commerce)**. It is a fictional specialty-coffee store — **Kindred Coffee Supply** — with 100 SKUs across five categories, where two AI agents act on the same deterministic control plane:

- A **Merchant Agent** sells: conversational upsell, bundles, and cross-sell.
- A **Buyer Agent** buys: it takes a goal and a budget, plans a cart, and checks out with zero human clicks.

Every money-adjacent action is bounded by a signed, time-bounded **mandate**, explained by a signed **receipt**, and recorded in an append-only, hash-chained **audit trail**. No LLM can move money without the deterministic **Policy Gate** saying yes first.

> **Test mode only.** Razorpay runs in test mode throughout. No real money moves, and no KYC-gated features are implemented.

---

## Contents

- [Why this exists](#why-this-exists)
- [Demo map](#demo-map)
- [Architecture](#architecture)
- [The trust spine](#the-trust-spine)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [API surface](#api-surface)
- [Five-minute demo](#five-minute-demo)
- [Testing](#testing)
- [Security and test-mode constraints](#security-and-test-mode-constraints)
- [Status and known limitations](#status-and-known-limitations)
- [Documentation](#documentation)

---

## Why this exists

Agents can already browse, decide, and pay. The open question is accountability: **who authorised the spend, what rules applied, and can anyone prove what happened afterwards?**

SlashCheckout answers that with a verifiable trust spine:

| Principle | Implementation |
|---|---|
| **LLMs propose, the gate disposes** | The Policy Gate is a pure, deterministic function. It has veto over every agent proposal and runs before any money action. |
| **Scoped authority** | A mandate carries the limits: max per order, max per day, allowed categories/SKUs, expiry, currency. A buyer may narrow it, never widen it. |
| **Explainable outcomes** | Every block returns a reason code and the rule that caused it. Blocked proposals are first-class outcomes, not errors. |
| **Prove it later** | Receipts are canonical JSON with a hash and signature. The audit trail is append-only and hash-chained, with a runnable tamper-tester. |
| **Same gate, both sides** | Human checkout and autonomous agent purchase go through the same Policy Gate and receipt path. |

---

## Demo map

| Route | What you'll find |
|---|---|
| `/` | Product story and a live visualisation of the purchase runtime |
| `/products` | Storefront: 100 seeded SKUs, filters, product detail pages |
| `/products/[slug]` | Product detail with cart and **Buy with agent** actions |
| `/cart` → `/checkout` | Real quote → mandate → Policy Gate → Razorpay test order → capture → receipt |
| `/chat` | Merchant Agent: multi-turn selling, gate-checked upsells and bundles |
| `/agent-activity` | Buyer-Agent runs, reasoning traces, gate verdicts, mandates, receipts, audit events |
| `/purchase-runtime` | Visual workbench for the quote → gate → receipt decision path |
| `/buyer` | Buyer dashboard: orders, receipts, mandates |
| `/buyer/analytics` | Buyer-side spending analytics |
| `/dashboard` | Merchant dashboard: revenue, orders, stock, audit trail |
| `/dashboard/products` | Product CRUD, restock, search and filters |
| `/dashboard/orders` | Order list with line-item detail and receipt links |
| `/dashboard/refunds` | Refunds and linked audit pairs |
| `/dashboard/analytics` | AI restock forecast and natural-language insights |
| `/login`, `/register` | Email/password auth with Merchant and Buyer account types |

---

## Architecture

```text
Browser / agent client
        │
        ▼
Next.js App Router (app/)
  pages + thin Route Handlers in app/api/
        │
        ├── Merchant Agent (lib/agent/)  ── LLM tool-calling (search → propose → gate)
        ├── Buyer Agent    (lib/agent/)  ── LangGraph planning/execution + SSE
        │
        ▼
Deterministic Policy Gate (lib/policy/gate.ts)
  pure function · 7 rules · first failure wins
        │
        ├── BLOCKED → reason-coded verdict → signed receipt → audit event
        │
        └── APPROVED
              → Razorpay order (test mode)
              → capture → signed receipt → hash-chained audit event
        │
        ▼
Supabase Postgres
  catalog · mandates · receipts · orders · payments · audit_events
```

### How a purchase flows

1. **Quote.** The client asks for a quote. Prices are re-fetched from the catalog DB, stock is checked, and the quote is cached for 5 minutes. Agents never bring their own prices.
2. **Mandate.** The checkout is bound to a buyer-scoped, signed mandate. If the buyer has none, a default demo mandate is issued.
3. **Gate.** The proposal is evaluated against seven rules in precedence order. The first failure becomes the `determiningRule` and `reasonCode`.
4. **Blocked path.** The checkout returns `status: "blocked"`, a signed receipt, and cheaper in-stock alternatives. Nothing is charged.
5. **Approved path.** Inventory is decremented with an optimistic concurrency check, a Razorpay test order is created, and the mandate is bound to the checkout hash.
6. **Completion.** Capture records the payment, issues a canonical receipt, and appends the audit event to the hash chain.

The HTTP layer stays thin. Business logic lives in `lib/`, which keeps the gate and agents unit-testable.

---

## The trust spine

### Policy Gate

Seven rules, checked in this order. **First failure wins** and is reported as the determining rule.

| # | Rule | What it checks |
|---|---|---|
| 1 | `mandate_validity` | Mandate is not expired or revoked (±60s clock skew) |
| 2 | `category_whitelist` | Every line's category and SKU are allowed by the mandate |
| 3 | `price_source_of_truth` | Prices match the catalog DB; requested stock is available |
| 4 | `margin_floor` | Per-line margin meets the category floor; discount ≤ 15% |
| 5 | `per_order_cap` | Cart total ≤ mandate's per-order maximum |
| 6 | `rolling_daily_cap` | Today's spend + cart ≤ mandate's daily maximum |
| 7 | `velocity` | Buyer has not exceeded 10 checkouts in the last hour |

Default category margin floors: Beans 35%, Brewers/Grinders/Kettles 15%, Accessories 20%. The gate is implemented as a pure function in [`lib/policy/gate.ts`](lib/policy/gate.ts) and covered by unit tests.

### Mandates

A mandate is a signed envelope containing:

- maximum per-order spend,
- maximum daily spend,
- allowed categories and SKUs,
- expiry (15 minutes by default in the demo),
- currency.

The demo default is **₹50,000 per order / ₹1,00,000 per day**. Mandates are revocable, are bound to a buyer identity, and can only be narrowed by the buyer — never widened.

### Receipts

Each money-adjacent action produces a receipt with a canonical JSON body: proposal, rule checked, outcome, reason, reason code, hashes, mandate reference, and Razorpay IDs. Receipts are hashed with SHA-256 and signed; `GET /api/receipts/[id]` verifies the hash independently.

### Audit trail

`audit_events` is append-only. Database triggers reject `UPDATE` and `DELETE`, and each row stores `prev_hash` plus its own `hash`, forming a chain. The tamper-tester builds a sample trail, verifies it, flips a field, and shows verification fail:

```bash
pnpm dlx tsx scripts/tamper-tester.ts
```

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16.4.2 (App Router, Turbopack) |
| Language | TypeScript (strict) |
| UI | Tailwind CSS v4, shadcn/ui, Base UI, Lucide, Motion, visx charts |
| Database / Auth | Supabase Postgres + Supabase Auth with RLS (`owner` / `admin` / `viewer` / `buyer`) |
| Payments | Razorpay Node SDK, test mode only |
| Agents | LangGraph + LangChain, Groq (`openai/gpt-oss-20b`) or Google Gemini |
| Tests | Vitest (unit tests only — no integration/e2e by design) |
| Package manager | pnpm 10.29.3 |

---

## Getting started

### Prerequisites

- **Node.js 20.9+** (required by Next.js 16)
- **pnpm 10+** (`corepack enable` is the easiest way to get it)
- **Supabase CLI** for migrations
- A **Supabase project** (cloud or local)
- **Razorpay test-mode keys** from the Razorpay dashboard
- Optional: a **Groq** or **Google AI Studio** API key for the agents

### 1. Install

```bash
git clone https://github.com/avesh-pathak/ai-growth-razorpay.git
cd ai-growth-razorpay
pnpm install
```

### 2. Configure environment

Create `.env` in the project root:

```dotenv
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<publishable-key>
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>

# Razorpay — test mode only
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=<key-secret>
RAZORPAY_WEBHOOK_SECRET=<webhook-secret>

# Agents (optional — set one provider)
GROK_API_KEY=<groq-api-key>
# GOOGLE_API_KEY=<google-ai-studio-key>
# LLM_PROVIDER=groq   # or gemini
```

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Yes | Supabase publishable/anon key (browser-safe) |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Server-side admin client; **never expose to the browser** |
| `RAZORPAY_KEY_ID` | Yes | Razorpay test key ID |
| `RAZORPAY_KEY_SECRET` | Yes | Razorpay test key secret; **server-only** |
| `RAZORPAY_WEBHOOK_SECRET` | For webhooks | HMAC-SHA256 verification of Razorpay webhook payloads |
| `GROK_API_KEY` | For agents | Groq API key (note the spelling used by the code: `GROK`, not `GROQ`) |
| `GOOGLE_API_KEY` | For agents | Google AI Studio key; used when Gemini is selected |
| `LLM_PROVIDER` | No | `groq` or `gemini`; otherwise auto-detected from available keys |
| `POLICY_SIGNING_SECRET` | Recommended | Receipt signing secret; falls back to a demo secret if unset |
| `SUPABASE_DB_URL` | Optional | Postgres connection string for the LangGraph checkpointer |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Optional | Reserved for Razorpay Standard Checkout; not needed by the current simulated completion flow |

> Never commit `.env`, log secrets, or import server-only keys into client components.

### 3. Set up the database

Link the Supabase project, preview the migrations, then apply them:

```bash
supabase link --project-ref <project-ref>
supabase db push --dry-run   # always preview first
supabase db push
```

The migrations create the catalog, trust-spine, commerce, and profile tables, enable RLS, add merchant read policies, and install the append-only triggers on `audit_events`.

Using the Supabase CLI's local stack instead of a cloud project? Run `supabase start` and `supabase db reset`, then point the `NEXT_PUBLIC_SUPABASE_*` and `SUPABASE_SERVICE_ROLE_KEY` variables at the local URLs and keys that `supabase start` prints.

### 4. Seed the catalog

```bash
pnpm dlx tsx scripts/seed.ts
```

This upserts the 100 deterministic SKUs from `lib/data/products.ts` into Supabase and adds a few illustrative audit events for the activity feed. The catalog upsert is idempotent; re-running also inserts another batch of sample audit events.

### 5. Run

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### 6. Create accounts

Register at `/register` and choose an account type:

- **Merchant** → `owner` role, routed to `/dashboard` after signup.
- **Buyer** → `viewer` role, routed to `/products`.

Use one of each to see both halves of the story.

---

## Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start the dev server with Turbopack |
| `pnpm build` | Production build (includes TypeScript checking) |
| `pnpm start` | Run the production build |
| `pnpm lint` | Run ESLint |
| `pnpm test` | Run all Vitest unit tests once |
| `pnpm test:watch` | Run Vitest in watch mode |
| `pnpm dlx tsx scripts/seed.ts` | Seed products and SKUs |
| `pnpm dlx tsx scripts/tamper-tester.ts` | Demo the audit-chain tamper test |

> `scripts/*.ts` are run with `tsx`, which is not a project dependency. `pnpm dlx` fetches it on demand, so no extra install step is needed.

---

## Project structure

```text
.
├── app/
│   ├── api/                  # Thin Route Handlers (catalog, quote, checkout, agents, ...)
│   ├── dashboard/            # Merchant area: overview, products, orders, refunds, analytics
│   ├── buyer/                # Buyer dashboard and analytics
│   ├── products/             # Storefront and product detail
│   ├── chat/                 # Merchant Agent conversation surface
│   ├── checkout/             # Quote → gate → payment → receipt flow
│   ├── agent-activity/       # Live audit/trace view
│   ├── purchase-runtime/     # Gate decision workbench
│   └── login/, register/     # Auth screens
├── components/
│   ├── ui/                   # shadcn/ui primitives
│   ├── charts/               # visx-based dashboard charts
│   ├── purchase-flow/        # Homepage visualisation of the purchase runtime
│   └── iso/                  # Isometric illustration kit
├── lib/
│   ├── agent/                # Merchant + Buyer graphs, tools, LLM provider, checkpointer
│   ├── policy/               # Gate, mandates, receipts, audit store, types
│   ├── payments/             # Razorpay client and signature verification
│   ├── checkout/             # Capture + receipt orchestration
│   ├── prompts/              # Versioned agent prompts
│   ├── supabase/             # Browser, server, and admin clients
│   └── data/                 # Deterministic 100-SKU catalog
├── supabase/migrations/      # SQL migrations (schema, RLS, triggers)
├── scripts/                  # Seed and tamper-tester CLIs
├── types/                    # Ambient type declarations
├── proxy.ts                  # Supabase session refresh (Next.js 16 proxy convention)
└── design.md                 # Locked design system and tokens
```

---

## API surface

All money amounts are integer **paise**. Errors use stable codes such as `mandate_expired`, `quote_expired`, `price_mismatch`, `out_of_stock`, and `rate_limited`.

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| `GET` | `/api/catalog` | Public | Paginated, filterable agent-readable catalog (`category`, `q`, `slug`, `page`, `limit`, `full`) |
| `GET` | `/api/products` | Public | Catalog list from Supabase |
| `POST` | `/api/products` | Merchant | Create a product/SKU |
| `PATCH` | `/api/products/[id]` | Merchant | Update price, stock, or metadata |
| `DELETE` | `/api/products/[id]` | Merchant | Delete a product/SKU |
| `POST` | `/api/quote` | Public | Authoritative priced cart with a 5-minute TTL |
| `POST` | `/api/checkout` | Session | Quote + mandate → Policy Gate → Razorpay test order; returns block verdict and receipt on failure |
| `POST` | `/api/checkout/complete` | Session | Test-mode capture, receipt issuance, and audit event |
| `GET` | `/api/mandates` | Session | List the buyer's mandates |
| `POST` | `/api/mandates` | Session | Create, verify, narrow, or revoke a mandate |
| `GET` | `/api/orders` | Session | List the buyer's orders |
| `GET` | `/api/orders/[id]` | Session | Order and payment status |
| `GET` | `/api/receipts` | Session | List recent receipts |
| `GET` | `/api/receipts/[id]` | Public | Fetch a receipt and verify its hash |
| `GET` | `/api/refunds` | Merchant | List refund audit events |
| `POST` | `/api/refunds` | Merchant | Create a linked refund (full or partial) |
| `POST` | `/api/webhooks/razorpay` | HMAC | Verify the webhook signature over the raw body |
| `POST` | `/api/agent/chat` | Session | Merchant Agent tool-calling conversation |
| `POST` | `/api/agent/buy` | Session | Buyer Agent purchase from a single SKU or a goal + budget |
| `GET` | `/api/agent/stream` | Session | SSE stream of Buyer-Agent node/tool/gate/receipt events |
| `POST` | `/api/agent/resume` | Session | Resume a HITL-interrupted graph run |
| `GET` | `/api/agent-keys` | Session | List agent API keys |
| `POST` | `/api/agent-keys` | Session | Create or revoke an agent key (secret shown once; only a SHA-256 hash is stored) |
| `GET` | `/api/audit/events` | Session | Recent hash-chained audit events |

---

## Five-minute demo

1. **Register** a Merchant and a Buyer account.
2. **Merchant dashboard** (`/dashboard`) — inspect revenue, low stock, recent orders, and the audit feed.
3. **Merchant Agent** (`/chat`) — ask for a setup under a budget. It searches the catalog, drafts a proposal, and the gate approves or blocks it before you see a buyable recommendation.
4. **Storefront** (`/products`) — add items to the cart and go through `/checkout`. Watch the quote, gate verdict, Razorpay test order, and receipt.
5. **Buyer Agent** (`/agent-activity` or **Buy with agent** on a product) — give it a goal and budget. It plans the cart, quotes, checks the mandate, and completes the purchase without clicks.
6. **Flagship failure** — try a cart above the mandate's per-order cap, or a below-floor proposal. The checkout returns `blocked`, the determining rule, a signed receipt, and cheaper in-stock alternatives. Nothing is charged.
7. **Verify** — open a receipt at `/api/receipts/[id]` (hash check), then run `pnpm dlx tsx scripts/tamper-tester.ts` to prove a modified audit entry fails verification.
8. **Refund** — as the merchant, issue a full or partial refund from `/dashboard/refunds`; the audit trail shows the linked charge/refund pair.

---

## Testing

```bash
pnpm test      # Vitest unit suite
pnpm lint      # ESLint
pnpm build     # TypeScript + production build
```

The unit suite covers the seven gate rules and precedence, mandate lifecycle and narrowing, receipt hash/signature verification, the audit hash chain, and agent graph routing/retries/HITL behaviour. There are **47 unit tests across 6 files**, with no integration or e2e tests by design; the Razorpay flow is exercised manually during the demo.

---

## Security and test-mode constraints

- **Razorpay test mode only.** No live keys, KYC-gated features, autopay, payouts, or international payments.
- **UPI Intent and QR are live-mode only.** The demo uses the simulated test-mode completion path instead.
- **Payment Links** are capped at 30 per business in test mode; this app does not create them.
- **Webhook verification** uses HMAC-SHA256 over the raw request body with `RAZORPAY_WEBHOOK_SECRET`, not the key secret.
- **Secrets stay server-side.** The Supabase service role, Razorpay key secret, and signing secret are never imported into client bundles.
- **Money is integer paise.** No floating-point arithmetic on money.
- **RLS on every table**, with server-side writes through the service role.
- **The audit trail is append-only.** Database triggers block `UPDATE` and `DELETE`; the hash chain makes silent rewrites detectable.

---

## Status and known limitations

This is a demo build, and a few edges are deliberately simple:

- **Quotes and rate limits are held in memory.** They work for a single-process demo but are not shared across serverless instances.
- **Payment completion is simulated.** `/api/checkout/complete` records capture and receipt issuance in the same shape as the webhook path. The webhook handler verifies signatures, but full event processing and `x-razorpay-event-id` dedupe are still stubbed.
- **The LangGraph Postgres checkpointer is optional.** Without `SUPABASE_DB_URL`, the graphs use an in-memory saver. HITL interrupt/resume is implemented, but durable checkpointing needs the Postgres connection string.
- **Merchant chat sessions are client-held.** Multi-turn conversation state is not yet persisted server-side.
- **Analytics are demo-grade.** Revenue, conversion, and restock forecasts are computed from seeded orders and catalog stock, not production traffic.

---

## Documentation

- [`design.md`](design.md) — locked design system: palette, type scale, motion, component recipes.
- [`AGENTS.md`](AGENTS.md) — engineering conventions, Next.js 16 notes, and repo rules.
- `.scratch/agentic-commerce/spec.md` — the full buildable product spec and decision tickets (local-only, gitignored).
- `GLOSSARY.md` — domain vocabulary (local-only, gitignored).

---

Built for the Razorpay AI Buildathon. Razorpay is used in test mode; no real money moves.
