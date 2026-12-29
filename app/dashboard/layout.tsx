// app/dashboard/layout.tsx — Merchant workspace shell.

"use client";

import type { ReactNode } from "react";
import { ApplicationShell } from "@/components/shell/ApplicationShell";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <ApplicationShell variant="merchant">{children}</ApplicationShell>;
}
