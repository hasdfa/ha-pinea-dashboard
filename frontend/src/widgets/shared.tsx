import { memo, useEffect, useRef, useState, type ReactNode } from 'react'
import { CircleHelp } from 'lucide-react'
import { hassStore, useEntity } from '@/ha/store'
import { getRegistries } from '@/ha/registries'
import type { HassEntity } from '@/ha/types'
import type { Accent, Widget } from '@/layout/types'
import { accentStyles } from '@/lib/accents'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet'
import { Sparkline } from '@/components/ui/sparkline'
import { useHistory } from '@/ha/history'

export const renderCounts = new Map<string, number>()
export function countRender(id: string) {
  if (import.meta.env.DEV) renderCounts.set(id, (renderCounts.get(id) ?? 0) + 1)
}
export const unavailable = (entity: HassEntity | undefined) => !entity || ['unknown', 'unavailable'].includes(entity.state)
export const entityName = (entity: HassEntity | undefined, widget?: Widget) => widget?.title ?? entity?.attributes.friendly_name ?? widget?.entity ?? 'Missing entity'
export const humanize = (value: string) => {
  const special: Record<string, string> = { MiddleTop1: 'Upper‑middle', MiddleTop2: 'Middle‑upper', MiddleBottom2: 'Middle‑lower', MiddleBottom1: 'Lower‑middle', heat_cool: 'Auto', fan_only: 'Fan only', not_home: 'Away' }
  const text = special[value] ?? value.replaceAll('-', ' ').replace(/([a-z])([A-Z])/g, '$1 $2').replaceAll('_', '‑').toLowerCase()
  return text.charAt(0).toUpperCase() + text.slice(1)
}
export const number = (value: unknown, fallback = 0) => Number.isFinite(Number(value)) ? Number(value) : fallback
export const format = (value: unknown, digits = 1) => new Intl.NumberFormat(undefined, { maximumFractionDigits: digits }).format(number(value))
export const strings = (value: unknown): string[] => Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : []

export const MissingEntity = memo(function MissingEntity({ widget }: { widget: Widget }) {
  return <article data-widget-id={widget.id} className="entity-tile missing-entity is-unavailable" style={accentStyles[widget.accent]}><CircleHelp className="size-5" /><p>Unavailable</p><code>{widget.entity}</code></article>
})

export function relatedIds(id: string) {
  if (!id) return []
  const registry = getRegistries()
  const device = registry?.entities.find(e => e.entity_id === id)?.device_id
  if (device) return registry!.entities.filter(e => e.device_id === device).map(e => e.entity_id)
  const name = id.split('.')[1] ?? ''
  const parts = name.replace(/_ac$/, '').split('_')
  const half = parts.length / 2
  const room = Number.isInteger(half) && parts.slice(0, half).join('_') === parts.slice(half).join('_') ? parts.slice(0, half).join('_') : parts.join('_')
  const prefix = id.startsWith('climate.') ? `${room}_ac` : name
  return Object.keys(hassStore.getHass().states).filter(key => key.split('.')[1]?.startsWith(prefix))
}

export const History = memo(function History({ id }: { id: string }) {
  const result = useHistory(id)
  return <div className="history-reading"><Sparkline data={result?.points.map(p => Number(p.s)).filter(Number.isFinite) ?? []} label="Last 24 hours" className="h-14" /><span className="text-xs text-muted-foreground">{result?.error ?? (result ? 'Last 24 hours' : 'Loading history…')}</span></div>
})

export const Detail = memo(function Detail({ id }: { id: string }) {
  const entity = useEntity(id)
  return <><SheetHeader><SheetTitle>{entity?.attributes.friendly_name ?? id}</SheetTitle><SheetDescription>{id} · {unavailable(entity) ? 'Unavailable' : humanize(entity!.state)}</SheetDescription></SheetHeader><dl className="attribute-list">{Object.entries(entity?.attributes ?? {}).map(([key, value]) => <div key={key}><dt>{humanize(key)}</dt><dd>{typeof value === 'object' ? JSON.stringify(value) : String(value)}</dd></div>)}</dl></>
})

export function Tile({ widget, children, className = '', detail = false, openOnTap = false, accent }: { widget: Widget; children: ReactNode; className?: string; detail?: boolean; openOnTap?: boolean; accent?: Accent }) {
  const [open, setOpen] = useState(false)
  const press = useRef<{ x: number; y: number; fired: boolean; timer?: ReturnType<typeof setTimeout> }>(undefined)
  useEffect(() => () => clearTimeout(press.current?.timer), [])
  const cancel = () => { clearTimeout(press.current?.timer) }
  return <><article data-widget-id={widget.id} data-size={widget.size} className={`entity-tile ${className}`} style={accentStyles[accent ?? widget.accent]}
    onPointerDown={event => {
      clearTimeout(press.current?.timer)
      press.current = undefined
      if (!detail || event.button !== 0 || (event.target as HTMLElement).closest('[data-no-detail]')) return
      const current = { x: event.clientX, y: event.clientY, fired: false, timer: undefined as ReturnType<typeof setTimeout> | undefined }
      current.timer = setTimeout(() => { current.fired = true; setOpen(true) }, 450)
      press.current = current
    }}
    onPointerMove={event => { if (press.current && Math.hypot(event.clientX - press.current.x, event.clientY - press.current.y) > 8) { cancel(); press.current.fired = true } }}
    onPointerUp={cancel} onPointerCancel={cancel} onPointerLeave={cancel}
    onContextMenu={event => { if (detail) event.preventDefault() }}
    onClick={() => { if (openOnTap) setOpen(true) }}
    onClickCapture={event => { if (press.current?.fired) { event.preventDefault(); event.stopPropagation(); press.current = undefined } }}>
    {children}
    {detail && widget.size !== 's' && <button className="detail-link" aria-label={`Details for ${widget.title ?? widget.entity}`} data-no-detail onClick={() => setOpen(true)}>Details</button>}
  </article>{detail && <Sheet open={open} onOpenChange={setOpen}><SheetContent side="bottom" className="settings-sheet" style={accentStyles[widget.accent]}><Detail id={widget.entity ?? ''} /></SheetContent></Sheet>}</>
}
