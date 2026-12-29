"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandSymbol } from "@/components/landing/MercantEditorialArt";
import { SidebarNavigation } from "./SidebarNavigation";
import { WorkspaceIdentity } from "./WorkspaceIdentity";
import { useRole } from "./useRole";
import { getNavConfig, type NavRole } from "@/lib/navigation";

const STORAGE_KEY = "mercant-sidebar-collapsed";

export interface AppSidebarProps {
  role?: NavRole | string;
  workspaceName?: string;
  workspace?: string;
  name?: string;
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  className?: string;
}

function normalizeRole(role?: string): NavRole {
  if (role === "merchant" || role === "buyer" || role === "guest") return role;
  return "buyer";
}

export function AppSidebar({
  role,
  workspaceName,
  workspace,
  name,
  collapsed: controlledCollapsed,
  onCollapsedChange,
  className,
}: AppSidebarProps) {
  const roleState = useRole();
  const navRole = normalizeRole(
    (typeof role === "string" ? role : undefined) ?? roleState.role,
  );

  const sections = getNavConfig(navRole);

  const [internalCollapsed, setInternalCollapsed] = useState<boolean>(false);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (window.localStorage.getItem(STORAGE_KEY) === "true") setInternalCollapsed(true);
    } catch {
      /* ignore */
    }
  }, []);

  const isControlled = controlledCollapsed !== undefined;
  const collapsed = isControlled
    ? Boolean(controlledCollapsed)
    : internalCollapsed;

  const setCollapsed = (next: boolean) => {
    if (!isControlled) setInternalCollapsed(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      /* ignore */
    }
    onCollapsedChange?.(next);
  };

  const toggle = () => setCollapsed(!collapsed);
  const displayName = name ?? workspaceName ?? workspace ?? "Mercant workspace";
  const width = collapsed ? 72 : 248;



  return (
    <aside
      aria-label="Application sidebar"
      className={cn(
        "hidden lg:flex sticky top-0 z-20 h-screen shrink-0 flex-col overflow-y-auto border-r border-white/10 bg-[var(--bg-sidebar)] text-white [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.18)_transparent]",
        className,
      )}
      style={{
        width,
        backgroundColor: "var(--bg-sidebar, #15151D)",
        transition: "width 160ms var(--ease-mercant, ease)",
      }}
    >
      <div
        className={cn(
          "flex items-center gap-2 px-4 py-4",
          collapsed && "justify-center px-2",
        )}
      >
        <BrandSymbol className="size-8 shrink-0" />
        {!collapsed && (
          <span className="font-display text-base font-semibold tracking-tight text-white">
            Mercant
          </span>
        )}
        <button
          type="button"
          onClick={toggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={cn(
            "ml-auto flex size-7 items-center justify-center rounded-md text-white/60 transition-colors hover:bg-white/10 hover:text-white",
            collapsed && "ml-0",
          )}
        >
          {collapsed ? (
            <ChevronRight className="size-4" />
          ) : (
            <ChevronLeft className="size-4" />
          )}
        </button>
      </div>

      <WorkspaceIdentity
        name={displayName}
        role={navRole}
        collapsed={collapsed}
      />

      <div className="flex-1 px-2 py-3">
        <SidebarNavigation
          role={navRole}
          sections={sections}
          collapsed={collapsed}
        />
      </div>
    </aside>
  );
}

export default AppSidebar;