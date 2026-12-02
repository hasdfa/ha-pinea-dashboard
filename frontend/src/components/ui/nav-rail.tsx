"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { PanelLeftCloseIcon, PanelLeftOpenIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type NavRailContextValue = {
  expanded: boolean
  setExpanded: (expanded: boolean) => void
}

const NavRailContext = React.createContext<NavRailContextValue | null>(null)

function useNavRail() {
  const ctx = React.useContext(NavRailContext)
  if (!ctx) throw new Error("NavRail items must be rendered inside <NavRail>.")
  return ctx
}

type NavRailProps = React.ComponentProps<"nav"> & {
  expanded?: boolean
  defaultExpanded?: boolean
  onExpandedChange?: (expanded: boolean) => void
  /** Expand on pointer hover and on keyboard focus; collapse when both leave. */
  expandOnHover?: boolean
}

function NavRail({
  expanded: expandedProp,
  defaultExpanded = false,
  onExpandedChange,
  expandOnHover = false,
  className,
  children,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  ...props
}: NavRailProps) {
  const [inner, setInner] = React.useState(defaultExpanded)
  const expanded = expandedProp ?? inner
  const setExpanded = React.useCallback(
    (next: boolean) => {
      if (expandedProp === undefined) setInner(next)
      onExpandedChange?.(next)
    },
    [expandedProp, onExpandedChange]
  )
  const ctx = React.useMemo(() => ({ expanded, setExpanded }), [expanded, setExpanded])

  return (
    <NavRailContext.Provider value={ctx}>
      <nav
        data-slot="nav-rail"
        data-expanded={expanded || undefined}
        className={cn(
          "group/nav-rail overflow-hidden rounded-[1.75rem] border border-glass-border bg-surface-1/85 p-2 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.6)]  transition-none duration-300 ease-out motion-reduce:transition-none",
          expanded ? "w-56" : "w-[3.875rem]",
          className
        )}
        onPointerEnter={(e) => {
          onPointerEnter?.(e)
          if (expandOnHover && e.pointerType !== "touch") setExpanded(true)
        }}
        onPointerLeave={(e) => {
          onPointerLeave?.(e)
          // Keep it open while a keyboard user is inside.
          if (expandOnHover && !e.currentTarget.querySelector(":focus-visible")) setExpanded(false)
        }}
        onFocus={(e) => {
          onFocus?.(e)
          if (expandOnHover && e.target.matches(":focus-visible")) setExpanded(true)
        }}
        onBlur={(e) => {
          onBlur?.(e)
          if (
            expandOnHover &&
            !e.currentTarget.contains(e.relatedTarget) &&
            !e.currentTarget.matches(":hover")
          )
            setExpanded(false)
        }}
        {...props}
      >
        <ul className="flex flex-col gap-1">{children}</ul>
      </nav>
    </NavRailContext.Provider>
  )
}

const itemClass =
  "group/nav-item relative flex h-11 w-full items-center gap-2 rounded-full pr-4 text-sm font-medium whitespace-nowrap text-muted-foreground outline-none transition-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"

type NavRailItemProps = useRender.ComponentProps<"button"> & {
  icon: React.ReactNode
  label: string
  active?: boolean
  /** Shows a dot on the icon. A string is read out to screen readers. */
  indicator?: boolean | string
}

function NavRailItem({
  icon,
  label,
  active = false,
  indicator,
  render,
  className,
  ref,
  ...props
}: NavRailItemProps) {
  const { expanded } = useNavRail()
  const element = useRender({
    defaultTagName: "button",
    render,
    ref,
    props: mergeProps<"button">(
      {
        type: render ? undefined : "button",
        "aria-current": active ? "page" : undefined,
        title: expanded ? undefined : label,
        className: cn(
          itemClass,
          expanded && "hover:bg-foreground/5",
          expanded && active && "bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent",
          !expanded && active && "text-foreground",
          className
        ),
        children: (
          <>
            <span
              className={cn(
                "relative grid size-11 shrink-0 place-items-center rounded-full transition-none [&_svg]:size-5",
                !expanded && !active && "group-hover/nav-item:bg-foreground/5",
                !expanded &&
                  active &&
                  "bg-primary text-primary-foreground shadow-[0_0_20px_-4px_var(--primary)]"
              )}
            >
              {icon}
              {indicator ? (
                <span className="absolute top-2 right-2 size-2 rounded-full bg-primary ring-2 ring-surface-1" />
              ) : null}
            </span>
            <span
              className={cn(
                "truncate transition-opacity duration-200 motion-reduce:transition-none",
                !expanded && "pointer-events-none opacity-0"
              )}
            >
              {label}
              {indicator ? (
                <span className="sr-only">
                  , {typeof indicator === "string" ? indicator : "new activity"}
                </span>
              ) : null}
            </span>
          </>
        ),
      },
      props
    ),
  })
  return <li className="list-none">{element}</li>
}

/** Button that expands or collapses the rail. */
function NavRailToggle({ className, onClick, ...props }: React.ComponentProps<"button">) {
  const { expanded, setExpanded } = useNavRail()
  const Icon = expanded ? PanelLeftCloseIcon : PanelLeftOpenIcon
  const label = expanded ? "Collapse navigation" : "Expand navigation"
  return (
    <li className="list-none">
      <button
        type="button"
        data-slot="nav-rail-toggle"
        aria-expanded={expanded}
        className={cn(itemClass, "hover:bg-foreground/5", className)}
        onClick={(e) => {
          onClick?.(e)
          if (!e.defaultPrevented) setExpanded(!expanded)
        }}
        {...props}
      >
        <span className="grid size-11 shrink-0 place-items-center [&_svg]:size-5">
          <Icon aria-hidden />
        </span>
        <span className={cn("truncate transition-opacity", !expanded && "opacity-0")}>{label}</span>
      </button>
    </li>
  )
}

export { NavRail, NavRailItem, NavRailToggle, useNavRail, type NavRailProps, type NavRailItemProps }
