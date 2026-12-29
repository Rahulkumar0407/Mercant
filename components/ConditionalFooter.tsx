"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

const NO_GLOBAL_FOOTER_PREFIXES = [
  "/dashboard",
  "/buyer",
  "/agent-activity",
  "/purchase-runtime",
  "/chat",
  "/checkout",
  "/prototype",
];
const BARE_ROUTES = ["/", "/login", "/register", "/forgot-password", "/reset-password", "/auth/callback"];

export function ConditionalFooter({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (BARE_ROUTES.includes(pathname)) return null;
  if (NO_GLOBAL_FOOTER_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + "/"))) return null;
  return children;
}
