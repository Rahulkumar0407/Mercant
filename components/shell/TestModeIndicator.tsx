"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface TestModeIndicatorProps {
  className?: string;
}

export function TestModeIndicator({ className }: TestModeIndicatorProps) {
  return (
    <Badge
      className={cn(
        "bg-accent-merchant text-[#15151D] border border-border-mercant",
        className,
      )}
    >
      Test mode
    </Badge>
  );
}

export default TestModeIndicator;