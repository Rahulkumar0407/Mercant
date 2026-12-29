// app/products/[slug]/page.tsx — Product detail (DB-backed, Mercant A+ Editorial Commerce)

export const instant = false;

import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, ShieldCheck, Clock, ReceiptText, Star } from "lucide-react";
import { fetchCatalog } from "@/lib/catalog";
import { formatPaise } from "@/lib/data/products";
import { TestModeIndicator } from "@/components/shell/TestModeIndicator";
import { cn } from "@/lib/utils";
import { AddToCartButton } from "./AddToCartButton";
import { BuyWithAgentButton } from "./BuyWithAgentButton";

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const catalog = await fetchCatalog();
  const product = catalog.find((p) => p.slug === slug);
  if (!product) notFound();

  const cartProduct = {
    id: product.id,
    slug: product.slug,
    name: product.name,
    category: product.category,
    pricePaise: product.pricePaise,
    image: product.image ?? "",
  };

  const soldOut = product.stock <= 0;
  const lowStock = product.stock > 0 && product.stock < 15;

  return (
    <main id="main" className="min-h-[calc(100dvh-4.5rem)] bg-bg-canvas">
      <div className="mx-auto w-full max-w-frame px-4 py-8 sm:px-6 sm:py-12 lg:px-8 xl:px-24 2xl:px-32">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          <Link href="/products" className="transition-colors hover:text-foreground max-sm:py-2">
            Catalog
          </Link>
          <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
          <Link
            href={`/products?category=${encodeURIComponent(product.category)}`}
            className="transition-colors hover:text-foreground max-sm:py-2"
          >
            {product.category}
          </Link>
          <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
          <span className="truncate text-foreground">{product.name}</span>
        </nav>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
          {/* Left: Product visual frame + trust assurances */}
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-3">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={product.image ?? ""} alt={product.name} className="h-full w-full object-cover" />
                {product.badge && (
                  <span className="absolute left-3.5 top-3.5 rounded-full border border-border/70 bg-card/95 px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-foreground backdrop-blur-xs">
                    {product.badge}
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex items-start gap-2.5 rounded-2xl border border-border bg-card p-3.5">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-foreground" aria-hidden="true" />
                <div>
                  <p className="text-[12.5px] font-medium text-foreground">Policy Gate checked</p>
                  <p className="text-[11.5px] text-muted-foreground">7 rules before money moves</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-2xl border border-border bg-card p-3.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-foreground" aria-hidden="true" />
                <div>
                  <p className="text-[12.5px] font-medium text-foreground">5-min quote lock</p>
                  <p className="text-[11.5px] text-muted-foreground">Server-verified INR price</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-2xl border border-border bg-card p-3.5">
                <ReceiptText className="mt-0.5 size-4 shrink-0 text-foreground" aria-hidden="true" />
                <div>
                  <p className="text-[12.5px] font-medium text-foreground">Signed receipt</p>
                  <p className="text-[11.5px] text-muted-foreground">Hash-chained audit record</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Purchase column */}
          <div className="flex flex-col">
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  {product.category}
                  {product.subcategory ? ` · ${product.subcategory}` : ""}
                </p>
                <TestModeIndicator />
              </div>

              <h1 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-foreground">
                {product.name}
              </h1>

              {product.description && (
                <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.65] text-muted-foreground">
                  {product.description}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="font-mono text-[1.75rem] font-semibold tabular-nums tracking-[-0.02em] text-foreground">
                  {formatPaise(product.pricePaise)}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em]",
                    soldOut
                      ? "bg-[var(--status-stop-bg,#fee2e2)] text-[var(--status-stop-fg,#991b1b)]"
                      : lowStock
                        ? "bg-[var(--status-pending-bg,#fef9c3)] text-[var(--status-pending-fg,#854d0e)]"
                        : "bg-[var(--status-ok-bg,#dcfce7)] text-[var(--status-ok-fg,#166534)]",
                  )}
                >
                  {soldOut
                    ? "Sold out"
                    : lowStock
                      ? `Low stock · ${product.stock} left`
                      : `In stock · ${product.stock} available`}
                </span>
              </div>

              {/* Primary actions */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <BuyWithAgentButton
                  skuId={product.id}
                  name={product.name}
                  pricePaise={product.pricePaise}
                  stock={product.stock}
                />
                <AddToCartButton product={cartProduct} disabled={soldOut} />
              </div>

              <p className="mt-4 text-[12.5px] leading-[1.5] text-muted-foreground">
                Choose <strong className="font-medium text-foreground">Buy with agent</strong> to execute the full quote, mandate, Policy Gate, and Razorpay test-mode capture automatically.
              </p>

              {/* Specification ledger */}
              <dl className="mt-7 divide-y divide-border border-t border-border">
                <div className="flex items-center justify-between gap-6 py-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    Rating
                  </dt>
                  <dd className="inline-flex items-center gap-1.5 text-[14px] tabular-nums text-foreground">
                    <Star className="size-3.5 fill-[#FFD84D] text-[#B88B00] dark:text-[#FFD84D]" aria-hidden="true" />
                    {product.rating.toFixed(1)} · {product.reviews} reviews
                  </dd>
                </div>
                {Object.entries(product.attributes).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between gap-6 py-3">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      {key}
                    </dt>
                    <dd className="text-right text-[14px] text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
