"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface WorkspaceIdentityProps {
  name?: string;
  workspaceName?: string;
  workspace?: string;
  role?: string;
  badge?: string;
  collapsed?: boolean;
  className?: string;
}

const ROLE_LABELS: Record<string, string> = {
  merchant: "Merchant",
  buyer: "Buyer",
  guest: "Guest",
  owner: "Owner",
  admin: "Admin",
  viewer: "Viewer",
};

export function WorkspaceIdentity({
  name,
  workspaceName,
  workspace,
  role = "buyer",
  badge,
  collapsed = false,
  className,
}: WorkspaceIdentityProps) {
  const displayName = name ?? workspaceName ?? workspace ?? "Mercant workspace";
  const roleKey = (badge ?? role ?? "buyer").toLowerCase();
  const roleLabel = ROLE_LABELS[roleKey] ?? roleKey;

  if (collapsed) {
    return (
      <div
        className={cn("flex items-center justify-center px-2 py-2", className)}
        title={`${displayName} · ${roleLabel}`}
      >
        <span className="flex size-8 items-center justify-center rounded-md bg-white/10 text-xs font-semibold text-white">
          {displayName.charAt(0).toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-3 px-3 py-2", className)}>
      <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-white/10 text-xs font-semibold text-white">
        {displayName.charAt(0).toUpperCase()}
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-medium text-white">
          {displayName}
        </div>
        <Badge
          variant="secondary"
          className="mt-1 h-4 rounded-md bg-[#FFD84D]/15 px-1.5 text-[10px] font-medium text-[#FFD84D]"
        >
          {roleLabel}
        </Badge>
      </div>
    </div>
  );
}

export default WorkspaceIdentity;
