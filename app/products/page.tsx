// app/products/page.tsx — Storefront catalog (DB-backed, Mercant A+ Editorial Commerce)

"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { ProductCard, type ProductCardItem } from "@/components/ProductCard";
import { cn } from "@/lib/utils";

function CatalogSkeleton() {
  return (
    <div className="mt-8 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="rounded-2xl border border-border bg-card p-3">
          <Skeleton className="aspect-square rounded-xl" />
          <Skeleton className="mt-3 h-3 w-1/3" />
          <Skeleton className="mt-2 h-4 w-3/4" />
          <div className="mt-4 flex items-center justify-between">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-8 w-16 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

function Catalog() {
  const router = useRouter();
  const searchParams = useSearchParams();
  // The URL is the category state (shareable, survives back/forward, drives header links).
  const category = searchParams.get("category") ?? "All";

  const [items, setItems] = useState<ProductCardItem[] | null>(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const loadCatalog = useCallback(async () => {
    setError("");
    try {
      const res = await fetch("/api/catalog?full=true");
      if (!res.ok) throw new Error(`Catalog read failed (${res.status})`);
      const data = await res.json();
      setItems((data.items ?? []) as ProductCardItem[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Catalog unavailable right now.");
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(loadCatalog);
  }, [loadCatalog]);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set((items ?? []).map((i) => i.category)))],
    [items],
  );

  const filtered = useMemo(() => {
    return (items ?? []).filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.subcategory ?? "").toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [items, category, search]);

  function setCategory(next: string) {
    router.replace(next === "All" ? "/products" : `/products?category=${encodeURIComponent(next)}`, {
      scroll: false,
    });
  }

  function clearFilters() {
    setSearch("");
    setCategory("All");
  }

  return (
    <main id="main" className="min-h-screen bg-bg-canvas">
      <div className="mx-auto w-full max-w-frame px-4 py-8 sm:px-6 sm:py-12 lg:px-8 xl:px-24 2xl:px-32">
        {/* Editorial header */}
        <header className="flex flex-col gap-4 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Kindred Coffee Supply · Storefront
            </p>
            <h1 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-foreground">
              The catalog agents read
            </h1>
            <p className="max-w-[56ch] text-[15px] leading-[1.6] text-muted-foreground">
              Structured SKUs, live inventory, and server-verified INR pricing ready for human checkout or autonomous buyer agents.
            </p>
          </div>
          {items && (
            <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] tabular-nums text-foreground sm:self-end">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[#5EDB96]" />
              {filtered.length} of {items.length} SKUs
            </div>
          )}
        </header>

        {/* Search & category filters */}
        <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              placeholder="Search brewers, beans, kettles…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search products"
              className="h-11 rounded-full border-border bg-card pl-9 pr-9 text-[15px] sm:h-9 sm:text-[13.5px]"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter by category"
          >
            {categories.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex min-h-10 items-center rounded-full border px-4 text-[13px] font-medium transition-colors sm:min-h-8 sm:px-3.5",
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-card text-foreground hover:border-foreground/30 hover:bg-muted",
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid / States */}
        {error ? (
          <div className="mt-8 rounded-2xl border border-border bg-card">
            <ErrorState
              title="Unable to load catalog"
              description={error}
              onRetry={() => void loadCatalog()}
            />
          </div>
        ) : items === null ? (
          <CatalogSkeleton />
        ) : filtered.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-border bg-card">
            <EmptyState
              icon={<SlidersHorizontal className="size-6" />}
              title="No matching products"
              description={`No SKUs matched your current filters. Clear them to browse all ${items.length} products.`}
              action={
                <Button variant="outline" size="sm" className="rounded-full" onClick={clearFilters}>
                  Clear filters
                </Button>
              }
            />
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-bg-canvas">
          <div className="mx-auto w-full max-w-frame px-4 py-8 sm:px-6 sm:py-12 lg:px-8 xl:px-24 2xl:px-32">
            <CatalogSkeleton />
          </div>
        </main>
      }
    >
      <Catalog />
    </Suspense>
  );
}
