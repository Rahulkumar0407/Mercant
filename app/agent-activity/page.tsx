// app/agent-activity/page.tsx — Agent activity & hash-chained audit ledger (Mercant A+)

"use client";

import { useCallback, useEffect, useState } from "react";
import { Activity, FileCheck2, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PageHeader } from "@/components/shell/PageHeader";
import { MetricCard } from "@/components/ui/metric-card";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { PolicyVerdictBadge, type PolicyVerdictStatus } from "@/components/status";
import { formatPaise } from "@/lib/data/products";

type AuditPayload = {
  totalPaise?: number;
  outcome?: string;
  determiningRule?: string;
  reason?: string;
  [key: string]: unknown;
};

type AuditEvent = {
  id: string;
  created_at: string;
  actor: string;
  action: string;
  entity_type: string;
  entity_id: string;
  payload: AuditPayload | null;
  hash: string;
};

type Receipt = {
  id: string;
  order_id: string;
  total_paise?: number;
  canonical_body: Record<string, unknown> | null;
  hash: string;
  created_at: string;
};

type Mandate = {
  id: string;
  envelope: {
    maxPerOrderPaise?: number;
    maxDailyPaise?: number;
    expiry?: string;
  } | null;
  issued_at: string;
  revoked_at: string | null;
  checkout_hash: string | null;
};

function toVerdict(action: string, outcome?: string): PolicyVerdictStatus {
  if (outcome === "approved" || action.includes("allowed")) return "approved";
  if (outcome === "blocked" || outcome === "failed" || action.includes("blocked")) return "blocked";
  return "pending";
}

