"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/Header";

const BARE_ROUTES = ["/", "/login", "/register", "/forgot-password", "/reset-password"];

export function ConditionalHeader() {
  const pathname = usePathname();
  if (BARE_ROUTES.includes(pathname) || pathname.startsWith("/prototype/")) {
    return null;
  }
  return <Header />;
}
