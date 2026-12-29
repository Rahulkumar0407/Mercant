import { ShieldCheck, Unlink, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export type AuditChainStatus = "intact" | "broken" | "unavailable";

export interface AuditChainBadgeProps {
  status: AuditChainStatus;
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}

const STATUS_CONFIG: Record<
  AuditChainStatus,
  { label: string; icon: typeof ShieldCheck; color: string }
> = {
  intact: {
    label: "Intact",
    icon: ShieldCheck,
    color:
      "bg-status-ok-bg bg-[var(--status-ok-bg,#dcfce7)] text-status-ok-fg text-[var(--status-ok-fg,#166534)]",
  },
  broken: {
    label: "Broken",
    icon: Unlink,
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

const SIZE_CLASSES: Record<NonNullable<AuditChainBadgeProps["size"]>, string> = {
  sm: "h-4 px-1.5 text-[10px]",
  md: "",
  lg: "h-6 px-3 text-sm",
};

export function AuditChainBadge({
  status,
  size = "md",
  label,
  className,
}: AuditChainBadgeProps) {
  const config = STATUS_CONFIG[status];
  const Icon = config.icon;
  const displayLabel = label ?? config.label;

  return (
    <Badge
      role="status"
      aria-label={`Audit chain: ${displayLabel}`}
      className={cn(config.color, SIZE_CLASSES[size], className)}
    >
      <Icon aria-hidden="true" />
      {displayLabel}
    </Badge>
  );
}

export default AuditChainBadge;