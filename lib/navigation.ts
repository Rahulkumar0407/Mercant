import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  Receipt,
  Package,
  RotateCcw,
  BarChart3,
  Bot,
  PlayCircle,
  MessageSquare,
  ShoppingBag,
  ShoppingCart,
} from "lucide-react";

export type NavRole = "merchant" | "buyer" | "guest";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  description?: string;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export function getNavConfig(role: NavRole): NavSection[] {
  if (role === "merchant") {
    return [
      {
        title: "Main",
        items: [
          { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
          { href: "/dashboard/orders", label: "Orders", icon: Receipt },
          { href: "/dashboard/products", label: "Products", icon: Package },
          { href: "/dashboard/refunds", label: "Refunds", icon: RotateCcw },
          { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
        ],
      },
      {
        title: "Workspace",
        items: [
          { href: "/agent-activity", label: "Agent activity", icon: Bot },
          { href: "/purchase-runtime", label: "Purchase runtime", icon: PlayCircle },
          { href: "/chat", label: "Chat", icon: MessageSquare },
        ],
      },
    ];
  }

  if (role === "buyer") {
    return [
      {
        title: "Main",
        items: [
          { href: "/buyer", label: "Overview", icon: LayoutDashboard },
          { href: "/buyer/analytics", label: "Analytics", icon: BarChart3 },
        ],
      },
      {
        title: "Workspace",
        items: [
          { href: "/chat", label: "Chat", icon: MessageSquare },
          { href: "/agent-activity", label: "Agent activity", icon: Bot },
          { href: "/purchase-runtime", label: "Purchase runtime", icon: PlayCircle },
        ],
      },
    ];
  }

  return [
    {
      title: "Main",
      items: [
        { href: "/products", label: "Products", icon: ShoppingBag },
        { href: "/cart", label: "Cart", icon: ShoppingCart },
      ],
    },
  ];
}