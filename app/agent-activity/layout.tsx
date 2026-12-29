// app/agent-activity/layout.tsx

export const instant = false;

import type { ReactNode } from "react";
import { ApplicationShell } from "@/components/shell/ApplicationShell";

export default function AgentActivityLayout({ children }: { children: ReactNode }) {
  return <ApplicationShell variant="merchant">{children}</ApplicationShell>;
}
