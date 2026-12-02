import type { ComponentProps } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Select({ className, children, ...props }: ComponentProps<'select'>) {
  return <span className="kit-select"><select {...props} className={cn('min-w-0', className)}>{children}</select><ChevronDown aria-hidden className="size-4" /></span>
}
