import type { ReactNode } from "react";
import { ApplicationShell } from "@/components/shell/ApplicationShell";

export default function ChatLayout({ children }: { children: ReactNode }) {
  return <ApplicationShell variant="merchant">{children}</ApplicationShell>;
}
