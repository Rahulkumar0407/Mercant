// app/checkout/page.tsx — Focused checkout: quote → Policy Gate → Razorpay (test) → receipt

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Loader2, Lock, ShieldCheck, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatPaise } from "@/lib/data/products";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { TestModeIndicator } from "@/components/shell/TestModeIndicator";
import { BrandSymbol } from "@/components/landing/MercantEditorialArt";
import {
  PaymentStatusBadge,
  PolicyVerdictBadge,
  ReceiptVerificationBadge,
} from "@/components/status";

type Suggestion = { id: string; slug: string; name: string; pricePaise: number };

type CheckoutResult = {
  status: "created" | "blocked" | "failed";
  orderId?: string;
  receiptId?: string;
  totalPaise?: number;
  amountPaise?: number;
  verdict?: {
    outcome: string;
    determiningRule?: string;
    reason?: string;
    rules?: { rule: string; result: string }[];
  };
  suggestions?: { forSku: string; alternatives: Suggestion[] }[] | Suggestion[];
  message?: string;
};

const RULE_LABELS: Record<string, string> = {
  mandate_validity: "Mandate validity",
  category_whitelist: "Category whitelist",
  price_source_of_truth: "Price source-of-truth",
  margin_floor: "Margin floor",
  per_order_cap: "Per-order cap",
  rolling_daily_cap: "Rolling daily cap",
  velocity: "Velocity",
};

function CheckoutTopBar() {
  return (
    <header className="border-b border-border bg-card/80 backdrop-blur-xs">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-4">
          <Link
            href="/cart"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-2 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Back to cart</span>
          </Link>
          <span className="h-4 w-px bg-border" aria-hidden="true" />
          <Link href="/" className="flex items-center gap-2 text-foreground">
            <BrandSymbol className="size-6 shrink-0" />
            <span className="text-[14.5px] font-medium tracking-[-0.02em]">Mercant</span>
          </Link>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground sm:inline-flex">
            <Lock className="size-3.5" aria-hidden="true" />
            Checkout
          </span>
          <TestModeIndicator />
        </div>
      </div>
    </header>
  );
}

