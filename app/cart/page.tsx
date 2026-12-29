// app/cart/page.tsx — Shopping cart (Mercant A+ Editorial Commerce)
"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Minus, Plus, ShieldCheck, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatPaise } from "@/lib/data/products";
import { EmptyState } from "@/components/ui/empty-state";
import { TestModeIndicator } from "@/components/shell/TestModeIndicator";

export default function CartPage() {
  const cart = useCart();

  if (cart.items.length === 0) {
    return (
      <main id="main" className="min-h-[calc(100dvh-4.5rem)] bg-bg-canvas">
        <div className="mx-auto w-full max-w-frame px-4 py-14 sm:px-6 sm:py-24 lg:px-8 xl:px-24 2xl:px-32">
          <div className="mx-auto max-w-xl rounded-3xl border border-border bg-card p-6 sm:p-10">
            <EmptyState
              icon={
                <span className="flex size-14 items-center justify-center rounded-2xl bg-muted">
                  <ShoppingBag className="size-6 text-foreground" />
                </span>
              }
              title="Your cart is empty"
              description="Add coffee gear or beans from the Kindred Coffee Supply catalog to start a human or agent-checked order."
              action={
                <Link
                  href="/products"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#15151D] px-6 text-[14px] font-medium text-[#FAF5EA] transition-colors hover:bg-[#1E1E29] dark:bg-[#FAF5EA] dark:text-[#15151D] dark:hover:bg-white"
                >
                  Browse catalog <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              }
            />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main id="main" className="min-h-[calc(100dvh-4.5rem)] bg-bg-canvas">
      <div className="mx-auto w-full max-w-frame px-4 py-8 sm:px-6 sm:py-12 lg:px-8 xl:px-24 2xl:px-32">
        <div className="flex flex-col gap-3 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              Continue shopping
            </Link>
            <h1 className="font-display text-[clamp(2rem,3vw,2.65rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-foreground">
              Your cart
            </h1>
            <p className="text-[14.5px] text-muted-foreground">
              <span className="font-mono tabular-nums">{cart.count}</span> item{cart.count === 1 ? "" : "s"} ready for server-verified quote and Policy Gate check.
            </p>
          </div>
          <TestModeIndicator className="self-start sm:self-end" />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          {/* Line items */}
          <div className="flex flex-col gap-4">
            {cart.items.map(({ product, qty }) => (
              <article
                key={product.id}
                className="flex gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-foreground/15"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="size-20 shrink-0 overflow-hidden rounded-xl bg-muted sm:size-24"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
                        {product.category}
                      </p>
                      <Link
                        href={`/products/${product.slug}`}
                        className="mt-0.5 block truncate text-[15.5px] font-medium tracking-[-0.01em] text-foreground transition-colors hover:text-foreground/75"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-0.5 font-mono text-[12.5px] tabular-nums text-muted-foreground">
                        {formatPaise(product.pricePaise)} each
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => cart.remove(product.id)}
                      className="flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive sm:size-9"
                      aria-label={`Remove ${product.name}`}
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="inline-flex items-center rounded-full border border-border bg-background"
                      role="group"
                      aria-label={`Quantity for ${product.name}`}
                    >
                      <button
                        type="button"
                        onClick={() => cart.setQty(product.id, qty - 1)}
                        className="flex size-11 items-center justify-center rounded-l-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:size-9"
                        aria-label={`Decrease quantity of ${product.name}`}
                      >
                        <Minus className="size-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-[2.5ch] text-center font-mono text-[13.5px] font-medium tabular-nums text-foreground">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => cart.setQty(product.id, qty + 1)}
                        className="flex size-11 items-center justify-center rounded-r-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:size-9"
                        aria-label={`Increase quantity of ${product.name}`}
                      >
                        <Plus className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <span className="font-mono text-[15px] font-semibold tabular-nums text-foreground">
                      {formatPaise(product.pricePaise * qty)}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Order summary */}
          <aside className="h-fit rounded-3xl border border-border bg-card p-6 lg:sticky lg:top-24">
            <h2 className="font-display text-[19px] font-semibold tracking-[-0.015em] text-foreground">
              Order summary
            </h2>

            <dl className="mt-5 space-y-2.5 text-[14px]">
              <div className="flex items-center justify-between text-muted-foreground">
                <dt>Subtotal</dt>
                <dd className="font-mono tabular-nums text-foreground">
                  {formatPaise(cart.subtotalPaise)}
                </dd>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <dt>Shipping</dt>
                <dd className="font-mono text-[12.5px] uppercase tracking-[0.06em] text-[var(--status-ok-fg,#166534)]">
                  Free
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-border pt-3 text-[15px] font-semibold text-foreground">
                <dt>Total</dt>
                <dd className="font-mono text-[17px] tabular-nums">
                  {formatPaise(cart.subtotalPaise)}
                </dd>
              </div>
            </dl>

            <Link
              href="/checkout"
              className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#15151D] px-5 text-[14px] font-medium text-[#FAF5EA] transition-colors hover:bg-[#1E1E29] dark:bg-[#FAF5EA] dark:text-[#15151D] dark:hover:bg-white"
            >
              Proceed to checkout
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>

            <div className="mt-4 flex items-start gap-2 rounded-xl border border-border bg-background/70 p-3 text-[12px] leading-[1.45] text-muted-foreground">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-foreground" aria-hidden="true" />
              <span>Prices are re-fetched from the database and checked against your Policy Gate before payment.</span>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
