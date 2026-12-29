import { CheckCircle2, XCircle, Clock, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export type ReceiptVerificationStatus = "verified" | "invalid" | "missing" | "unavailable";

export interface ReceiptVerificationBadgeProps {
  status: ReceiptVerificationStatus;
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}

const STATUS_CONFIG: Record<
  ReceiptVerificationStatus,
  { label: string; icon: typeof CheckCircle2; color: string }
> = {
  verified: {
    label: "Verified",
    icon: CheckCircle2,
    color:
      "bg-status-ok-bg bg-[var(--status-ok-bg,#dcfce7)] text-status-ok-fg text-[var(--status-ok-fg,#166534)]",
  },
  invalid: {
    label: "Invalid",
    icon: XCircle,
    color:
      "bg-status-stop-bg bg-[var(--status-stop-bg,#fee2e2)] text-status-stop-fg text-[var(--status-stop-fg,#991b1b)]",
  },
  missing: {
    label: "Missing",
    icon: Clock,
    color:
      "bg-status-pending-bg bg-[var(--status-pending-bg,#fef9c3)] text-status-pending-fg text-[var(--status-pending-fg,#854d0e)]",
  },
  unavailable: {
    label: "Unavailable",
    icon: HelpCircle,
    color:
      "bg-status-unavailable-bg bg-[var(--status-unavailable-bg,#f3f4f6)] text-status-unavailable-fg text-[var(--status-unavailable-fg,#6b7280)]",
  },
};

const SIZE_CLASSES: Record<NonNullable<ReceiptVerificationBadgeProps["size"]>, string> = {
  sm: "h-4 px-1.5 text-[10px]",
  md: "",
  lg: "h-6 px-3 text-sm",
};

export function ReceiptVerificationBadge({
  status,
  size = "md",
  label,
  className,
}: ReceiptVerificationBadgeProps) {
  const config = STATUS_CONFIG[status];
  const Icon = config.icon;
  const displayLabel = label ?? config.label;

  return (
    <Badge
      role="status"
      aria-label={`Receipt verification: ${displayLabel}`}
      className={cn(config.color, SIZE_CLASSES[size], className)}
    >
      <Icon aria-hidden="true" />
      {displayLabel}
    </Badge>
  );
}

export default ReceiptVerificationBadge;