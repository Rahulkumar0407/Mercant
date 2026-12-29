"use client";

import { cn } from "@/lib/utils";

export interface PageHeaderProps {
  title?: string;
  description?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  description,
  subtitle,
  actions,
  children,
  className,
}: PageHeaderProps) {
  const desc = description ?? subtitle;
  return (
    <header
      className={cn(
        "flex flex-col gap-3 border-b border-border-mercant pb-4 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
      style={{ borderColor: "var(--border-mercant, rgba(21,21,29,0.12))" }}
    >
      <div className="min-w-0 space-y-1">
        {title && (
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">
            {title}
          </h1>
        )}
        {desc && (
          <p className="text-sm text-ink-muted" style={{ color: "var(--ink-muted, rgba(21,21,29,0.7))" }}>
            {desc}
          </p>
        )}
        {children}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </header>
  );
}

export default PageHeader;
