"use client";

import { cn } from "@/lib/utils";
import { AppSidebar } from "./AppSidebar";
import { AppTopbar } from "./AppTopbar";
import type { AppTopbarProps } from "./AppTopbar";

export type ApplicationShellVariant =
  | "merchant"
  | "buyer"
  | "storefront"
  | "checkout";

export interface ApplicationShellProps {
  variant?: ApplicationShellVariant;
  mode?: ApplicationShellVariant;
  surface?: ApplicationShellVariant;
  role?: string;
  workspaceName?: string;
  title?: string;
  breadcrumbs?: AppTopbarProps["breadcrumbs"];
  children?: React.ReactNode;
  className?: string;
}

export function ApplicationShell({
  variant,
  mode,
  surface,
  role,
  workspaceName,
  title,
  breadcrumbs,
  children,
  className,
}: ApplicationShellProps) {
  const resolved: ApplicationShellVariant =
    variant ?? mode ?? surface ?? "storefront";

  if (resolved === "storefront" || resolved === "checkout") {
    return (
      <div
        className={cn("min-h-screen bg-bg-canvas text-ink mercant-shell", className)}
        style={{
          backgroundColor: "var(--bg-canvas, #FAF5EA)",
          color: "var(--ink, #15151D)",
        }}
      >
        {children}
      </div>
    );
  }

  const navRole = resolved === "merchant" ? "merchant" : "buyer";

  return (
    <div
      className={cn("min-h-screen bg-bg-canvas text-ink mercant-shell", className)}
      style={{
        backgroundColor: "var(--bg-canvas, #FAF5EA)",
        color: "var(--ink, #15151D)",
      }}
    >
      <div className="flex min-h-screen">
        <AppSidebar role={navRole} workspaceName={workspaceName} />
        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <AppTopbar
            title={title}
            breadcrumbs={breadcrumbs}
            role={role ?? navRole}
            workspaceName={workspaceName}
          />
          <main className="flex-1">{children}</main>
        </div>
      </div>
    </div>
  );
}

export default ApplicationShell;