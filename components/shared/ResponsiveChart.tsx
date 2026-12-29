"use client"

import * as React from "react"
import { cn } from "cn"
import { ParentSize } from "@/components/charts/chart-parent-size"

export interface ResponsiveChartProps {
  height?: number | string
  className?: string
  ariaLabel?: string
  data?: Array<Record<string, unknown>>
  columns?: { key: string; label: string }[]
  children: (size: { width: number; height: number; compact: boolean }) => React.ReactNode
}

function ResponsiveChart({
  height = 320,
  className,
  ariaLabel,
  data,
  columns,
  children,
}: ResponsiveChartProps) {
  const heightStyle =
    typeof height === "number" ? `${height}px` : height === "responsive" ? "100%" : String(height)

  const cols =
    columns && columns.length > 0
      ? columns
      : data && data.length > 0
        ? Object.keys(data[0]).map((k) => ({ key: k, label: k }))
        : []

  return (
    <div
      data-slot="responsive-chart"
      role="img"
      aria-label={ariaLabel ?? "Chart"}
      className={cn("w-full", className)}
      style={{ height: heightStyle, minHeight: typeof height === "number" ? height : undefined }}
    >
      <ParentSize className="h-full w-full">
        {({ width, height: measuredHeight }) => {
          const h = measuredHeight > 0 ? measuredHeight : typeof height === "number" ? height : 320
          const compact = width > 0 && width < 480
          return (
            <>
              {children({ width, height: h, compact })}
              {data && data.length > 0 && cols.length > 0 ? (
                <table className="sr-only">
                  <caption>{ariaLabel ?? "Chart data"}</caption>
                  <thead>
                    <tr>
                      {cols.map((c) => (
                        <th key={c.key} scope="col">
                          {c.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((row, i) => (
                      <tr key={i}>
                        {cols.map((c) => (
                          <td key={c.key}>{String(row[c.key] ?? "")}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : null}
            </>
          )
        }}
      </ParentSize>
    </div>
  )
}

export { ResponsiveChart }
export default ResponsiveChart