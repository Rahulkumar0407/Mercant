// app/chat/page.tsx — Merchant Agent chat workspace (Mercant A+, real LLM + gate-checked proposals)

"use client";

import { useState } from "react";
import { SendHorizontal, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shell/PageHeader";
import { PolicyVerdictBadge } from "@/components/status";
import { formatPaise } from "@/lib/data/products";
import { cn } from "@/lib/utils";

type Proposal = {
  skuIds: string[];
  lines: { sku: string; short: string; quantity: number; unitPaise: number }[];
  totalPaise: number;
  verdict: { outcome: string; determiningRule?: string; reason?: string };
};

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  proposals?: Proposal[];
  trace?: { thought: string; toolCall: string; result: string }[];
};

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm the Merchant Agent for Kindred Coffee Supply. Tell me what you're trying to brew and your budget, and I'll put together a gate-checked bundle.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showTrace, setShowTrace] = useState(false);

  async function handleSend() {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    const history = messages.map((m) => ({ role: m.role, content: m.content }));
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setLoading(true);

    try {
      const res = await fetch("/api/agent/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg, history }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: `Sorry - ${data?.message ?? "something went wrong"}.` },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.reply, proposals: data.proposals, trace: data.trace },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Network error - please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-[calc(100dvh-4.5rem)]">
      <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 py-8">
        <PageHeader
          title="Merchant agent chat"
          description="Ask for bundles or recommendations — every proposal is checked by the Policy Gate"
          actions={
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-9"
              onClick={() => setShowTrace((v) => !v)}
            >
              {showTrace ? "Hide reasoning" : "Show reasoning"}
            </Button>
          }
        />

        <Card className="mb-4">
          <CardContent className="p-4 sm:p-5">
            <div className="space-y-4 max-h-[58vh] overflow-y-auto pr-1">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}
                >
                  <div
                    className={cn(
                      "max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                      m.role === "user"
                        ? "bg-[#15151D] text-[#FAF5EA] dark:bg-[#FFD84D] dark:text-[#15151D]"
                        : "bg-muted/70 text-foreground border border-border/60",
                    )}
                  >
                    {m.role === "assistant" && (
                      <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                        <Sparkles className="size-3" aria-hidden="true" />
                        Merchant agent
                      </div>
                    )}
                    <p className="whitespace-pre-wrap">{m.content}</p>

                    {m.proposals && m.proposals.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {m.proposals.map((p, pi) => {
                          const approved = p.verdict?.outcome === "approved";
                          return (
                            <div
                              key={pi}
                              className="rounded-xl border border-border bg-card p-3 text-foreground"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <PolicyVerdictBadge
                                  status={approved ? "approved" : "blocked"}
                                  label={
                                    approved
                                      ? "Gate approved"
                                      : `Blocked: ${p.verdict?.determiningRule ?? "policy"}`
                                  }
                                  size="sm"
                                />
                                <span className="font-mono text-xs font-semibold tabular-nums">
                                  {formatPaise(p.totalPaise)}
                                </span>
                              </div>
                              <ul className="mt-2.5 space-y-1">
                                {p.lines.map((l, li) => (
                                  <li
                                    key={li}
                                    className="flex items-center justify-between gap-3 text-xs"
                                  >
                                    <span className="truncate">
                                      {l.short} × {l.quantity}
                                    </span>
                                    <span className="shrink-0 font-mono tabular-nums text-muted-foreground">
                                      {formatPaise(l.unitPaise)}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                              {!approved && p.verdict?.reason && (
                                <p className="mt-2 text-xs leading-snug text-muted-foreground">
                                  {p.verdict.reason}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {showTrace && m.trace && m.trace.length > 0 && (
                      <div className="mt-3 rounded-xl border border-border bg-background/80 p-2.5">
                        <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                          Reasoning trace
                        </p>
                        <ul className="space-y-1">
                          {m.trace.map((t, ti) => (
                            <li
                              key={ti}
                              className="font-mono text-[11px] leading-snug text-muted-foreground"
                            >
                              <span className="text-foreground/80">{t.toolCall}</span> —{" "}
                              {t.result.slice(0, 120)}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl border border-border/60 bg-muted/70 px-4 py-2.5 text-sm text-muted-foreground">
                    Thinking…
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="sticky bottom-3 flex gap-2 rounded-2xl border border-border bg-card p-2 shadow-sm">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask for a pour-over kit under ₹3,000…"
            aria-label="Message the Merchant Agent"
            enterKeyHint="send"
            className="h-11 flex-1 border-0 bg-transparent shadow-none focus-visible:ring-0"
            disabled={loading}
          />
          <Button
            className="h-11 px-4"
            onClick={handleSend}
            disabled={loading || !input.trim()}
          >
            <SendHorizontal className="mr-1.5 size-4" aria-hidden="true" />
            Send
          </Button>
        </div>
      </div>
    </main>
  );
}
