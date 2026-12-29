import Link from "next/link";
import { BrandSymbol } from "@/components/landing/MercantEditorialArt";

const FOOTER_COLS = [
  {
    title: "Storefront",
    links: [
      { label: "Catalog", href: "/products" },
      { label: "Cart", href: "/cart" },
      { label: "Checkout", href: "/checkout" },
    ],
  },
  {
    title: "Workspace",
    links: [
      { label: "Merchant Dashboard", href: "/dashboard" },
      { label: "Buyer Workspace", href: "/buyer" },
      { label: "Merchant Agent Chat", href: "/chat" },
    ],
  },
  {
    title: "Trust & Runtime",
    links: [
      { label: "Agent Activity", href: "/agent-activity" },
      { label: "Purchase Runtime", href: "/purchase-runtime" },
      { label: "How it works", href: "/#how-it-works" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Sign in", href: "/login" },
      { label: "Create account", href: "/register" },
      { label: "support@mercant.dev", href: "mailto:support@mercant.dev" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-background">
      <div className="max-w-frame relative mx-auto w-full px-4 sm:px-6 lg:px-8 xl:px-24 2xl:px-32">
        <div className="grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
          {FOOTER_COLS.map((c) => (
            <div key={c.title} className="flex min-w-0 flex-col gap-3">
              <h3 className="text-[0.875rem] font-medium text-foreground">{c.title}</h3>
              <ul className="flex flex-col gap-2">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="break-words text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-border pt-6 pb-[calc(1.5rem_+_env(safe-area-inset-bottom))] sm:flex-row sm:items-center">
          <Link href="/" className="flex items-center gap-2.5 text-foreground">
            <BrandSymbol className="size-7 shrink-0" />
            <span className="text-sm font-medium tracking-[-0.015em]">Mercant</span>
            <span className="text-sm text-muted-foreground">· AI makes the sale. You set the limits.</span>
          </Link>
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
            © 2026 Mercant · Test mode
          </p>
        </div>
      </div>
    </footer>
  );
}
