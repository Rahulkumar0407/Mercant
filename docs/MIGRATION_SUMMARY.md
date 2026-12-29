# Migration Summary — Mercant

## Adopted repository

- Source URL: https://github.com/avesh-pathak/ai-growth-razorpay.git
- Branch: main
- Fetched commit SHA: c4c85084d4c49d45b6896739b19f019f05c5a202
- Active project path: /home/rahul/razorpay

## Legacy backup

- Full copy: /home/rahul/razorpay-legacy-original (renamed from previous working tree)
- Archived snapshot: /home/rahul/razorpay-legacy-backup-20261224-224600 (rsync, excluding node_modules/.next) + .tar.gz
- Preserved in backup: .env, .opencode/agents/, .scratch/, AGENTS.md, legacy-tracked-changes.patch, legacy-git-status.txt

## What was removed from the active application

- All in-progress local modifications (MongoDB migration attempt, idempotency/checkout experiments, extra API routes under app/api/internal and app/api/user, Mongo scripts) were discarded in favor of the clean upstream implementation.
- No MongoDB dependency remains; persistence is Supabase (Postgres + Auth + RLS).

## What was preserved

- .opencode/agents/ (15 Agency Agents) copied into the new project.
- Compatible credentials from the old .env: Razorpay test keys (validated), Supabase URL/keys (unreachable — see below), GROK_API_KEY (validated).
- .env.example created with placeholders.

## New architecture

- Next.js 16.4.2 (App Router, Turbopack), TypeScript strict
- Supabase Postgres + Auth + RLS (replaces MongoDB)
- Razorpay test mode
- LangGraph + LangChain agents (Groq/Gemini)
- Vitest unit tests (47 tests, 6 files)

## Files changed

- package.json: added missing `zod` dependency (^4.6.7) required by lib/agent/tools.ts
- pnpm-lock.yaml: regenerated for zod
- .env: recreated from compatible old credentials (MongoDB vars dropped)
- .env.example: created
- .opencode/: preserved agents
- docs/LOCAL_SETUP.md, docs/MIGRATION_SUMMARY.md: created

## Tests executed

- pnpm test: 6 files, 47 tests passed
- pnpm lint: 74 problems (60 errors, 14 warnings) — pre-existing in upstream source
- pnpm build: succeeded (TypeScript clean)
- tamper-tester: passed (chain valid; tampering detected)
- Dev server: homepage 200; /api/products returns catalog_unavailable (Supabase unreachable)
- Razorpay credentials: validated (HTTP 200)
- Groq credentials: validated (HTTP 200)
- Supabase credentials: NOT reachable (DNS NXDOMAIN for scdaffbnpwfqmxbtdidy.supabase.co)

## Remaining problems

- Supabase project URL does not resolve; user must create/unpause a Supabase project and update .env, then run migrations + seed.
- Next.js 16.4.2 has a known security advisory; build/dev emit a fatal security nudge on first run (retry bypasses). User should decide on security upgrade.
- Lint has 60 pre-existing errors in upstream source.
