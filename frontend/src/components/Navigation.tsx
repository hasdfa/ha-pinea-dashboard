import { useRef, useSyncExternalStore } from 'react'
import { Map, PanelTop, Pencil, Settings2 } from 'lucide-react'
import { Icon } from '@/lib/icons'
import type { View } from '@/layout/types'

const query = '(min-width: 768px)'
const subscribe = (update: () => void) => {
  const media = window.matchMedia(query)
  media.addEventListener('change', update)
  return () => media.removeEventListener('change', update)
}
const snapshot = () => window.matchMedia(query).matches

export function useTabletNavigation() {
  return useSyncExternalStore(subscribe, snapshot, () => false)
}

export function Navigation({ views, selected, tablet, admin, editing, disabled, select, onSettings, onEdit }: {
  views: View[]; selected?: string; tablet: boolean; admin: boolean; editing: boolean; disabled: boolean
  select: (id: string) => void; onSettings: () => void; onEdit: () => void
}) {
  const menu = useRef<HTMLDetailsElement>(null)
  const close = () => { if (menu.current) menu.current.open = false }
  const map = views.find(v => v.kind === 'map')
  return <nav className={tablet ? 'top-navigation' : 'mobile-navigation'} aria-label="Rooms" inert={disabled}>
    {tablet && <details ref={menu} className="navigation-menu" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close() }} onKeyDown={event => {
      if (event.key === 'Escape') { close(); menu.current?.querySelector('summary')?.focus() }
    }}><summary aria-label="Dashboard menu"><PanelTop className="size-5" /></summary><div className="navigation-menu-items">
      {map && <button onClick={() => { select(map.id); close() }}><Map className="size-5" />Map</button>}
      <button aria-label="Settings" onClick={() => { close(); menu.current?.querySelector('summary')?.focus(); onSettings() }}><Settings2 className="size-5" />Settings</button>
      {admin && !editing && <button aria-label="Edit dashboard" onClick={() => { close(); onEdit() }}><Pencil className="size-5" />Edit</button>}
    </div></details>}
    <div className="navigation-tabs">{views.filter(v => !tablet || v.kind !== 'map').map(v => <button key={v.id} aria-label={v.title} aria-controls="view-content" aria-current={v.id === selected ? 'page' : undefined} onClick={event => {
      select(v.id)
      event.currentTarget.scrollIntoView?.({ block: 'nearest', inline: 'nearest' })
    }}>{!tablet && <Icon name={v.icon} />}<span>{v.title}</span></button>)}</div>
  </nav>
}
