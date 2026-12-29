"use client";
/* eslint-disable react-hooks/refs, react-hooks/set-state-in-effect */

import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useChartStable } from "./chart-context";

export function YAxisCurrency({ ticks = 5, className }: { ticks?: number; className?: string }) {
  const { containerRef, yScale, margin } = useChartStable();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
      setMounted(true);
  }, []);

  const container = containerRef.current;
  if (!(mounted && container)) return null;

  const domain = yScale.domain();
  const min = domain[0];
  const max = domain[1];
  const step = (max - min) / (ticks - 1);
  const values = Array.from({ length: ticks }, (_, i) => min + step * i);

  return createPortal(
    <div
      className={cn("pointer-events-none absolute left-0 top-0 h-full", className)}
      style={{ width: 64 }}
    >
      {values.map((v, i) => {
        const y = (margin?.top ?? 0) + yScale(v);
        const rupees = Math.round(v / 100);
        const label = rupees >= 1000 ? "₹" + (rupees / 1000).toFixed(1) + "k" : "₹" + rupees.toLocaleString("en-IN");
        return (
          <span
            key={i}
            className="absolute right-1 text-[10px] text-muted-foreground"
            style={{ top: y, transform: "translateY(-50%)" }}
          >
            {label}
          </span>
        );
      })}
    </div>,
    container,
  );
}

export default YAxisCurrency;
