import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const panelVariants = cva(
  "group/panel relative flex flex-col gap-4 text-card-foreground",
  {
    variants: {
      variant: {
        // Bottom analytics cards: deepest surface.
        default: "rounded-3xl border border-border bg-surface-1 p-5",
        // Right-column panels that hold tiles.
        raised: "rounded-3xl border border-border bg-surface-2 p-5",
        // Floating over a photo/map: translucent with a lit top edge.
        glass:
          "rounded-3xl border border-glass-border bg-glass p-5 shadow-[inset_0_1px_0_var(--glass-border),0_24px_48px_-24px_rgb(0_0_0/0.6)] ",
      },
      size: {
        default: "",
        sm: "gap-3 rounded-2xl p-4",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

function Panel({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<"section"> & VariantProps<typeof panelVariants>) {
  return (
    <section
      data-slot="panel"
      className={cn(panelVariants({ variant, size }), className)}
      {...props}
    />
  )
}

function PanelHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="panel-header"
      className={cn("flex items-start justify-between gap-4", className)}
      {...props}
    />
  )
}

function PanelTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="panel-title"
      className={cn("text-xl leading-tight font-normal tracking-tight", className)}
      {...props}
    />
  )
}

function PanelDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="panel-description"
      className={cn("mt-1 text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function PanelActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="panel-actions"
      className={cn("flex shrink-0 items-center gap-2", className)}
      {...props}
    />
  )
}

function PanelContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="panel-content" className={cn("min-w-0", className)} {...props} />
}

export {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelDescription,
  PanelActions,
  PanelContent,
  panelVariants,
}
