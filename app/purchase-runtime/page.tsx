// app/purchase-runtime/page.tsx — Autonomous purchase runtime & 7-rule Policy Gate trace (Mercant A+)

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shell/PageHeader";
import { PolicyVerdictBadge, PaymentStatusBadge } from "@/components/status";
import { formatPaise } from "@/lib/data/products";
import { cn } from "@/lib/utils";

const ITEMS = [
  { name: "V60", sub: "Brewers", price: 189900, pid: "p1" },
  { name: "C40", sub: "Grinders", price: 1299900, pid: "p7" },
  { name: "Stagg", sub: "Kettles", price: 699900, pid: "p11" },
  { name: "scale", sub: "Accessories", price: 249900, pid: "p15" },
  { name: "filters", sub: "Accessories", price: 49900, pid: "p14" },
  { name: "beans", sub: "Beans", price: 74900, pid: "p21" },
];

const TOTAL = ITEMS.reduce((s, i) => s + i.price, 0);

const RULES = [
  { name: "Mandates", status: "passed" },
  { name: "Categories", status: "passed" },
  { name: "Price check", status: "passed" },
  { name: "Margin floor", status: "passed" },
  { name: "Order cap", status: "failed" },
  { name: "Daily cap", status: "skipped" },
  { name: "Velocity", status: "skipped" },
] as const;

const AUDIT = [
  "shopper.requested",
  "merchant.proposal_created",
  "merchant.proposal_submitted",
  "policy.evaluating",
  "policy.blocked · mandate_exceeded",
];

export default function PurchaseRuntimePage() {
  return (
    <main id="main" className="min-h-[calc(100dvh-4.5rem)]">
      <div className="max-w-frame mx-auto w-full px-4 sm:px-6 lg:px-8 xl:px-24 2xl:px-32 py-8">
        <PageHeader
          title="Purchase runtime"
          description="Illustrative 7-rule deterministic Policy Gate trace — zero real money moves"
          actions={
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                style={{
                  backgroundColor: "var(--status-pending-bg)",
                  color: "var(--status-pending-fg)",
                  borderColor: "transparent",
                }}
              >
                Illustrative trace
              </Badge>
              <PolicyVerdictBadge status="blocked" size="sm" />
            </div>
          }
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="text-sm font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                Merchant agent · conversation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="rounded-xl bg-muted/50 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">Shopper</p>
                <p className="mt-1 text-sm text-foreground">
                  Can you put together a midweek pour-over setup — the essentials?
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">Merchant agent</p>
                <p className="mt-1 text-sm text-foreground">
                  On it — I pulled six items from the live catalog. Bundle proposal below, priced at vendor list.
                </p>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Proposal submitted — the Policy Gate reviews it before anything is buyable.
                </p>
                <div className="mt-2.5">
                  <PolicyVerdictBadge status="blocked" label="policy.blocked · mandate_exceeded" size="sm" />
                </div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">Bundle proposal</p>
                  <PolicyVerdictBadge status="blocked" size="sm" />
                </div>
                <ul className="mt-3 space-y-2">
                  {ITEMS.slice(0, 3).map((it) => (
                    <li key={it.name} className="flex items-center justify-between text-sm">
                      <span className="text-foreground">{it.name}</span>
                      <span className="font-mono tabular-nums text-muted-foreground">{formatPaise(it.price)}</span>
                    </li>
                  ))}
                  <li className="text-xs text-muted-foreground">+ 3 more lines</li>
                </ul>
                <div className="mt-3 flex items-center justify-between border-t border-border pt-2.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    Total · vendor list
                  </span>
                  <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                    {formatPaise(TOTAL)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                Policy gate
              </CardTitle>
              <PolicyVerdictBadge status="blocked" size="sm" />
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">Seven rules · precedence order · first failure wins</p>
              <ul className="space-y-2">
                {RULES.map((r) => (
                  <li key={r.name} className="flex items-center justify-between rounded-lg bg-muted/40 px-3 py-2 text-xs">
                    <span className="flex items-center gap-2 font-medium text-foreground">
                      <span
                        className={cn(
                          "size-2 shrink-0 rounded-full",
                          r.status === "passed" && "bg-[#0E7A45] dark:bg-[#5EDB96]",
                          r.status === "failed" && "bg-[#9E2A1B] dark:bg-[#FF8C73]",
                          r.status === "skipped" && "border border-muted-foreground/50",
                        )}
                      />
                      {r.name}
                    </span>
                    <span
                      className={cn(
                        "font-mono text-[10px] uppercase tracking-[0.12em]",
                        r.status === "failed" ? "text-destructive font-semibold" : "text-muted-foreground",
                      )}
                    >
                      {r.status}
                    </span>
                  </li>
                ))}
              </ul>
              <div
                className="rounded-xl border p-3"
                style={{
                  backgroundColor: "var(--status-stop-bg)",
                  borderColor: "transparent",
                  color: "var(--status-stop-fg)",
                }}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] font-semibold">Determining rule</p>
                <p className="mt-1 text-xs font-semibold">Per-order cap (BM-5520)</p>
                <p className="mt-1 text-[11px] opacity-90">
                  Quote {formatPaise(TOTAL)} exceeds buyer max {formatPaise(2000000)}.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                Storefront · catalog snapshot
              </CardTitle>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">6 SKUs</span>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {ITEMS.map((it) => (
                  <div key={it.name} className="rounded-xl border border-border bg-card p-3">
                    <div className="aspect-[4/3] overflow-hidden rounded-lg bg-muted/70" />
                    <p className="mt-2 truncate text-sm font-medium text-foreground">{it.name}</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{it.sub}</p>
                    <p className="mt-1 font-mono text-xs tabular-nums text-foreground">{formatPaise(it.price)}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                  Mandates
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5">
                <div className="flex items-center justify-between rounded-xl border border-border p-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">Merchant</p>
                    <p className="font-mono text-xs font-medium text-foreground">MM-8841</p>
                  </div>
                  <PolicyVerdictBadge status="approved" label="verified" size="sm" />
                </div>
                <div className="flex items-center justify-between rounded-xl border border-border p-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">Buyer</p>
                    <p className="font-mono text-xs font-medium text-foreground">BM-5520</p>
                  </div>
                  <PolicyVerdictBadge status="approved" label="verified" size="sm" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                  Payment · test mode
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <PaymentStatusBadge status="pending" size="sm" />
                <p className="text-xs text-muted-foreground">
                  Razorpay test processor — blocked before order creation so no charge is attempted.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="md:col-span-2 xl:col-span-3">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                Audit log
              </CardTitle>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                append-only · illustrative ledger
              </span>
            </CardHeader>
            <CardContent>
              <ol className="flex flex-wrap gap-2.5">
                {AUDIT.map((e, i) => (
                  <li
                    key={e}
                    className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-border bg-muted/30 px-3.5 py-2"
                  >
                    <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="whitespace-nowrap font-mono text-[11.5px] text-foreground">{e}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
