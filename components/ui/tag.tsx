import * as React from "react"
import { cn } from "cn"

/**
 * Tag — DESIGN.md `tag`: transparent fill, muted text, 1px border, HUD label
 * typography. Used for technology stacks.
 */
function Tag({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="tag"
      className={cn(
        "inline-flex items-center rounded-sm border border-border px-2 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-[0.24em] text-muted-foreground transition-colors",
        "hover:border-primary/50 hover:text-primary",
        className
      )}
      {...props}
    />
  )
}

export { Tag }
