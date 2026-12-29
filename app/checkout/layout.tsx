import type { ReactNode } from "react";
import { ApplicationShell } from "@/components/shell/ApplicationShell";

export default function CheckoutLayout({ children }: { children: ReactNode }) {
  return <ApplicationShell variant="checkout">{children}</ApplicationShell>;
}
