"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"

import { cn } from "@/lib/utils"

function GlassTabs({ className, ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="glass-tabs"
      className={cn("flex flex-col gap-3", className)}
      {...props}
    />
  )
}

/** Segmented rail; `action` renders after the tab list (outside the tablist role). */
function GlassTabsList({
  className,
  children,
  action,
  ...props
}: TabsPrimitive.List.Props & { action?: React.ReactNode }) {
  return (
    <div data-slot="glass-tabs-bar" className="flex items-center gap-1">
      <TabsPrimitive.List
        data-slot="glass-tabs-list"
        className={cn(
          "relative isolate flex h-11 min-w-0 flex-1 items-center rounded-full bg-glass/50 p-1",
          className
        )}
        {...props}
      >
        {children}
        <TabsPrimitive.Indicator
          data-slot="glass-tabs-indicator"
          className="absolute top-(--active-tab-top) left-0 -z-10 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) rounded-full border border-glass-border bg-glass shadow-[inset_0_1px_0_0_var(--glass-border),0_6px_16px_-8px_rgb(0_0_0/0.45)]  transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none"
        />
      </TabsPrimitive.List>
      {action}
    </div>
  )
}

function GlassTabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="glass-tabs-trigger"
      className={cn(
        "inline-flex h-full min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full px-3 text-[15px] font-medium whitespace-nowrap text-muted-foreground outline-none transition-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 data-active:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-active:[&_svg]:text-primary",
        className
      )}
      {...props}
    />
  )
}

function GlassTabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="glass-tabs-content"
      className={cn("min-w-0 outline-none", className)}
      {...props}
    />
  )
}

export { GlassTabs, GlassTabsList, GlassTabsTrigger, GlassTabsContent }
