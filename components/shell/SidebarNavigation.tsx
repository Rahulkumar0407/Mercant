"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  getNavConfig,
  type NavRole,
  type NavSection,
} from "@/lib/navigation";

export interface SidebarNavigationProps {
  role?: NavRole;
  sections?: NavSection[];
  collapsed?: boolean;
  onNavigate?: () => void;
  className?: string;
}

export function SidebarNavigation({
  role = "buyer",
  sections,
  collapsed = false,
  onNavigate,
  className,
}: SidebarNavigationProps) {
  const pathname = usePathname() ?? "/";
  const resolvedSections = sections ?? getNavConfig(role);

  const ROOT_WORKSPACE = ["/dashboard", "/buyer"];
  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (ROOT_WORKSPACE.includes(href)) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav
      aria-label="Sidebar navigation"
      className={cn("flex flex-col gap-4", className)}
    >
      {resolvedSections.map((section) => (
        <div key={section.title} className="flex flex-col gap-1">
          {!collapsed && (
            <div className="px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-white/45">
              {section.title}
            </div>
          )}
          <ul className="flex flex-col gap-0.5">
            {section.items.map((item) => {
              const active = isActive(item.href);
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    title={collapsed ? item.label : undefined}
                    className={cn(
                      "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                      active
                        ? "bg-white/10 text-[#FFD84D]"
                        : "text-white/70 hover:bg-white/5 hover:text-white",
                      collapsed && "justify-center px-2",
                    )}
                  >
                    <Icon className="size-4 shrink-0" />
                    {!collapsed && (
                      <span className="truncate">{item.label}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export default SidebarNavigation;