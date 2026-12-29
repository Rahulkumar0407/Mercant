# Local Setup — Mercant

## Prerequisites

- Node.js 20.9+ (required by Next.js 16)
- pnpm 10+ (`corepack enable`)
- Supabase CLI (for migrations): `npm i -g supabase` or via brew
- A Supabase project (cloud) — see Credentials
- Razorpay test-mode keys
- Optional: Groq or Google AI Studio API key for the agents

## Install

```bash
pnpm install
```

## Environment variables

Copy `.env.example` to `.env` and fill in real values. Server-only secrets must never be prefixed with `NEXT_PUBLIC_`.

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Yes | Supabase publishable/anon key (browser-safe) |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Server-side admin client; never expose to browser |
| `RAZORPAY_KEY_ID` | Yes | Razorpay test key ID |
| `RAZORPAY_KEY_SECRET` | Yes | Razorpay test key secret; server-only |
| `RAZORPAY_WEBHOOK_SECRET` | For webhooks | HMAC-SHA256 verification of Razorpay webhook payloads |
| `GROK_API_KEY` | For agents | Groq API key (note spelling: `GROK`) |
| `GOOGLE_API_KEY` | For agents | Google AI Studio key; used when Gemini selected |
| `LLM_PROVIDER` | No | `groq` or `gemini`; otherwise auto-detected from available keys |
| `POLICY_SIGNING_SECRET` | Recommended | Receipt signing secret; falls back to a demo secret if unset |
| `SUPABASE_DB_URL` | Optional | Postgres connection string for the LangGraph checkpointer |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Optional | Reserved for Razorpay Standard Checkout |

## Database setup

```bash
supabase link --project-ref <project-ref>
supabase db push --dry-run   # always preview first
supabase db push
```

Migrations live in `supabase/migrations/`.

## Seed catalog

```bash
pnpm dlx tsx scripts/seed.ts
```

Idempotent upsert of the 100 deterministic SKUs.

## Run

```bash
pnpm dev          # http://localhost:3000
pnpm build        # production build (TypeScript included)
pnpm start        # run production build
pnpm lint         # ESLint
pnpm test         # Vitest unit suite
```

## Tamper test

```bash
pnpm dlx tsx scripts/tamper-tester.ts
```

## Troubleshooting

- `catalog_unavailable` / fetch failed: Supabase project URL unreachable or credentials invalid. Verify `NEXT_PUBLIC_SUPABASE_URL` resolves and project is not paused.
- Missing `zod`: run `pnpm install` (added to dependencies).
- Razorpay errors: ensure keys are test-mode (`rzp_test_...`).
- Agents unavailable: set `GROK_API_KEY` or `GOOGLE_API_KEY`.
