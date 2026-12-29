"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { SidebarNavigation } from "@/components/shell/SidebarNavigation";
import { WorkspaceIdentity } from "@/components/shell/WorkspaceIdentity";
import type { NavRole } from "@/lib/navigation";

export interface MobileNavigationProps {
  role?: NavRole | string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
  workspaceName?: string;
  className?: string;
}

function normalizeRole(role?: string): NavRole {
  if (role === "merchant" || role === "buyer" || role === "guest") return role;
  return "buyer";
}

export function MobileNavigation({
  role = "buyer",
  open: controlledOpen,
  onOpenChange,
  trigger,
  workspaceName = "Mercant workspace",
  className,
}: MobileNavigationProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? Boolean(controlledOpen) : internalOpen;

  const handleOpenChange = (next: boolean) => {
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  };

  const navRole = normalizeRole(typeof role === "string" ? role : "buyer");

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetTrigger
        className={cn(
          !trigger &&
            "inline-flex size-9 items-center justify-center rounded-md bg-bg-surface text-ink border border-border-mercant",
          className,
        )}
        style={
          !trigger
            ? {
                backgroundColor: "var(--bg-surface, #ffffff)",
                color: "var(--ink, #15151D)",
                borderColor: "var(--border-mercant, rgba(21,21,29,0.12))",
              }
            : undefined
        }
      >
        {trigger ?? <Menu className="size-4" />}
      </SheetTrigger>
      <SheetContent
        side="left"
        className="w-[288px] border-r border-white/10 bg-bg-sidebar p-0 text-white"
        style={{ backgroundColor: "var(--bg-sidebar, #15151D)" }}
      >
        <SheetHeader className="border-b border-white/10 px-4 py-4">
          <SheetTitle className="text-white">Mercant</SheetTitle>
        </SheetHeader>
        <div className="flex h-full flex-col">
          <WorkspaceIdentity name={workspaceName} role={navRole} />
          <div className="flex-1 overflow-y-auto px-2 py-3">
            <SidebarNavigation
              role={navRole}
              onNavigate={() => handleOpenChange(false)}
            />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default MobileNavigation;
