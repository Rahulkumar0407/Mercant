import { CheckCircle2, Clock, XCircle, RotateCcw, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export type PaymentStatus =
  | "captured"
  | "authorized"
  | "failed"
  | "refunded"
  | "pending"
  | "unavailable";

export interface PaymentStatusBadgeProps {
  status: PaymentStatus;
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}

const STATUS_CONFIG: Record<
  PaymentStatus,
  { label: string; icon: typeof CheckCircle2; color: string }
> = {
  captured: {
    label: "Captured",
    icon: CheckCircle2,
    color:
      "bg-status-ok-bg bg-[var(--status-ok-bg,#dcfce7)] text-status-ok-fg text-[var(--status-ok-fg,#166534)]",
  },
  authorized: {
    label: "Authorized",
    icon: Clock,
    color:
      "bg-status-pending-bg bg-[var(--status-pending-bg,#fef9c3)] text-status-pending-fg text-[var(--status-pending-fg,#854d0e)]",
  },
  failed: {
    label: "Failed",
    icon: XCircle,
    color:
      "bg-status-stop-bg bg-[var(--status-stop-bg,#fee2e2)] text-status-stop-fg text-[var(--status-stop-fg,#991b1b)]",
  },
  refunded: {
    label: "Refunded",
    icon: RotateCcw,
    color:
      "bg-status-ok-bg bg-[var(--status-ok-bg,#dcfce7)] text-status-ok-fg text-[var(--status-ok-fg,#166534)]",
  },
  pending: {
    label: "Pending",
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

const SIZE_CLASSES: Record<NonNullable<PaymentStatusBadgeProps["size"]>, string> = {
  sm: "h-4 px-1.5 text-[10px]",
  md: "",
  lg: "h-6 px-3 text-sm",
};

export function PaymentStatusBadge({
  status,
  size = "md",
  label,
  className,
}: PaymentStatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  const Icon = config.icon;
  const displayLabel = label ?? config.label;

  return (
    <Badge
      role="status"
      aria-label={`Payment status: ${displayLabel}`}
      className={cn(config.color, SIZE_CLASSES[size], className)}
    >
      <Icon aria-hidden="true" />
      {displayLabel}
    </Badge>
  );
}

export default PaymentStatusBadge;