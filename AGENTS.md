<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md — Mercant

## Project overview

Agentic-commerce project for the Razorpay AI Buildathon (Track 01: "AI Growth & Agentic Commerce"). A fictional specialty-coffee store where two AI agents act on a shared, deterministic Policy Gate:

- **Merchant Agent** (growth half) — conversational selling, upsell, bundles, cross-sell to humans.
- **Buyer Agent** (agentic-commerce half) — fetches the catalog, reasons over a goal + budget, checks out with zero human clicks.

Every money action is bounded by a signed, time-bounded **mandate** and explained by a signed **receipt**; an append-only, hash-chained audit trail is verifiable by a third party via a runnable tamper-tester.

**This repo currently holds the spec + project scaffold.** The buildable spec lives at `.scratch/agentic-commerce/spec.md` (29.6 KB). The wayfinding map lives at `.scratch/agentic-commerce/map.md` with 18 decision tickets under `.scratch/agentic-commerce/issues/`. UI design is deferred (ticket 11 open) until design inspiration is supplied.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16.4.2 (App Router, Turbopack) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 + shadcn/ui (base-nova preset, CSS variables) |
| Database / Auth | Supabase (Postgres, Auth, RLS, Realtime) via `@supabase/supabase-js` + `@supabase/ssr` |
| Payments | Razorpay (test mode only) |
| Package manager | pnpm 10.29.3 |
| Linting | ESLint 9 + eslint-config-next |
| Unit tests | Vitest (unit tests only — no integration/e2e by decision) |

**Important:** Next.js 16 has breaking changes. Before writing code, read the relevant guide in `node_modules/next/dist/docs/`. The `middleware` file convention is deprecated — use `proxy.ts` (already migrated).

## Project structure

```
mercant/
├── app/                    # Next.js App Router (pages, layouts, app/api/ Route Handlers)
├── components/             # shadcn/ui components (components/ui/) + shared UI
│   └── ui/                 # shadcn primitives (button, etc.)
├── lib/                    # Server modules (testable logic, out of the HTTP layer)
│   ├── supabase/           # Supabase clients (client.ts, server.ts)
│   ├── utils.ts            # cn() helper (shadcn)
│   └── (future) agent/     # Merchant + Buyer agents
│   └── (future) policy/    # Policy Gate, mandates, receipts
│   └── (future) payments/  # Razorpay client, webhooks
│   └── (future) prompts/   # Versioned prompt files
├── proxy.ts                # Supabase session-refresh proxy (Next 16 convention)
├── public/                 # Static assets
├── .env                    # Secrets (gitignored) — Razorpay test keys + Supabase vars
├── .scratch/               # Wayfinding map, tickets, spec, research (gitignored)
├── GLOSSARY.md             # Domain terms (gitignored, local)
├── AGENTS.md               # This file
└── components.json         # shadcn config
```

## Key commands

```bash
pnpm dev          # Start dev server (http://localhost:3000)
pnpm build        # Production build (TypeScript check included)
pnpm start        # Start production server
pnpm lint         # ESLint
```

## Environment variables

See `.env` (gitignored). Required:

| Variable | Purpose |
|---|---|
| `RAZORPAY_KEY_ID` | Razorpay test key ID (`rzp_test_…`) |
| `RAZORPAY_KEY_SECRET` | Razorpay test key secret |
| `RAZORPAY_WEBHOOK_SECRET` | Webhook signature verification secret |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Razorpay key ID exposed to the browser |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable (anon) key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server-only, never exposed) |

**Rules:** never commit `.env`. Never log or return secret values. Never put keys in client bundles. Razorpay is test-mode only (no KYC, no live money).

## Architecture conventions

