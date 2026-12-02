import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-sm border border-transparent bg-clip-padding font-mono text-xs font-medium uppercase tracking-[0.24em] whitespace-nowrap transition-[color,background-color,border-color,box-shadow] outline-none select-none min-h-11 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90 hover:glow-panel",
        outline:
          "border-border bg-transparent text-primary hover:bg-primary/10 hover:border-primary/60",
        secondary:
          "border-border bg-surface text-foreground hover:border-primary/50 hover:glow-panel",
        ghost:
          "border-transparent bg-transparent text-primary hover:bg-primary/10 hover:border-border",
        destructive:
          "border-accent/40 bg-accent/10 text-accent hover:bg-accent/20 focus-visible:border-accent focus-visible:ring-accent",
        link: "text-primary underline-offset-4 hover:underline min-h-0",
      },
      size: {
        default: "px-5 py-3 gap-2",
        sm: "min-h-9 px-3 py-2 gap-1.5 text-[0.7rem]",
        lg: "min-h-12 px-6 py-3.5 gap-2.5",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
