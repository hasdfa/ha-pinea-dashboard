import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function Slider({ value, onValueChange, onValueCommitted, min = 0, max = 100, className, ...props }: Omit<ComponentProps<'input'>, 'value' | 'onChange'> & { value: number[]; onValueChange: (value: number[]) => void; onValueCommitted?: (value: number[]) => void }) {
  return <input {...props} type="range" data-slot="slider" min={min} max={max} value={value[0]} className={cn('kit-slider', className)} style={{ backgroundSize: `${Math.max(0, Math.min(100, (value[0] - Number(min)) / (Number(max) - Number(min)) * 100))}% 6px` }} onChange={event => onValueChange([event.currentTarget.valueAsNumber])} onPointerUp={event => onValueCommitted?.([event.currentTarget.valueAsNumber])} onKeyUp={event => onValueCommitted?.([event.currentTarget.valueAsNumber])} />
}
