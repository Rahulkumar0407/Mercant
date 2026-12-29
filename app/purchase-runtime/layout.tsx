import type { ReactNode } from "react";
import { ApplicationShell } from "@/components/shell/ApplicationShell";

export default function PurchaseRuntimeLayout({ children }: { children: ReactNode }) {
  return <ApplicationShell variant="merchant">{children}</ApplicationShell>;
}
