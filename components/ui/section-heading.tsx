import * as React from "react"
import { cn } from "cn"

export interface SectionHeadingProps extends Omit<React.ComponentProps<"div">, "title"> {
  title: React.ReactNode
  description?: React.ReactNode
  as?: "h2" | "h3"
}

function SectionHeading({
  title,
  description,
  as = "h2",
  className,
  ...props
}: SectionHeadingProps) {
  const Heading = as
  return (
    <div
      data-slot="section-heading"
      className={cn("space-y-1", className)}
      {...props}
    >
      <Heading className="font-heading text-lg font-semibold tracking-tight sm:text-xl">
        {title}
      </Heading>
      {description ? (
        <p className="text-sm text-muted-foreground">{description}</p>
      ) : null}
    </div>
  )
}

export { SectionHeading }