export default function AgentActivityPage() {
  const [events, setEvents] = useState<AuditEvent[]>([]);
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [mandates, setMandates] = useState<Mandate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [eRes, rRes, mRes] = await Promise.all([
        fetch("/api/audit/events?limit=60"),
        fetch("/api/receipts?limit=20"),
        fetch("/api/mandates"),
      ]);
      if (!eRes.ok || !rRes.ok || !mRes.ok) throw new Error("Could not load agent activity.");
      const [eData, rData, mData] = await Promise.all([eRes.json(), rRes.json(), mRes.json()]);
      setEvents(eData.events ?? []);
      setReceipts(rData.receipts ?? []);
      setMandates(mData.mandates ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load agent activity.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(load);
  }, [load]);

  const proposals = events.filter(
    (e) => e.action === "proposal.allowed" || e.action === "proposal.blocked" || e.action === "policy.evaluated",
  );
  const blockedProposals = proposals.filter((e) => e.action.includes("blocked") || e.payload?.outcome === "blocked").length;

  return (
    <main className="min-h-[calc(100dvh-4.5rem)]">
      <div className="max-w-frame mx-auto w-full px-4 sm:px-6 lg:px-8 xl:px-24 2xl:px-32 py-8">
        <PageHeader
          title="Agent activity"
          description="Live hash-chained audit events, policy proposals, mandates, and receipts"
        />

        <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          <MetricCard title="Audit events" value={loading ? "…" : events.length} icon={<Activity className="size-4" />} loading={loading} />
          <MetricCard title="Proposals logged" value={loading ? "…" : proposals.length} icon={<FileCheck2 className="size-4" />} loading={loading} />
          <MetricCard title="Blocked proposals" value={loading ? "…" : blockedProposals} icon={<ShieldCheck className="size-4" />} loading={loading} />
          <MetricCard title="Receipts issued" value={loading ? "…" : receipts.length} loading={loading} />
        </div>

        {loading ? (
          <Card>
            <CardContent className="space-y-3 py-6">
              <Skeleton className="h-9 w-56" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </CardContent>
          </Card>
        ) : error ? (
          <ErrorState title="Couldn't load activity" description={error} onRetry={load} />
        ) : (
          <Tabs defaultValue="audit">
            <TabsList>
              <TabsTrigger value="audit">Audit trail</TabsTrigger>
              <TabsTrigger value="proposals">Proposals</TabsTrigger>
              <TabsTrigger value="mandates">Mandates &amp; receipts</TabsTrigger>
            </TabsList>

            <TabsContent value="audit" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Hash-chained audit events (newest first)</CardTitle>
                </CardHeader>
                <CardContent className="p-0 max-sm:p-4">
                  {events.length === 0 ? (
                    <EmptyState
                      icon={<Activity className="size-6" />}
                      title="No events yet"
                      description="Run a buyer-agent purchase or a chat to populate the audit trail."
                    />
                  ) : (
                    <Table className="table-cards">
                      <TableHeader>
                        <TableRow>
                          <TableHead>When</TableHead>
                          <TableHead>Actor</TableHead>
                          <TableHead>Action</TableHead>
                          <TableHead>Entity</TableHead>
                          <TableHead>Hash</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {events.map((e) => (
                          <TableRow key={e.id}>
                            <TableCell data-label="When" className="font-mono text-xs text-muted-foreground tabular-nums">
                              {new Date(e.created_at).toLocaleTimeString()}
                            </TableCell>
                            <TableCell data-label="Actor">
                              <Badge
                                variant="outline"
                                style={{
                                  backgroundColor: e.actor.includes("buyer") ? "var(--status-info-bg, rgba(121,160,252,0.16))" : "var(--status-pending-bg)",
                                  color: e.actor.includes("buyer") ? "var(--status-info-fg, #1e429f)" : "var(--status-pending-fg)",
                                  borderColor: "transparent",
                                }}
                              >
                                {e.actor}
                              </Badge>
                            </TableCell>
                            <TableCell data-label="Action" className="font-medium text-sm">{e.action}</TableCell>
                            <TableCell data-label="Entity" className="font-mono text-xs text-muted-foreground">
                              {e.entity_type}:{e.entity_id.slice(0, 12)}
                            </TableCell>
                            <TableCell data-label="Hash" className="font-mono text-xs text-muted-foreground">
                              {e.hash?.slice(0, 12)}…
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="proposals" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Proposal log (merchant + buyer agent)</CardTitle>
                </CardHeader>
                <CardContent>
                  {proposals.length === 0 ? (
                    <EmptyState
                      icon={<FileCheck2 className="size-6" />}
                      title="No proposals yet"
                      description="Allowed and blocked agent proposals will appear here."
                    />
                  ) : (
                    <div className="space-y-3">
                      {proposals.map((e) => (
                        <div key={e.id} className="rounded-xl border border-border bg-card p-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-medium text-sm">{e.action}</span>
                            <PolicyVerdictBadge status={toVerdict(e.action, e.payload?.outcome)} size="sm" />
                          </div>
                          <p className="mt-1.5 font-mono text-xs text-muted-foreground tabular-nums">
                            {e.payload?.totalPaise ? `${formatPaise(e.payload.totalPaise)} · ` : ""}
                            {e.actor} · {new Date(e.created_at).toLocaleString()}
                          </p>
                          {e.payload?.determiningRule && (
                            <p className="mt-1.5 text-xs text-muted-foreground">
                              Blocked at <code className="rounded bg-muted px-1 py-0.5">{e.payload.determiningRule}</code> — {e.payload.reason}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="mandates" className="mt-4 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Mandates</CardTitle>
                </CardHeader>
                <CardContent>
                  {mandates.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No mandates yet. Run a buyer-agent purchase to create one.</p>
                  ) : (
                    <div className="space-y-3">
                      {mandates.map((m) => (
                        <div key={m.id} className="rounded-xl border border-border bg-card p-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-xs font-medium">{m.id}</span>
                            <Badge
                              variant="outline"
                              style={
                                m.revoked_at
                                  ? { backgroundColor: "var(--status-stop-bg)", color: "var(--status-stop-fg)", borderColor: "transparent" }
                                  : { backgroundColor: "var(--status-ok-bg)", color: "var(--status-ok-fg)", borderColor: "transparent" }
                              }
                            >
                              {m.revoked_at ? "revoked" : "active"}
                            </Badge>
                          </div>
                          <p className="mt-1.5 font-mono text-xs text-muted-foreground tabular-nums">
                            per-order {formatPaise(m.envelope?.maxPerOrderPaise ?? 0)} · daily {formatPaise(m.envelope?.maxDailyPaise ?? 0)} · expires{" "}
                            {m.envelope?.expiry ? new Date(m.envelope.expiry).toLocaleTimeString() : "—"}
                          </p>
                          {m.checkout_hash && (
                            <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                              checkout hash: {m.checkout_hash.slice(0, 16)}…
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Receipts</CardTitle>
                </CardHeader>
                <CardContent>
                  {receipts.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No receipts yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {receipts.map((r) => {
                        const body = (r.canonical_body ?? {}) as { outcome?: string; totalPaise?: number; total_paise?: number };
                        const total =
                          typeof r.total_paise === "number"
                            ? r.total_paise
                            : typeof body.totalPaise === "number"
                              ? body.totalPaise
                              : typeof body.total_paise === "number"
                                ? body.total_paise
                                : undefined;
                        const outcome = typeof body.outcome === "string" ? body.outcome : undefined;
                        return (
                          <div key={r.id} className="rounded-xl border border-border bg-card p-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-mono text-xs font-medium">{r.id}</span>
                              <PolicyVerdictBadge status={toVerdict("", outcome)} size="sm" />
                            </div>
                            <p className="mt-1.5 font-mono text-xs text-muted-foreground tabular-nums">
                              {total ? `${formatPaise(total)} · ` : ""}
                              {new Date(r.created_at).toLocaleString()} · hash {r.hash?.slice(0, 12)}…
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )}
      </div>
    </main>
  );
}