- **Server modules in `lib/`, HTTP in `app/api/`.** `lib/` holds testable logic (agents, policy, payments); Route Handlers in `app/api/` are thin wrappers. This keeps the gate and agents unit-testable.
- **Money as integer subunits (paise/cents).** No float arithmetic on money anywhere.
- **Rolling daily caps** reset at midnight in the merchant's configured timezone (default UTC).
- **Seed data** from a fixed seed (deterministic) for reproducible demos.
- **Supabase clients:** use `lib/supabase/client.ts` in Client Components, `lib/supabase/server.ts` in Server Components/Route Handlers/Server Actions. The proxy (`proxy.ts`) refreshes the session — do not remove it.
- **RLS per role** (owner/admin/viewer) on every Supabase table; server-side writes use the service role (bypass).
- **Migrations:** SQL files in `supabase/migrations/`, applied via `supabase db push`. **Always run `supabase db push --dry-run` first** to preview what will be applied and catch breaking changes (dropped columns, type mismatches, constraint violations) before touching the database. Only run the real `supabase db push` after the dry run is clean. Never apply a migration blind.

## Conventions

- **Path alias:** `@/*` maps to the project root (e.g., `@/lib/utils`, `@/components/ui/button`).
- **Components:** shadcn/ui primitives in `components/ui/`; shared components in `components/`. Add new shadcn components with `npx shadcn@latest add <component>`.
- **Tailwind v4:** no `tailwind.config.js` — configuration lives in `app/globals.css` via `@theme`. Use CSS variables for theming.
- **TypeScript strict mode** is on. Avoid `any`; use proper types.
- **No integration/e2e tests** (by decision). Vitest unit tests only (gate rules, mandate lifecycle, receipt hash/signature, tamper-tester).
- **No observability beyond the audit trail** (by decision). The audit trail is the only observability surface.

## Important rules

1. **Test mode only.** All Razorpay calls use test keys. Never switch to live mode or implement KYC-gated features (autopay tokens, live payouts, bank transfer, emandate, paylater, cardless EMI, international, BharatQR, RazorpayX/Route).
2. **Idempotency is refund-only** in Razorpay. Order creation needs app-side dedupe via `X-Idempotency-Key` + a server dedupe table.
3. **UPI Intent and QR scans are live-mode only.** The demo must use UPI collect / mock bank page.
4. **Payment Links are capped at 30 per business in test mode.** Don't create more in dev/test loops.
5. **Webhook signature** is HMAC-SHA256 over the **raw body** with the **webhook secret** (not the key secret). Dedupe via `x-razorpay-event-id`.
6. **All money as integer subunits** (paise/cents). No float arithmetic on money.
7. **Secrets never in client bundles, never logged, never returned in API responses.**
8. **Migrations: always dry-run first.** Run `supabase db push --dry-run` before every `supabase db push`. Never apply a migration without previewing it.
9. **Git: never run `git add` or `git push` without explicit user permission.** Stage and push only when the user says so. Undo/commit decisions belong to the user.

## Spec & wayfinding

- **Spec:** `.scratch/agentic-commerce/spec.md` — the buildable spec (16 sections). Read this before building any feature.
- **Map:** `.scratch/agentic-commerce/map.md` — the wayfinding map (index of decisions).
- **Tickets:** `.scratch/agentic-commerce/issues/` — one file per decision ticket.
- **Research:** `.scratch/agentic-commerce/research/` — findings from the 4 research tickets.
- **Glossary:** `GLOSSARY.md` — domain terms (implementation-free).
- **UI design:** deferred. Ticket 11 (`Web app UX blueprint`) is open until design inspiration is supplied. Don't invent a visual design; ask the user.

## Domain terms (quick reference)

- **Merchant Agent** — AI that sells for the merchant (growth half).
- **Buyer Agent** — AI that buys from the merchant (agentic-commerce half).
- **Policy Gate** — deterministic service that vets every money-adjacent action; holds veto.
- **Mandate** — signed, scoped, time-bounded authorization to spend.
- **Receipt** — canonical signed record of a money-adjacent action (proposal, rule checked, outcome, reason, hashes).
- **Audit Trail** — append-only log of every money-adjacent action, proposal, and verdict.
- **Quote** — authoritative priced cart (prices re-fetched), 5-min TTL; distinct from an order.
- **SKU** — purchasable unit; a Product may have multiple SKUs (variants).

See `GLOSSARY.md` for the full list. (Note: `GLOSSARY.md` and `.scratch/` are gitignored — local-only artifacts.)

## Next.js 16 notes

