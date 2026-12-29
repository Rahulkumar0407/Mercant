// app/buyer/page.tsx — Buyer dashboard (Mercant A+, real API reads)

"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import { ShieldCheck, ShoppingBag, ReceiptText, FileCheck2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PageHeader } from "@/components/shell/PageHeader";
import { MetricCard } from "@/components/ui/metric-card";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { PaymentStatusBadge, PolicyVerdictBadge, type PaymentStatus, type PolicyVerdictStatus } from "@/components/status";
import { formatPaise } from "@/lib/data/products";

interface Order {
  id: string;
  created_at: string;
  total_paise: number;
  status: string;
}

interface Receipt {
  id: string;
  order_id: string | null;
  canonical_body: {
    proposal?: { totalPaise?: number };
    outcome?: "approved" | "blocked" | "failed";
  } | null;
}

interface Mandate {
  id: string;
  envelope: {
    maxPerOrderPaise?: number;
    maxDailyPaise?: number;
    expiry?: string;
  } | null;
  revoked_at: string | null;
}

function mandateStatus(m: Mandate): "active" | "revoked" | "expired" {
  if (m.revoked_at) return "revoked";
  const expiry = m.envelope?.expiry ? new Date(m.envelope.expiry).getTime() : NaN;
  if (Number.isFinite(expiry) && expiry < Date.now()) return "expired";
  return "active";
}

function toPaymentStatus(raw: string): PaymentStatus {
  if (raw === "captured" || raw === "authorized" || raw === "failed" || raw === "refunded" || raw === "pending") {
    return raw;
  }
  return "unavailable";
}

function toVerdictStatus(raw: string | undefined): PolicyVerdictStatus {
  if (raw === "approved") return "approved";
  if (raw === "blocked" || raw === "failed") return "blocked";
  return "pending";
}

