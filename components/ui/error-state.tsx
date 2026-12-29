import * as React from "react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"

export interface ErrorStateProps extends Omit<React.ComponentProps<"div">, "title"> {
  title?: React.ReactNode
  description?: React.ReactNode
  onRetry?: () => void
  retryLabel?: string
  action?: React.ReactNode
  details?: React.ReactNode
}

function ErrorState({
  title = "Something went wrong",
  description = "We couldn't load this right now. Please try again.",
  onRetry,
  retryLabel = "Try again",
  action,
  details,
  className,
  ...props
}: ErrorStateProps) {
  return (
    <div
      data-slot="error-state"
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center gap-3 px-4 py-12 text-center",
        className
      )}
      {...props}
    >
      <div className="space-y-1">
        <h3 className="font-heading text-base font-medium text-destructive">
          {title}
        </h3>
        {description ? (
          <p className="max-w-md text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      <div className="flex items-center gap-2">
        {onRetry ? (
          <Button variant="outline" size="sm" onClick={onRetry}>
            {retryLabel}
          </Button>
        ) : null}
        {action}
      </div>
      {details ? (
        <details className="w-full max-w-md text-left text-xs text-muted-foreground">
          <summary className="cursor-pointer select-none">Details</summary>
          <div className="mt-2 whitespace-pre-wrap break-words">{details}</div>
        </details>
      ) : null}
    </div>
  )
}

export { ErrorState }