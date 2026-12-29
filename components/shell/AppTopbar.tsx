"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { TestModeIndicator } from "@/components/shell/TestModeIndicator";
import { ThemeToggle } from "@/components/shell/ThemeToggle";
import { AccountMenu } from "@/components/shell/AccountMenu";
import { MobileNavigation } from "@/components/shell/MobileNavigation";
import { useRole } from "@/components/shell/useRole";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface AppTopbarProps {
  title?: string;
  breadcrumbs?: Array<string | BreadcrumbItem>;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  role?: string;
  workspaceName?: string;
  className?: string;
}

function normalizeRole(role?: string): "merchant" | "buyer" | "guest" {
  if (role === "merchant" || role === "buyer" || role === "guest") return role;
  return "buyer";
}



const ROUTE_TITLES: Record<string, string> = {
  "": "Home",
  dashboard: "Overview",
  orders: "Orders",
  products: "Products",
  refunds: "Refunds",
  analytics: "Analytics",
  buyer: "Buyer",
  "agent-activity": "Agent activity",
  "purchase-runtime": "Purchase runtime",
  chat: "Chat",
  cart: "Cart",
  checkout: "Checkout",
};

function humanize(segment: string): string {
  return ROUTE_TITLES[segment] ?? segment.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export function AppTopbar({
  title,
  breadcrumbs,
  actions,
  children,
  role,
  workspaceName,
  className,
}: AppTopbarProps) {
  const pathname = usePathname() ?? "/";
  const roleState = useRole();
  const navRole = normalizeRole(role ?? roleState.role);

  const crumbs: BreadcrumbItem[] =
    breadcrumbs && breadcrumbs.length > 0
      ? breadcrumbs.map((c) =>
          typeof c === "string" ? { label: c } : c,
        )
      : pathname
          .split("/")
          .filter(Boolean)
          .map((segment, index, arr) => ({
            label: humanize(segment),
            href:
              index < arr.length - 1
                ? `/${arr.slice(0, index + 1).join("/")}`
                : undefined,
          }));

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex h-16 items-center gap-3 border-b px-4 backdrop-blur md:px-6",
        className,
      )}
      style={{
        backgroundColor: "var(--bg-surface, #ffffff)",
        borderColor: "var(--border-mercant, rgba(21,21,29,0.12))",
        color: "var(--ink, #15151D)",
      }}
    >
      <MobileNavigation role={navRole} workspaceName={workspaceName} className="lg:hidden" />

      <div className="flex min-w-0 flex-1 items-center gap-3">
        {crumbs.length > 1 && (
          <nav aria-label="Breadcrumbs" className="hidden min-w-0 items-center gap-1 text-sm md:flex">
            {crumbs.map((crumb, index) => (
              <span key={`${crumb.label}-${index}`} className="flex items-center gap-1">
                {index > 0 && (
                  <ChevronRight className="size-3.5 text-ink-muted" style={{ color: "var(--ink-muted, rgba(21,21,29,0.7))" }} />
                )}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="truncate text-ink-muted hover:text-ink"
                    style={{ color: "var(--ink-muted, rgba(21,21,29,0.7))" }}
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="truncate font-medium text-ink">
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}

        {(title || crumbs.length >= 1) && (
          <h1
            className={cn(
              "truncate text-base font-semibold text-ink md:text-lg",
              crumbs.length > 1 && "md:hidden",
            )}
          >
            {title ?? (crumbs.length ? crumbs[crumbs.length - 1].label : "Mercant")}
          </h1>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {actions}
        {children}
        <TestModeIndicator />
        <ThemeToggle />
        <AccountMenu />
      </div>
    </header>
  );
}

export default AppTopbar;
