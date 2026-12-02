import type { ReactNode } from 'react'
import type { Accent, Widget } from '@/layout/types'
import { getRegistries } from '@/ha/registries'
import { Tile } from './shared'

// Inside room-grouped layouts the area is already the heading: "Living Room AC" → "AC".
function withoutArea(name: string) {
  const area = getRegistries()?.areas.find(a => name.toLowerCase().startsWith(`${a.name.toLowerCase()} `))
  return area ? name.slice(area.name.length + 1) : name
}

export function Pill({ widget, icon, name, state, on = false, missing = false, pending = false, disabled = false, onClick, accent, className = '' }: {
  widget: Widget; icon: ReactNode; name: string; state: string; on?: boolean; missing?: boolean; pending?: boolean; disabled?: boolean; onClick?: () => void; accent?: Accent; className?: string
}) {
  const label = widget.title ?? withoutArea(name)
  return <Tile widget={widget} detail openOnTap={!onClick} accent={accent} className={`pill-tile ${className} ${on ? 'is-on' : ''} ${missing ? 'is-unavailable' : ''}`}>
    <button className="pill-action" aria-label={`${name}: ${state}`} aria-pressed={onClick ? on : undefined} aria-busy={pending} disabled={disabled} onClick={onClick}>
      <span className="pill-icon">{icon}</span><span className="pill-copy"><span className="pill-name" title={name}>{label}</span><span className="pill-state">{missing ? 'Unavailable' : state}</span></span>
    </button>
  </Tile>
}