export default function CheckoutPage() {
  const cart = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<"review" | "result">("review");
  const [result, setResult] = useState<CheckoutResult | null>(null);
  const [captured, setCaptured] = useState<{
    receiptId: string;
    paymentId: string;
    totalPaise: number;
  } | null>(null);
  const [error, setError] = useState("");

  async function handleCheckout() {
    if (cart.items.length === 0) return;
    setLoading(true);
    setError("");
    try {
      // 1. Authoritative quote (prices re-fetched, 5-min TTL)
      const quoteRes = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          skuIds: cart.items.map((i) => i.product.id),
          quantities: cart.items.map((i) => i.qty),
        }),
      });
      const quote = await quoteRes.json();
      if (!quoteRes.ok) {
        setError(quote?.message ?? "Could not create quote. Please retry.");
        setLoading(false);
        return;
      }

      // 2. Gate-guarded checkout (mandate + Policy Gate + Razorpay order)
      const checkoutRes = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quoteId: quote.quoteId, idempotencyKey: crypto.randomUUID() }),
      });
      const checkoutData = (await checkoutRes.json()) as CheckoutResult;
      if (checkoutData.status === "blocked") {
        setResult(checkoutData);
        setStep("result");
        setLoading(false);
        return;
      }
      if (!checkoutRes.ok || checkoutData.status === "failed") {
        setError(checkoutData.message ?? "Checkout failed. Please retry.");
        setLoading(false);
        return;
      }

      // 3. Simulate capture in test mode (same path a webhook would use)
      const completeRes = await fetch("/api/checkout/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: checkoutData.orderId }),
      });
      const completeData = await completeRes.json();
      if (!completeRes.ok) {
        setError(completeData?.message ?? "Capture failed. Please retry.");
        setLoading(false);
        return;
      }
      setCaptured({
        receiptId: completeData.receiptId,
        paymentId: completeData.paymentId,
        totalPaise: completeData.totalPaise,
      });
      setResult(checkoutData);
      setStep("result");
      cart.clear();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Network error. Please retry.");
    } finally {
      setLoading(false);
    }
  }

  if (step === "result" && result?.status === "blocked") {
    const flatSuggestions: Suggestion[] = Array.isArray(result.suggestions)
      ? (result.suggestions as { alternatives?: Suggestion[] }[]).flatMap((s) =>
          s.alternatives ? s.alternatives : [s as unknown as Suggestion],
        )
      : [];
    return (
      <div className="min-h-screen bg-bg-canvas">
        <CheckoutTopBar />
        <main id="main" className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-16">
          <div className="space-y-4 rounded-3xl border border-destructive/30 bg-card p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <PolicyVerdictBadge status="blocked" />
              <PaymentStatusBadge status="unavailable" label="Not charged" />
              {result.receiptId && <ReceiptVerificationBadge status="verified" />}
            </div>
            <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground">
              Blocked by {RULE_LABELS[result.verdict?.determiningRule ?? ""] ?? result.verdict?.determiningRule ?? "Policy Gate"}
            </h1>
            {result.verdict?.reason && (
              <p className="text-[14.5px] leading-[1.6] text-muted-foreground">{result.verdict.reason}</p>
            )}
            {result.receiptId && (
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                Receipt {result.receiptId} · nothing was charged
              </p>
            )}
          </div>

          {flatSuggestions.length > 0 && (
            <section className="mt-6 rounded-3xl border border-border bg-card p-6">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Cheaper, in-stock alternatives
              </h2>
              <ul className="mt-3 divide-y divide-border">
                {flatSuggestions.map((s) => (
                  <li key={s.id}>
                    <Link
                      href={`/products/${s.slug}`}
                      className="flex items-center justify-between gap-4 py-3 text-[14px] text-foreground transition-colors hover:text-foreground/70"
                    >
                      <span className="truncate font-medium">{s.name}</span>
                      <span className="shrink-0 font-mono text-[13px] tabular-nums text-muted-foreground">
                        {formatPaise(s.pricePaise)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button
              variant="outline"
              className="h-11 rounded-full px-6"
              onClick={() => {
                setStep("review");
                setResult(null);
              }}
            >
              Back to cart
            </Button>
            <Button
              className="h-11 rounded-full bg-[#15151D] px-6 text-[#FAF5EA] hover:bg-[#1E1E29] dark:bg-[#FAF5EA] dark:text-[#15151D]"
              onClick={() => router.push("/products")}
            >
              Continue shopping
            </Button>
          </div>
        </main>
      </div>
    );
  }

  if (step === "result" && captured) {
    return (
      <div className="min-h-screen bg-bg-canvas">
        <CheckoutTopBar />
        <main id="main" className="mx-auto flex max-w-lg items-center justify-center px-4 py-12 sm:px-6 sm:py-20">
          <div className="w-full space-y-6 rounded-3xl border border-border bg-card p-6 text-center sm:p-8">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <PolicyVerdictBadge status="approved" />
              <PaymentStatusBadge status="captured" />
              <ReceiptVerificationBadge status="verified" />
            </div>
            <div className="space-y-1.5">
              <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground">
                Payment captured
              </h1>
              <p className="text-[14px] text-muted-foreground">
                Your order passed the Policy Gate and completed in Razorpay test mode.
              </p>
            </div>
            <dl className="space-y-2 rounded-2xl border border-border bg-background/70 p-4 text-left font-mono text-[12px]">
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">ORDER</dt>
                <dd className="truncate text-foreground">{result?.orderId}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">PAYMENT</dt>
                <dd className="truncate text-foreground">{captured.paymentId}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">RECEIPT</dt>
                <dd className="truncate text-foreground">{captured.receiptId}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-border pt-2 font-semibold">
                <dt className="text-muted-foreground">TOTAL</dt>
                <dd className="tabular-nums text-foreground">{formatPaise(captured.totalPaise)}</dd>
              </div>
            </dl>
            <Button
              className="h-11 w-full rounded-full bg-[#15151D] text-[#FAF5EA] hover:bg-[#1E1E29] dark:bg-[#FAF5EA] dark:text-[#15151D]"
              onClick={() => router.push("/products")}
            >
              Continue shopping
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-canvas">
      <CheckoutTopBar />
      <main id="main" className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="mb-8 space-y-1.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            Razorpay test mode · Policy Gate enforced
          </p>
          <h1 className="font-display text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-foreground">
            Review &amp; pay
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_390px]">
          {/* Itemized Order Review */}
          <section className="rounded-3xl border border-border bg-card p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
              <h2 className="font-display text-[19px] font-semibold tracking-[-0.015em] text-foreground">
                Order review
              </h2>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] tabular-nums text-muted-foreground">
                {cart.count} item{cart.count === 1 ? "" : "s"}
              </span>
            </div>

            {cart.items.length === 0 ? (
              <EmptyState
                icon={<ShoppingBag className="size-6" />}
                title="Your cart is empty"
                description="Add products from the catalog before checking out."
                action={
                  <Link
                    href="/products"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#15151D] px-5 text-[13.5px] font-medium text-[#FAF5EA] hover:bg-[#1E1E29] dark:bg-[#FAF5EA] dark:text-[#15151D]"
                  >
                    Browse catalog <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                }
              />
            ) : (
              <>
                <ul className="divide-y divide-border">
                  {cart.items.map((item) => (
                    <li key={item.product.id} className="flex items-center gap-4 py-4">
                      <div className="size-16 shrink-0 overflow-hidden rounded-xl bg-muted">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                          {item.product.category}
                        </p>
                        <p className="truncate text-[14.5px] font-medium text-foreground">
                          {item.product.name}
                        </p>
                        <p className="font-mono text-[12px] tabular-nums text-muted-foreground">
                          {item.qty} × {formatPaise(item.product.pricePaise)}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-[14.5px] font-semibold tabular-nums text-foreground">
                        {formatPaise(item.product.pricePaise * item.qty)}
                      </span>
                    </li>
                  ))}
                </ul>

                <dl className="mt-2 space-y-2 border-t border-border pt-4 text-[14px]">
                  <div className="flex items-center justify-between text-muted-foreground">
                    <dt>Subtotal</dt>
                    <dd className="font-mono tabular-nums text-foreground">
                      {formatPaise(cart.subtotalPaise)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between text-muted-foreground">
                    <dt>Shipping</dt>
                    <dd className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--status-ok-fg,#166534)]">
                      Free
                    </dd>
                  </div>
                  <div className="flex items-center justify-between border-t border-border pt-3 text-[15.5px] font-semibold text-foreground">
                    <dt>Total due</dt>
                    <dd className="font-mono text-[18px] tabular-nums">
                      {formatPaise(cart.subtotalPaise)}
                    </dd>
                  </div>
                </dl>
              </>
            )}
          </section>

          {/* Payment card */}
          <aside className="h-fit space-y-5 rounded-3xl border border-border bg-card p-6 sm:p-7 lg:sticky lg:top-8">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-[19px] font-semibold tracking-[-0.015em] text-foreground">
                Payment
              </h2>
              <TestModeIndicator />
            </div>

            <ol className="space-y-2.5 rounded-2xl border border-border bg-background/70 p-4 text-[13px] text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-foreground font-mono text-[10px] font-semibold text-background">
                  1
                </span>
                <span>Authoritative 5-minute quote locks database INR prices.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-foreground font-mono text-[10px] font-semibold text-background">
                  2
                </span>
                <span>Mandate and 7-rule Policy Gate run before money moves.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-foreground font-mono text-[10px] font-semibold text-background">
                  3
                </span>
                <span>Razorpay test-mode capture issues a signed receipt.</span>
              </li>
            </ol>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-destructive/30 bg-destructive/5 px-3.5 py-2.5 text-[13px] text-destructive"
              >
                {error}
              </div>
            )}

            <button
              type="button"
              disabled={cart.items.length === 0 || loading}
              onClick={handleCheckout}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#15151D] px-6 text-[14.5px] font-medium text-[#FAF5EA] transition-colors hover:bg-[#1E1E29] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#FAF5EA] dark:text-[#15151D] dark:hover:bg-white"
            >
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  Running Policy Gate…
                </>
              ) : cart.items.length === 0 ? (
                "Add items to pay"
              ) : (
                <>
                  <Lock className="size-4" aria-hidden="true" />
                  Pay <span className="font-mono tabular-nums">{formatPaise(cart.subtotalPaise)}</span> now
                </>
              )}
            </button>

            <p className="flex items-center justify-center gap-1.5 text-center font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted-foreground">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              Test mode · no real money moves
            </p>
          </aside>
        </div>
      </main>
    </div>
  );
}