- This is **not** the Next.js you know. Read `node_modules/next/dist/docs/` before writing code.
- `middleware.ts` is deprecated → use `proxy.ts` (already migrated).
- `cookies()` is async in Server Components/Route Handlers.
- Turbopack is the default bundler.
- Cache Components and Partial Prefetching are enabled by default.
- Heed deprecation notices; the AGENTS.md `nextjs-agent-rules` block is auto-regenerated by `next dev`.

## Agency Agents — Development Orchestration

This project has a project-scoped team of Agency Agents in `.opencode/agents/`. They are real OpenCode subagents installed from `msitarzewski/agency-agents` with its official OpenCode converter and installer, then normalized to native V2 frontmatter. Invoke them through OpenCode's `subagent` tool by ID. Do not describe delegation in prose as if it happened.

The upstream agent prompts are generic. This file, the Mercant spec, and the project rules below take priority whenever they conflict.

Installed from upstream commit `b37b5bb33b78f2c1d6567d98e25ca818e3259219` (2026-10-24). To refresh, run the upstream installer with `--tool opencode` and the same `--agent` list, then remove the deprecated `name` frontmatter field and restore the edit-deny rule on `code-reviewer` and `reality-checker`. `opencode debug agents` is the V2 equivalent of `opencode agent list`.

### Installed agents

| Agent ID | Role | Primary use |
|---|---|---|
| `backend-architect` | Backend Architect | Supabase/Postgres schema/indexes, API design, transactions, atomic inventory, idempotent checkout |
| `ai-engineer` | AI Engineer | LangGraph graphs, tool calling, prompts, buyer/merchant agent execution |
| `senior-developer` | Senior Developer | Production implementation and focused fixes |
| `frontend-developer` | Frontend Developer | Next.js/React UI implementation after design direction is approved |
| `payments-billing-engineer` | Payments & Billing Engineer | Razorpay orders, webhooks, refunds, reconciliation, idempotency |
| `application-security-engineer` | Application Security Engineer | Threat modeling, authorization review, secure code review |
| `senior-secops-engineer` | Senior SecOps Engineer | Secrets, auth/session controls, headers, input validation, payment hardening |
| `agentic-identity-trust-architect` | Agentic Identity & Trust Architect | Mandates, delegation, receipts, tamper-evident audit design |
| `multi-agent-systems-architect` | Multi-Agent Systems Architect | Merchant/Buyer topology, handoffs, failure recovery, human-in-the-loop gate |
| `code-reviewer` | Code Reviewer | Correctness, regressions, maintainability (read-only) |
| `test-automation-engineer` | Test Automation Engineer | Vitest unit tests and verification within project testing rules |
| `reality-checker` | Reality Checker | Evidence-based acceptance and release verification (read-only) |
| `devops-automator` | DevOps Engineer | Environment configuration, CI/build checks, deployment safety |
| `product-manager` | Product Manager | Scope, priorities, acceptance criteria |
| `senior-project-manager` | Senior Project Manager | Spec-to-task breakdown, sequencing, blockers |

### Required workflow

Every development task follows:

**ANALYZE → SELECT SPECIALISTS → PLAN → IMPLEMENT → REVIEW → TEST → REPORT**

1. **Analyze.** Read the request, the relevant code, the spec, and the open tickets before delegating or editing.
2. **Select.** Choose the smallest effective team for the task. Small, local changes can be implemented directly.
3. **Plan.** State the concrete changes, risks, and verification steps. Use `product-manager` or `senior-project-manager` only when scope or sequencing is genuinely unclear.
4. **Implement.** The implementation agent makes the actual code changes in the working tree.
5. **Review.** Use `code-reviewer` for correctness/regressions and a security specialist for auth, secrets, payments, mandates, or receipts. On important changes, use both.
6. **Test.** Run the relevant Vitest tests, `pnpm lint`, and `pnpm build` when the change warrants it. Use `test-automation-engineer` for test design or failure analysis.
7. **Report.** List files changed, commands run with actual results, verified behavior, and remaining blockers. Never claim a test, payment, or agent run succeeded without evidence.

### Routing guide