export default function BuyerDashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [mandates, setMandates] = useState<Mandate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [unauth, setUnauth] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    setUnauth(false);
    try {
      const supabase = createClient();
      const { data } = await supabase.auth.getUser().catch(() => ({ data: { user: null } }));
      setUser(data.user);

      const [oRes, rRes, mRes] = await Promise.all([
        fetch("/api/orders?limit=50"),
        fetch("/api/receipts?limit=50"),
        fetch("/api/mandates"),
      ]);

      if (oRes.status === 401 || rRes.status === 401 || mRes.status === 401) {
        setUnauth(true);
        return;
      }
      if (!oRes.ok || !rRes.ok || !mRes.ok) {
        throw new Error("Could not load buyer workspace data right now.");
      }

      const [oData, rData, mData] = await Promise.all([oRes.json(), rRes.json(), mRes.json()]);
      setOrders((oData.orders ?? []) as Order[]);
      setReceipts((rData.receipts ?? []) as Receipt[]);
      setMandates((mData.mandates ?? []) as Mandate[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load buyer workspace data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(load);
  }, [load]);

  const totalSpent = orders.reduce((s, o) => s + (o.total_paise || 0), 0);
  const activeMandates = mandates.filter((m) => mandateStatus(m) === "active");
  const blockedCount = receipts.filter((r) => r.canonical_body?.outcome === "blocked").length;

  return (
    <main className="min-h-[calc(100dvh-4.5rem)]">
      <div className="max-w-frame mx-auto w-full px-4 sm:px-6 lg:px-8 xl:px-24 2xl:px-32 py-8">
        <PageHeader
          title="Buyer workspace"
          description={user?.email ? `Signed in as ${user.email}` : "Mandates, spending limits, orders, and signed receipts"}
          actions={
            <Link href="/products">
              <Button className="h-10 sm:h-9">Browse catalog</Button>
            </Link>
          }
        />

        {unauth && !loading ? (
          <Card className="mb-6">
            <CardContent className="flex flex-wrap items-center justify-between gap-4 py-6">
              <div>
                <h2 className="text-base font-semibold">Sign in to view your buyer workspace</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Access your active spending mandates, order history, and signed receipts.
                </p>
              </div>
              <Link href="/login">
                <Button>Sign in</Button>
              </Link>
            </CardContent>
          </Card>
        ) : error && !loading ? (
          <ErrorState title="Couldn't load buyer workspace" description={error} onRetry={load} />
        ) : (
          <>
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl bg-[#15151D] p-5 text-[#FAF5EA] shadow-sm">
                <p className="text-xs font-medium text-[#FAF5EA]/70">Total spent (test mode)</p>
                <div className="mt-2 font-mono text-2xl font-semibold tabular-nums tracking-tight">
                  {loading ? <Skeleton className="h-8 w-28 bg-white/15" /> : formatPaise(totalSpent)}
                </div>
                <p className="mt-2 text-xs font-medium text-[#FFD84D]">
                  {orders.length} order{orders.length === 1 ? "" : "s"} recorded
                </p>
              </div>
              <MetricCard
                title="Active mandates"
                value={loading ? "…" : activeMandates.length}
                description={`${mandates.length} total`}
                icon={<ShieldCheck className="size-4" />}
                loading={loading}
              />
              <MetricCard
                title="Signed receipts"
                value={loading ? "…" : receipts.length}
                description="Policy-checked records"
                icon={<ReceiptText className="size-4" />}
                loading={loading}
              />
              <MetricCard
                title="Blocked attempts"
                value={loading ? "…" : blockedCount}
                description="Stopped by rules"
                icon={<FileCheck2 className="size-4" />}
                loading={loading}
              />
            </div>

            <div className="grid grid-cols-1 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Active mandates</CardTitle>
                </CardHeader>
                <CardContent className="p-0 max-sm:p-4">
                  {loading ? (
                    <div className="space-y-2 p-4">
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                  ) : mandates.length === 0 ? (
                    <EmptyState
                      icon={<ShieldCheck className="size-6" />}
                      title="No mandates yet"
                      description="Run a buyer-agent purchase from the catalog to create a signed spending mandate."
                    />
                  ) : (
                    <Table className="table-cards">
                      <TableHeader>
                        <TableRow>
                          <TableHead>Mandate ID</TableHead>
                          <TableHead>Per-order cap</TableHead>
                          <TableHead>Daily cap</TableHead>
                          <TableHead>Expiry</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {mandates.map((m) => {
                          const st = mandateStatus(m);
                          const badgeStyle =
                            st === "active"
                              ? { backgroundColor: "var(--status-ok-bg)", color: "var(--status-ok-fg)", borderColor: "transparent" }
                              : st === "revoked"
                                ? { backgroundColor: "var(--status-stop-bg)", color: "var(--status-stop-fg)", borderColor: "transparent" }
                                : { backgroundColor: "var(--status-pending-bg)", color: "var(--status-pending-fg)", borderColor: "transparent" };
                          return (
                            <TableRow key={m.id}>
                              <TableCell data-label="Mandate ID" className="font-mono text-xs">{m.id}</TableCell>
                              <TableCell data-label="Per-order cap" className="font-mono tabular-nums">{formatPaise(m.envelope?.maxPerOrderPaise)}</TableCell>
                              <TableCell data-label="Daily cap" className="font-mono tabular-nums">{formatPaise(m.envelope?.maxDailyPaise)}</TableCell>
                              <TableCell data-label="Expiry" className="text-xs text-muted-foreground">
                                {m.envelope?.expiry ? new Date(m.envelope.expiry).toLocaleDateString() : "—"}
                              </TableCell>
                              <TableCell data-label="Status">
                                <Badge variant="outline" style={badgeStyle}>{st}</Badge>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Order history</CardTitle>
                </CardHeader>
                <CardContent className="p-0 max-sm:p-4">
                  {loading ? (
                    <div className="space-y-2 p-4">
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                  ) : orders.length === 0 ? (
                    <EmptyState
                      icon={<ShoppingBag className="size-6" />}
                      title="No orders yet"
                      description="Orders placed through checkout or your buyer agent will appear here."
                      action={
                        <Link href="/products">
                          <Button variant="outline" size="sm">Start shopping</Button>
                        </Link>
                      }
                    />
                  ) : (
                    <Table className="table-cards">
                      <TableHeader>
                        <TableRow>
                          <TableHead>Order ID</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Total</TableHead>
                          <TableHead>Payment</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {orders.map((o) => (
                          <TableRow key={o.id}>
                            <TableCell data-label="Order ID" className="font-mono text-xs">{o.id}</TableCell>
                            <TableCell data-label="Date" className="text-xs text-muted-foreground">{new Date(o.created_at).toLocaleDateString()}</TableCell>
                            <TableCell data-label="Total" className="font-mono tabular-nums">{formatPaise(o.total_paise)}</TableCell>
                            <TableCell data-label="Payment">
                              <PaymentStatusBadge status={toPaymentStatus(o.status)} size="sm" />
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Policy-checked receipts</CardTitle>
                </CardHeader>
                <CardContent className="p-0 max-sm:p-4">
                  {loading ? (
                    <div className="space-y-2 p-4">
                      <Skeleton className="h-10 w-full" />
                    </div>
                  ) : receipts.length === 0 ? (
                    <EmptyState
                      icon={<ReceiptText className="size-6" />}
                      title="No receipts yet"
                      description="Every policy evaluation emits a signed receipt for review."
                    />
                  ) : (
                    <Table className="table-cards">
                      <TableHeader>
                        <TableRow>
                          <TableHead>Receipt ID</TableHead>
                          <TableHead>Order</TableHead>
                          <TableHead>Total</TableHead>
                          <TableHead>Policy verdict</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {receipts.map((r) => (
                          <TableRow key={r.id}>
                            <TableCell data-label="Receipt ID" className="font-mono text-xs">{r.id}</TableCell>
                            <TableCell data-label="Order" className="font-mono text-xs text-muted-foreground">{r.order_id ?? "—"}</TableCell>
                            <TableCell data-label="Total" className="font-mono tabular-nums">{formatPaise(r.canonical_body?.proposal?.totalPaise)}</TableCell>
                            <TableCell data-label="Policy verdict">
                              <PolicyVerdictBadge status={toVerdictStatus(r.canonical_body?.outcome)} size="sm" />
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
