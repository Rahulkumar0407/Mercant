"use client";

import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { useCart, type CartProduct } from "@/lib/cart";
import { cn } from "@/lib/utils";

export function AddToCartButton({
  product,
  disabled = false,
}: {
  product: CartProduct;
  disabled?: boolean;
}) {
  const cart = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => {
        if (disabled) return;
        cart.add(product);
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1400);
      }}
      aria-live="polite"
      className={cn(
        "inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border px-6 text-[14px] font-medium transition-all duration-150 active:scale-[0.98] sm:w-auto",
        disabled
          ? "cursor-not-allowed border-border bg-muted text-muted-foreground"
          : added
            ? "border-transparent bg-[var(--status-ok-bg,#dcfce7)] text-[var(--status-ok-fg,#166534)]"
            : "border-foreground/25 bg-card text-foreground hover:border-foreground hover:bg-muted",
      )}
    >
      {added ? (
        <>
          <Check className="size-4" strokeWidth={2.5} aria-hidden="true" />
          Added to cart
        </>
      ) : (
        <>
          <ShoppingBag className="size-4" aria-hidden="true" />
          Add to cart
        </>
      )}
    </button>
  );
}