| Work | Lead | Supporting specialists |
|---|---|---|
| MongoDB schema, transactions, API routes | `backend-architect` | `code-reviewer`; add `senior-secops-engineer` for auth/PII |
| Buyer/Merchant agents, LangGraph, tool calling | `ai-engineer` | `multi-agent-systems-architect`; `backend-architect` for persistence; `reality-checker` for execution claims |
| Razorpay checkout, webhooks, refunds | `payments-billing-engineer` | `backend-architect` + `senior-secops-engineer` + `test-automation-engineer`; `code-reviewer` |
| Mandates, receipts, audit chain | `agentic-identity-trust-architect` | `senior-secops-engineer` + `backend-architect`; `test-automation-engineer` for tamper tests |
| Frontend/UI | `frontend-developer` | Ask the user for design direction first (ticket 11 is open); no invented visual design |
| Full feature | `senior-project-manager` or `product-manager` → implementer | `code-reviewer` → `test-automation-engineer` → `reality-checker` |
| Production bug | `backend-architect` or `code-reviewer` to diagnose | `senior-developer` to fix → `test-automation-engineer` regression → `reality-checker` |
| Environment, CI, deployment | `devops-automator` | `senior-secops-engineer`; never deploy or change production credentials without explicit approval |

### Selection discipline

- Do not launch every agent for every task. Prefer one implementer plus the minimum reviewers needed.
- Use at most three to five specialists for a complex feature; direct implementation for a straightforward change.
- Give every subagent a self-contained brief: goal, files, constraints, what to inspect, and the expected output. Subagents start with fresh context.
- Parallelize independent reviews or investigations; do not run overlapping reviewers on the same change without a reason.
- `code-reviewer` and `reality-checker` are edit-denied by configuration. They report findings and must not modify files.
- A reviewer finding is not a fix. Route accepted findings back to the appropriate implementation agent, then re-run verification.

### Project-specific overrides for generic agents

- `senior-developer` upstream is Laravel/Livewire-centric; here it must use Next.js 16, TypeScript strict, and the existing `lib/` + `app/api/` structure.
- `payments-billing-engineer` upstream lists several PSPs; this project uses **Razorpay test mode only**. Never introduce Stripe/Adyen or live-mode behavior.
- `test-automation-engineer` upstream assumes Playwright/Cypress; this project permits **Vitest unit tests only** by decision. Do not add e2e/integration suites without explicit user approval.
- `application-security-engineer` and `senior-secops-engineer` must respect the existing auth boundary: Supabase Auth remains until explicitly migrated.
- `product-manager` and `senior-project-manager` must derive scope from the spec and open tickets, not invent roadmap items.

### Non-negotiable Mercant constraints

- **Persistence:** MongoDB Atlas is the application database (`lib/mongodb/`). Supabase Auth is retained until an explicit migration; do not replace authentication as a side effect of another task.
- **Payments:** Razorpay test mode only. Payment states must come from real Razorpay responses/webhooks — never fabricate a capture or a successful refund.
- **Policy Gate:** deterministic, server-side, and authoritative. Agents may propose; the gate decides.
- **Money:** integer subunits only; atomic inventory; idempotent checkout; signed, scoped, time-bounded mandates; signed receipts; append-only, hash-chained audit history.
- **Secrets:** never in client bundles, logs, API responses, or agent prompts.
- **UI:** design is deferred while ticket 11 is open. Ask the user before inventing a visual direction.
- **Git and data:** do not commit, push, delete project data, or modify production credentials without explicit authorization.
- **Framework:** read the relevant `node_modules/next/dist/docs/` guide before writing Next.js code; `proxy.ts` is the current session-refresh convention.

## Spec & wayfinding

- **Spec:** `.scratch/agentic-commerce/spec.md` — the buildable spec (16 sections). Read this before building any feature.
- **Map:** `.scratch/agentic-commerce/map.md` — the wayfinding map (index of decisions).
- **Tickets:** `.scratch/agentic-commerce/issues/` — one file per decision ticket.
- **Research:** `.scratch/agentic-commerce/research/` — findings from the 4 research tickets.
- **Glossary:** `GLOSSARY.md` — domain terms (implementation-free).
- **UI design:** deferred. Ticket 11 (`Web app UX blueprint`) is open until design inspiration is supplied. Don't invent a visual design; ask the user.

