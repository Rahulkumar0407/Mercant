// app/buyer/layout.tsx — Buyer workspace shell.

"use client";

import type { ReactNode } from "react";
import { ApplicationShell } from "@/components/shell/ApplicationShell";

export default function BuyerLayout({ children }: { children: ReactNode }) {
  return <ApplicationShell variant="buyer">{children}</ApplicationShell>;
}
