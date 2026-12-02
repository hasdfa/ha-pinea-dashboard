import { createContext, useContext, type ComponentProps } from 'react'
import { cn } from '@/lib/utils'

const Context = createContext<{ value: string[]; change: (value: string[]) => void; multiple: boolean }>({ value: [], change: () => {}, multiple: false })

export function ToggleGroup({ value, onValueChange, multiple = false, children, className, ...props }: Omit<ComponentProps<'div'>, 'onChange'> & { value: string[]; onValueChange: (value: string[]) => void; multiple?: boolean }) {
  return <Context value={{ value, change: onValueChange, multiple }}><div role="group" data-slot="toggle-group" className={cn('kit-toggle-group', className)} {...props}>{children}</div></Context>
}

export function ToggleGroupItem({ value, children, ...props }: ComponentProps<'button'> & { value: string }) {
  const context = useContext(Context)
  const pressed = context.value.includes(value)
  return <button {...props} type="button" data-slot="toggle-group-item" aria-pressed={pressed} onClick={() => context.change(context.multiple ? pressed ? context.value.filter(v => v !== value) : [...context.value, value] : [value])}>{children}</button>
}
