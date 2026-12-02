import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function Switch({ checked, onCheckedChange, className, size = 'default', ...props }: Omit<ComponentProps<'button'>, 'onChange'> & { checked: boolean; onCheckedChange: (checked: boolean) => void; size?: 'sm' | 'default' }) {
  return <button {...props} type="button" role="switch" aria-checked={checked} data-slot="switch" data-size={size} className={cn('kit-switch', className)} onClick={() => onCheckedChange(!checked)}><span data-slot="switch-thumb" /></button>
}
