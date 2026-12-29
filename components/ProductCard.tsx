"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Plus, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/lib/cart";
import { formatPaise } from "@/lib/data/products";

export type ProductCardItem = {
  id: string;
  slug: string;
  name: string;
  category: string;
  subcategory?: string | null;
  pricePaise: number;
  stock: number;
  image: string | null;
  badge?: string | null;
  rating: number;
  reviews: number;
};

export function ProductCard({
  product,
  showAddButton = true,
}: {
  product: ProductCardItem;
  showAddButton?: boolean;
}) {
  const cart = useCart();
  const [added, setAdded] = useState(false);
  const soldOut = product.stock <= 0;
  const lowStock = product.stock > 0 && product.stock < 15;

  function handleAdd(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    e.stopPropagation();
    if (soldOut) return;
    cart.add({
      id: product.id,
      slug: product.slug,
      name: product.name,
      category: product.category,
      pricePaise: product.pricePaise,
      image: product.image ?? "",
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  }

  return (
    <article
      className={cn(
        "group flex flex-col rounded-2xl border border-border bg-card p-3",
        "transition-[transform,box-shadow,border-color] duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
        "hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-[0_12px_28px_-14px_rgba(21,21,29,0.18)]",
        "dark:hover:shadow-[0_12px_28px_-14px_rgba(0,0,0,0.5)]",
      )}
    >
      <Link href={`/products/${product.slug}`} className="block focus:outline-none">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image ?? ""}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            loading="lazy"
          />
          {product.badge && (
            <span className="absolute left-2.5 top-2.5 rounded-full border border-border/70 bg-card/95 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-foreground backdrop-blur-xs">
              {product.badge}
            </span>
          )}
          {soldOut && (
            <span className="absolute right-2.5 top-2.5 rounded-full bg-[var(--status-stop-bg,#fee2e2)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--status-stop-fg,#991b1b)]">
              Sold out
            </span>
          )}
          {lowStock && (
            <span className="absolute right-2.5 top-2.5 rounded-full bg-[var(--status-pending-bg,#fef9c3)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--status-pending-fg,#854d0e)]">
              Low stock
            </span>
          )}
        </div>
      </Link>

      <div className="mt-3 flex flex-1 flex-col gap-1.5 px-0.5">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
            {product.category}
          </p>
          <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] tabular-nums text-muted-foreground">
            <Star className="size-3 fill-[#FFD84D] text-[#B88B00] dark:text-[#FFD84D]" aria-hidden="true" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="line-clamp-2 text-[15px] font-medium leading-snug tracking-[-0.01em] text-foreground transition-colors hover:text-foreground/75 focus-visible:outline-none focus-visible:underline"
        >
          {product.name}
        </Link>

        <div className="mt-auto flex items-center justify-between gap-2 pt-2.5">
          <span className="font-mono text-[14.5px] font-semibold tabular-nums text-foreground">
            {formatPaise(product.pricePaise)}
          </span>
          {showAddButton && (
            <button
              type="button"
              disabled={soldOut}
              onClick={handleAdd}
              aria-label={soldOut ? `${product.name} is sold out` : added ? `Added ${product.name}` : `Add ${product.name} to cart`}
              className={cn(
                "inline-flex min-h-9 items-center justify-center gap-1 rounded-full border px-3 text-[12px] font-medium transition-colors max-sm:min-h-10",
                soldOut
                  ? "cursor-not-allowed border-border bg-muted text-muted-foreground"
                  : added
                    ? "border-transparent bg-[var(--status-ok-bg,#dcfce7)] text-[var(--status-ok-fg,#166534)]"
                    : "border-border bg-background text-foreground hover:border-foreground hover:bg-foreground hover:text-background",
              )}
            >
              {soldOut ? (
                "Unavailable"
              ) : added ? (
                <>
                  <Check className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                  Added
                </>
              ) : (
                <>
                  <Plus className="size-3.5" strokeWidth={2.25} aria-hidden="true" />
                  Add
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
