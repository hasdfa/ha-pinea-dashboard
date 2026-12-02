import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function UserChip({ name, role, initials, src, className, ...props }: Omit<ComponentProps<'div'>, 'role'> & { name: string; role?: ReactNode; initials?: string; src?: string }) {
  return <div {...props} data-slot="user-chip" className={cn('kit-user-chip', className)}><span className="user-avatar">{src ? <img src={src} alt="" /> : initials ?? name.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase()}</span><span className="min-w-0"><span className="block truncate text-sm font-medium">{name}</span>{role && <span className="block truncate text-xs text-muted-foreground">{role}</span>}</span></div>
}