## Domain terms (quick reference)

- **Merchant Agent** — AI that sells for the merchant (growth half).
- **Buyer Agent** — AI that buys from the merchant (agentic-commerce half).
- **Policy Gate** — deterministic service that vets every money-adjacent action; holds veto.
- **Mandate** — signed, scoped, time-bounded authorization to spend.
- **Receipt** — canonical signed record of a money-adjacent action (proposal, rule checked, outcome, reason, hashes).
- **Audit Trail** — append-only log of every money-adjacent action, proposal, and verdict.
- **Quote** — authoritative priced cart (prices re-fetched), 5-min TTL; distinct from an order.
- **SKU** — purchasable unit; a Product may have multiple SKUs (variants).

See `GLOSSARY.md` for the full list. (Note: `GLOSSARY.md` and `.scratch/` are gitignored — local-only artifacts.)

## Next.js 16 notes

- This is **not** the Next.js you know. Read `node_modules/next/dist/docs/` before writing code.
- `middleware.ts` is deprecated → use `proxy.ts` (already migrated).
- `cookies()` is async in Server Components/Route Handlers.
- Turbopack is the default bundler.
- Cache Components and Partial Prefetching are enabled by default.
- Heed deprecation notices; the AGENTS.md `nextjs-agent-rules` block is auto-regenerated by `next dev`.

## UI Skills and Frontend Design

This project has project-scoped UI Skills installed under `.agents/skills/` (25 skills fetched via `npx ui-skills`). They are loaded through OpenCode's `skill` tool by slug.

For future frontend/UI tasks, OpenCode must:

1. Load relevant installed UI skills before implementation (start with `ui-skills-root` for routing, then the smallest useful set for the task).
2. Use the `frontend-developer` agent plus appropriate design specialists.
3. Prioritize original art direction over generic component-library layouts.
4. Use intentional typography, composition, spacing, color, and motion.
5. Maintain accessibility, responsiveness, and performance.
6. Review actual browser screenshots and animations before declaring a design complete.
7. Avoid generic AI-generated SaaS aesthetics.

Installed skills (slug → purpose):
- `ui-skills-root` — routing skill; selects the smallest useful set of UI skills by topic/stack/intent.
- `baseline-ui` — fast cleanup/polish pass for spacing, hierarchy, typography, small layout issues.
- `frontend-design` — distinctive, production-grade frontend interfaces; avoids generic AI aesthetics.
- `fixing-accessibility` — audit/fix HTML accessibility (ARIA, keyboard, focus, contrast, forms, WCAG).
- `fixing-motion-performance` — audit/fix animation performance (layout thrashing, compositor, scroll-linked motion, blur).
- `fixing-metadata` — audit/fix page metadata (titles, OG, Twitter cards, canonical URLs, JSON-LD).
- `improve-ui` — audit a product surface and write self-contained implementation plans.
- `landing-page` — landing page design with strong hierarchy, conversion flow, visual pacing.
- `web-design-guidelines` — review UI against Vercel Web Interface Guidelines.
- `rams` — design review with severity-rated findings and a 0-100 score.
- `better-ui`, `better-colors`, `better-typography` — design-engineering principles for polish, OKLCH color, typography.
- `oklch-skill` — OKLCH color workflow for consistent, accessible color systems.
- `beautiful-shadows` — depth/elevation/shadow treatment.
- `colorize` — strategic color for flat/monochrome UIs.
- `critique` — structured UX scoring and remediation.
- `audit` — technical UI quality audit (a11y, performance, theming, responsive, anti-patterns).
- `bolder` — increase visual impact/personality.
- `delight` — personality and memorable moments via interaction details.
- `masked-reveal` — masked/clip transitions and layered entrances.
- `progressive-blur` — blur transitions and layered depth effects.
- `animation-systems` — coherent animation systems.
- `animate` — build animations from scratch with purposeful decisions.
- `improve-animations` — survey animation code and produce prioritized plans.

Invocation: `skill({ id: "<slug>" })` (project-scoped). Do not install runtime dependencies for these skills; they are prompt-only.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
