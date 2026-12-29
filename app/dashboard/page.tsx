// app/dashboard/page.tsx — Merchant overview (Mercant A+)

"use client";

import { useCallback, useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHeader } from "@/components/shell/PageHeader";
import { MetricCard } from "@/components/ui/metric-card";
import { ErrorState } from "@/components/ui/error-state";
import { EmptyState } from "@/components/ui/empty-state";
import { ResponsiveDataList } from "@/components/shared/ResponsiveDataList";
import { PolicyVerdictBadge } from "@/components/status/PolicyVerdictBadge";
import { PaymentStatusBadge } from "@/components/status/PaymentStatusBadge";
import { ReceiptVerificationBadge } from "@/components/status/ReceiptVerificationBadge";
import { formatPaise, formatOrderId } from "@/lib/format";
import Link from "next/link";

interface Product {
  id: string;
  name: string;
  stock: number;
  margin_pct: number | string;
  list_price_paise: number;
  products: { category: string | null } | null;
}

interface AuditEvent {
  id: string;
  created_at: string;
  actor: string;
  action: string;
  entity_type: string;
  entity_id: string;
  payload: { outcome?: string; verdict?: string } | null;
}

interface Order {
  id: string;
  status: string;
  total_paise: number;
  created_at: string;
  receipt_id: string | null;
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6" aria-hidden>
      <Skeleton className="h-8 w-56" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-28 w-full" />
        ))}
      </div>
      <Skeleton className="h-64 w-full" />
    </div>
  );
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [auditEvents, setAuditEvents] = useState<AuditEvent[]>([]);
  const [todayKey, setTodayKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const supabase = createClient();
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
      setTodayKey(new Date().toDateString());
      const [prodRes, ordRes, auditRes] = await Promise.all([
        fetch("/api/products?limit=200"),
        fetch("/api/orders?limit=200"),
        fetch("/api/audit/events?limit=20"),
      ]);
      if (!prodRes.ok || !ordRes.ok || !auditRes.ok) throw new Error("request failed");
      const [prodData, ordData, auditData] = await Promise.all([prodRes.json(), ordRes.json(), auditRes.json()]);
      setProducts(
        (prodData.items as { id: string; name: string; stock: number; marginPct: number; pricePaise: number; category: string }[]).map((p) => ({
          id: p.id,
          name: p.name,
          stock: p.stock,
          margin_pct: p.marginPct,
          list_price_paise: p.pricePaise,
          products: { category: p.category },
        })),
      );
      if (ordData.orders) setOrders(ordData.orders as Order[]);
      if (auditData.events) setAuditEvents(auditData.events as AuditEvent[]);
    } catch {
      setError("We couldn't load the dashboard right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(load);
  }, [load]);

  const paidOrders = orders.filter((o) => o.status === "captured" || o.status === "paid");
  const paidTotal = paidOrders.reduce((sum, o) => sum + (o.total_paise ?? 0), 0);
  const revenueToday = todayKey
    ? paidOrders
        .filter((o) => new Date(o.created_at).toDateString() === todayKey)
        .reduce((sum, o) => sum + (o.total_paise ?? 0), 0)
    : 0;
  const avgOrder = paidOrders.length > 0 ? Math.round(paidTotal / paidOrders.length) : 0;

  if (loading) return <DashboardSkeleton />;
  if (error) {
    return (
      <div className="p-6">
        <ErrorState title="Couldn't load dashboard" description={error} onRetry={load} />
      </div>
    );
  }

  return (
    <div className="space-y-8 p-6">
      <PageHeader title="Merchant overview" description={user?.email ?? "Signed-in workspace"} />

      {/* Hero KPI band */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <Card className="md:col-span-2 bg-[var(--bg-sidebar)] text-white">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-white/70">Revenue today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="font-mono text-3xl font-semibold tabular-nums tracking-tight text-[#FFD84D]">
              {formatPaise(revenueToday)}
            </div>
            <p className="mt-1 text-xs text-white/60">Captured test-mode volume</p>
          </CardContent>
        </Card>
        <MetricCard title="Orders" value={orders.length} description="Total orders" />
        <MetricCard title="Avg order value" value={formatPaise(avgOrder)} description="Paid orders" />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <MetricCard title="Products" value={products.length} description="Catalog SKUs" />
        <MetricCard title="Paid revenue" value={formatPaise(paidTotal)} description={`${paidOrders.length} paid`} />
      </div>

      {/* Products */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Products</CardTitle>
          <Link href="/dashboard/products">
            <Button variant="outline" size="sm">Manage products</Button>
          </Link>
        </CardHeader>
        <CardContent>
          <Table className="table-cards">
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Margin</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.slice(0, 10).map((p) => (
                <TableRow key={p.id}>
                  <TableCell data-label="Name" className="font-medium">{p.name}</TableCell>
                  <TableCell data-label="Category">{p.products?.category ?? "—"}</TableCell>
                  <TableCell data-label="Price">{formatPaise(p.list_price_paise)}</TableCell>
                  <TableCell data-label="Stock">{p.stock}</TableCell>
                  <TableCell data-label="Margin">{Number(p.margin_pct) || 0}%</TableCell>
                  <TableCell data-label="Status">
                    <Badge
                      variant="outline"
                      style={
                        p.stock > 0
                          ? { backgroundColor: "var(--status-ok-bg)", color: "var(--status-ok-fg)", borderColor: "transparent" }
                          : { backgroundColor: "var(--status-stop-bg)", color: "var(--status-stop-fg)", borderColor: "transparent" }
                      }
                    >
                      {p.stock > 0 ? "In stock" : "Out of stock"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Recent transactions preview */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent transactions</CardTitle>
          <Link href="/dashboard/orders">
            <Button variant="outline" size="sm">View all</Button>
          </Link>
        </CardHeader>
        <CardContent>
          {orders.length === 0 ? (
            <EmptyState title="No transactions yet" description="Checkouts through the storefront or buyer agent land here." />
          ) : (
            <ResponsiveDataList
              rows={orders.slice(0, 8)}
              getRowId={(o) => o.id}
              onDetail={() => {}}
              detailLabel="View"
              columns={[
                { key: "id", label: "Order ID", render: (o) => <span className="font-mono tabular-nums">{formatOrderId(o.id)}</span> },
                { key: "date", label: "Date", render: (o) => new Date(o.created_at).toLocaleString() },
                { key: "total", label: "Total", render: (o) => formatPaise(o.total_paise), className: "font-mono tabular-nums" },
                { key: "verdict", label: "Policy verdict", render: () => <PolicyVerdictBadge status="approved" size="sm" /> },
                { key: "payment", label: "Payment status", render: (o) => <PaymentStatusBadge status={o.status === "captured" || o.status === "paid" ? "captured" : o.status === "failed" ? "failed" : "pending"} size="sm" /> },
                { key: "receipt", label: "Receipt status", render: (o) => <ReceiptVerificationBadge status={o.receipt_id ? "verified" : "missing"} size="sm" /> },
              ]}
            />
          )}
        </CardContent>
      </Card>

      {/* Audit trail */}
      <Card>
        <CardHeader><CardTitle>Live audit trail</CardTitle></CardHeader>
        <CardContent>
          {auditEvents.length === 0 ? (
            <p className="text-sm text-muted-foreground">No audit events yet. Run a buyer-agent purchase or a chat to populate the trail.</p>
          ) : (
            <Table className="table-cards">
              <TableHeader>
                <TableRow>
                  <TableHead>Time</TableHead>
                  <TableHead>Actor</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Entity</TableHead>
                  <TableHead>Verdict</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {auditEvents.map((e) => {
                  const verdict = e.payload && typeof e.payload === "object" ? (e.payload.outcome ?? e.payload.verdict) : undefined;
                  return (
                    <TableRow key={e.id}>
                      <TableCell data-label="Time" className="font-mono text-sm text-muted-foreground">
                        {new Date(e.created_at).toLocaleTimeString()}
                      </TableCell>
                      <TableCell data-label="Actor" className="text-muted-foreground">{e.actor}</TableCell>
                      <TableCell data-label="Action" className="font-mono text-sm">{e.action}</TableCell>
                      <TableCell data-label="Entity" className="font-mono text-xs text-muted-foreground">
                        {e.entity_type} · {e.entity_id}
                      </TableCell>
                      <TableCell data-label="Verdict">
                        {verdict ? (
                          <Badge variant={String(verdict) === "approved" ? "default" : "destructive"}>
                            {String(verdict)}
                          </Badge>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

