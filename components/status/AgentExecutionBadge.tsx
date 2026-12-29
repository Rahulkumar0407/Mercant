import { CheckCircle2, Loader2, XCircle, Ban, HelpCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export type AgentExecutionStatus =
  | "completed"
  | "running"
  | "failed"
  | "blocked"
  | "unavailable";

export interface AgentExecutionBadgeProps {
  status: AgentExecutionStatus;
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}

const STATUS_CONFIG: Record<
  AgentExecutionStatus,
  { label: string; icon: LucideIcon; color: string }
> = {
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    color:
      "bg-status-ok-bg bg-[var(--status-ok-bg,#dcfce7)] text-status-ok-fg text-[var(--status-ok-fg,#166534)]",
  },
  running: {
    label: "Running",
    icon: Loader2,
    color:
      "bg-status-pending-bg bg-[var(--status-pending-bg,#fef9c3)] text-status-pending-fg text-[var(--status-pending-fg,#854d0e)]",
  },
  failed: {
    label: "Failed",
    icon: XCircle,
    color:
      "bg-status-stop-bg bg-[var(--status-stop-bg,#fee2e2)] text-status-stop-fg text-[var(--status-stop-fg,#991b1b)]",
  },
  blocked: {
    label: "Blocked",
    icon: Ban,
    color:
      "bg-status-stop-bg bg-[var(--status-stop-bg,#fee2e2)] text-status-stop-fg text-[var(--status-stop-fg,#991b1b)]",
  },
  unavailable: {
    label: "Unavailable",
    icon: HelpCircle,
    color:
      "bg-status-unavailable-bg bg-[var(--status-unavailable-bg,#f3f4f6)] text-status-unavailable-fg text-[var(--status-unavailable-fg,#6b7280)]",
  },
};

const SIZE_CLASSES: Record<NonNullable<AgentExecutionBadgeProps["size"]>, string> = {
  sm: "h-4 px-1.5 text-[10px]",
  md: "",
  lg: "h-6 px-3 text-sm",
};

export function AgentExecutionBadge({
  status,
  size = "md",
  label,
  className,
}: AgentExecutionBadgeProps) {
  const config = STATUS_CONFIG[status];
  const Icon = config.icon;
  const displayLabel = label ?? config.label;

  return (
    <Badge
      role="status"
      aria-label={`Agent execution: ${displayLabel}`}
      className={cn(config.color, SIZE_CLASSES[size], className)}
    >
      <Icon
        aria-hidden="true"
        className={status === "running" ? "animate-spin" : undefined}
      />
      {displayLabel}
    </Badge>
  );
}

export default AgentExecutionBadge;