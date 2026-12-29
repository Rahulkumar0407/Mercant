// app/buyer/analytics/page.tsx — Buyer spend & guardrail analytics (Mercant A+)

"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PageHeader } from "@/components/shell/PageHeader";
import { MetricCard } from "@/components/ui/metric-card";
import { formatPaise } from "@/lib/data/products";

const purchaseHistory = [
  { month: "Aug", amount: 349900, orders: 1 },
  { month: "Sep", amount: 1899000, orders: 2 },
  { month: "Oct", amount: 2564400, orders: 3 },
];

const topCategories = [
  { category: "Brewers", pct: 40 },
  { category: "Grinders", pct: 25 },
  { category: "Beans", pct: 20 },
  { category: "Accessories", pct: 15 },
];

const MAX_AMOUNT = 3000000; // ₹30,000 axis ceiling
const Y_TICKS = [3000000, 2000000, 1000000, 0];

export default function BuyerAnalyticsPage() {
  const totalSpent = purchaseHistory.reduce((s, p) => s + p.amount, 0);
  const totalOrders = purchaseHistory.reduce((s, p) => s + p.orders, 0);
  const avgOrderValue = Math.round(totalSpent / totalOrders);

  return (
    <main className="min-h-[calc(100dvh-4.5rem)]">
      <div className="max-w-frame mx-auto w-full px-4 sm:px-6 lg:px-8 xl:px-24 2xl:px-32 py-8">
        <PageHeader
          title="Buyer analytics"
          description="Monthly spend and category breakdown"
          actions={
            <Badge
              variant="outline"
              style={{
                backgroundColor: "var(--status-pending-bg)",
                color: "var(--status-pending-fg)",
                borderColor: "transparent",
              }}
            >
              Illustrative preview
            </Badge>
          }
        />

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-[#15151D] p-5 text-[#FAF5EA] shadow-sm">
            <p className="text-xs font-medium text-[#FAF5EA]/70">Total spend (sample)</p>
            <div className="mt-2 font-mono text-2xl font-semibold tabular-nums tracking-tight">
              {formatPaise(totalSpent)}
            </div>
            <p className="mt-2 text-xs font-medium text-[#79A0FC]">Across {purchaseHistory.length} months</p>
          </div>
          <MetricCard title="Total orders" value={totalOrders} description="Illustrative sample" />
          <MetricCard title="Avg order value" value={formatPaise(avgOrderValue)} description="Integer paise" />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Monthly spending (INR)</CardTitle>
            </CardHeader>
            <CardContent>
              {/* HTML Y-axis overlay ensures ₹ ticks are never clipped on desktop or 390px mobile */}
              <div className="flex gap-3">
                <div className="flex flex-col justify-between pb-6 text-right font-mono text-[11px] tabular-nums text-muted-foreground shrink-0">
                  {Y_TICKS.map((tick) => (
                    <span key={tick}>₹{Math.round(tick / 100000)}k</span>
                  ))}
                </div>
                <div className="relative flex-1 min-w-0">
                  <div className="pointer-events-none absolute inset-x-0 top-0 bottom-6 flex flex-col justify-between">
                    {Y_TICKS.map((tick) => (
                      <div key={tick} className="w-full border-t border-dashed border-border" />
                    ))}
                  </div>
                  <div className="relative flex h-48 items-end justify-around gap-4 px-2 pb-6">
                    {purchaseHistory.map((p) => {
                      const heightPct = Math.max(8, Math.round((p.amount / MAX_AMOUNT) * 100));
                      return (
                        <div key={p.month} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                          <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                            {formatPaise(p.amount)}
                          </span>
                          <div
                            className="w-full max-w-16 rounded-t-lg transition-all"
                            style={{ height: `${heightPct}%`, backgroundColor: "#79A0FC" }}
                            aria-label={`${p.month}: ${formatPaise(p.amount)}`}
                          />
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex justify-around px-2 text-xs font-medium text-muted-foreground">
                    {purchaseHistory.map((p) => (
                      <span key={p.month} className="flex-1 text-center">{p.month}</span>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Spending by category</CardTitle>
            </CardHeader>
            <CardContent className="p-0 max-sm:p-4">
              <Table className="table-cards">
                <TableHeader>
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead>Share of spend</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topCategories.map((c) => (
                    <TableRow key={c.category}>
                      <TableCell data-label="Category" className="font-medium">{c.category}</TableCell>
                      <TableCell data-label="Share of spend">
                        <div className="flex items-center gap-3">
                          <div className="h-2.5 w-full max-w-36 overflow-hidden rounded-full bg-muted">
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${c.pct}%`, backgroundColor: "#79A0FC" }}
                            />
                          </div>
                          <span className="font-mono text-xs tabular-nums text-muted-foreground">{c.pct}%</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
