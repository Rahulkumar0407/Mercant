import * as React from "react"
import { cn } from "cn"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export type MetricTrend = "up" | "down" | "neutral"

export interface MetricCardProps extends Omit<React.ComponentProps<"div">, "title"> {
  title: React.ReactNode
  value: React.ReactNode
  description?: React.ReactNode
  delta?: React.ReactNode
  trend?: MetricTrend
  icon?: React.ReactNode
  loading?: boolean
}

const trendClass: Record<MetricTrend, string> = {
  up: "text-positive",
  down: "text-destructive",
  neutral: "text-muted-foreground",
}

function MetricCard({
  title,
  value,
  description,
  delta,
  trend = "neutral",
  icon,
  loading = false,
  className,
  ...props
}: MetricCardProps) {
  return (
    <Card
      data-slot="metric-card"
      className={cn("bg-[var(--bg-surface,var(--card))]", className)}
      {...props}
    >
      <CardHeader>
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {icon ? <CardAction className="text-muted-foreground">{icon}</CardAction> : null}
      </CardHeader>
      <CardContent className="space-y-1">
        {loading ? (
          <Skeleton className="h-7 w-24" />
        ) : (
          <div className="font-mono text-2xl font-semibold tabular-nums tracking-tight">
            {value}
          </div>
        )}
        {(delta || description) && (
          <div className="flex items-center gap-2 text-xs">
            {delta ? (
              <span className={cn("font-mono tabular-nums", trendClass[trend])}>
                {delta}
              </span>
            ) : null}
            {description ? (
              <CardDescription className="text-xs">{description}</CardDescription>
            ) : null}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export { MetricCard }