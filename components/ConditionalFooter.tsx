"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

const BARE_ROUTES = ["/", "/login", "/register", "/forgot-password", "/reset-password"];

export function ConditionalFooter({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  if (BARE_ROUTES.includes(pathname) || pathname.startsWith("/prototype/")) {
    return null;
  }

  return children;
}
