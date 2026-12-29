"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/Header";

// Routes that must NOT render the global storefront header:
// - bare marketing/auth routes (they have their own chrome or none)
// - ApplicationShell-wrapped workspace routes (sidebar/topbar instead)
// - prototype previews
const NO_GLOBAL_HEADER_PREFIXES = [
  "/dashboard",
  "/buyer",
  "/agent-activity",
  "/purchase-runtime",
  "/chat",
  "/checkout",
  "/prototype",
];
const BARE_ROUTES = ["/", "/login", "/register", "/forgot-password", "/reset-password", "/auth/callback"];

export function ConditionalHeader() {
  const pathname = usePathname();
  if (BARE_ROUTES.includes(pathname)) return null;
  if (NO_GLOBAL_HEADER_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + "/"))) return null;
  return <Header />;
}
