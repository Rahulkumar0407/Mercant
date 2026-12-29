-- Migration 006: Harden roles, tenant scoping, and trust-table RLS
-- WRITE ONLY — DO NOT APPLY REMOTELY WITHOUT REVIEWING A DRY RUN FIRST.
--
-- Pre-apply read-only verification query (run in Supabase SQL editor before applying):
--   select id, email, role, created_at
--   from public.profiles
--   where role in ('owner', 'admin')
--   order by created_at asc;
--
-- Confirm every row returned above is an authorized merchant account.
-- Downgrade any unauthorized test account with:
--   update public.profiles set role = 'buyer' where id = '<uuid>';
--
-- To provision a legitimate merchant owner after this migration is applied,
-- use the service role / SQL editor explicitly:
--   update public.profiles set role = 'owner' where id = '<merchant-user-uuid>';

-- ---------------------------------------------------------------------------
-- 1) Lock down handle_new_user(): ALWAYS assign 'buyer' (never trust client metadata)
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, role)
  values (new.id, new.email, 'buyer')
  on conflict (id) do nothing;

  return new;
end;
$$;

-- Prevent clients from mutating profiles.role directly
revoke update (role) on public.profiles from anon, authenticated;

-- ---------------------------------------------------------------------------
-- 2) Add merchant_id tenant column (nullable first for safe backfill) + indexes
-- ---------------------------------------------------------------------------
alter table public.products add column if not exists merchant_id uuid references auth.users(id);
alter table public.orders   add column if not exists merchant_id uuid references auth.users(id);
alter table public.payments add column if not exists merchant_id uuid references auth.users(id);
alter table public.mandates add column if not exists merchant_id uuid references auth.users(id);

create index if not exists idx_products_merchant_id on public.products(merchant_id);
create index if not exists idx_orders_merchant_id   on public.orders(merchant_id);
create index if not exists idx_payments_merchant_id on public.payments(merchant_id);
create index if not exists idx_mandates_merchant_id on public.mandates(merchant_id);

-- Backfill example (replace <PRIMARY_MERCHANT_UUID> before running in production):
--   update public.products set merchant_id = '<PRIMARY_MERCHANT_UUID>' where merchant_id is null;
--   update public.orders   set merchant_id = '<PRIMARY_MERCHANT_UUID>' where merchant_id is null;
--   update public.payments set merchant_id = '<PRIMARY_MERCHANT_UUID>' where merchant_id is null;
--   update public.mandates set merchant_id = '<PRIMARY_MERCHANT_UUID>' where merchant_id is null;

-- ---------------------------------------------------------------------------
-- 3) Scope merchant read policies to merchant_id = (select auth.uid())
-- ---------------------------------------------------------------------------
drop policy if exists "orders_read_merchant" on public.orders;
create policy "orders_read_merchant" on public.orders
  for select
  to authenticated
  using (
    merchant_id = (select auth.uid())
    and exists (
      select 1 from public.profiles pr
      where pr.id = (select auth.uid())
        and pr.role in ('owner', 'admin')
    )
  );

drop policy if exists "payments_read_merchant" on public.payments;
create policy "payments_read_merchant" on public.payments
  for select
  to authenticated
  using (
    merchant_id = (select auth.uid())
    and exists (
      select 1 from public.profiles pr
      where pr.id = (select auth.uid())
        and pr.role in ('owner', 'admin')
    )
  );

drop policy if exists "mandates_read_merchant" on public.mandates;
create policy "mandates_read_merchant" on public.mandates
  for select
  to authenticated
  using (
    merchant_id = (select auth.uid())
    and exists (
      select 1 from public.profiles pr
      where pr.id = (select auth.uid())
        and pr.role in ('owner', 'admin')
    )
  );

-- ---------------------------------------------------------------------------
-- 4) Drop public SELECT on receipts and audit_events; scope to authenticated
-- ---------------------------------------------------------------------------
drop policy if exists "receipts_read_all" on public.receipts;
create policy "receipts_read_scoped" on public.receipts
  for select
  to authenticated
  using (
    exists (
      select 1 from public.orders o
      where o.id = receipts.order_id
        and (
          o.buyer_id = (select auth.uid())
          or (
            o.merchant_id = (select auth.uid())
            and exists (
              select 1 from public.profiles pr
              where pr.id = (select auth.uid())
                and pr.role in ('owner', 'admin')
            )
          )
        )
    )
    or exists (
      select 1 from public.mandates m
      where m.id = receipts.mandate_id
        and (
          m.buyer_id = (select auth.uid())
          or (
            m.merchant_id = (select auth.uid())
            and exists (
              select 1 from public.profiles pr
              where pr.id = (select auth.uid())
                and pr.role in ('owner', 'admin')
            )
          )
        )
    )
  );

drop policy if exists "audit_events_read_all" on public.audit_events;
create policy "audit_events_read_scoped" on public.audit_events
  for select
  to authenticated
  using (
    actor = 'user:' || (select auth.uid())::text
    or exists (
      select 1 from public.profiles pr
      where pr.id = (select auth.uid())
        and pr.role in ('owner', 'admin')
        and (
          audit_events.payload->>'merchantId' = (select auth.uid())::text
          or audit_events.payload->>'userId' = (select auth.uid())::text
        )
    )
  );
