import type { ComponentProps, ReactNode } from 'react'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export function GlassToast({ children, icon, className, ...props }: ComponentProps<'div'> & { icon?: ReactNode }) {
  return <div {...props} data-slot="glass-toast" className={cn('kit-glass-toast', className)}><span className="toast-icon" aria-hidden>{icon ?? <Check className="size-5" />}</span><span className="min-w-0">{children}</span></div>
}
