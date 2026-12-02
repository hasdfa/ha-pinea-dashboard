import { memo, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useEntities, useEntity, hassStore } from '@/ha/store'
import { WeatherIcon } from '@/widgets/Weather'
import { humanize, format, number, unavailable } from '@/widgets/shared'
import { Icon } from '@/lib/icons'
import type { Widget, WidgetType } from '@/layout/types'
import { getWidgetComponent } from '@/widgets/registry'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet'

const Clock = memo(function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000)
    return () => clearInterval(timer)
  }, [])
  return <time className="weather-time" dateTime={now.toISOString()}>{now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', timeZone: hassStore.getHass().config.time_zone })}</time>
})

const Weather = memo(function Weather() {
  const entity = useEntity('weather.home')
  if (!entity) return null
  return <div className="weather-summary"><div><strong>{String(entity.attributes.temperature ?? '—')}°</strong><span>{humanize(entity.state)}</span><Clock /></div><WeatherIcon condition={entity.state} /></div>
})

type SummaryKind = 'climate' | 'energy-summary' | 'holiday' | 'presence'
const SummaryChip = memo(function SummaryChip({ kind, ids, title, widgets }: { kind: SummaryKind; ids: string[]; title: string; widgets: Widget[] }) {
  const entities = useEntities(ids)
  const [open, setOpen] = useState(false)
  const available = entities.filter(e => !unavailable(e))
  const state = !available.length ? 'Unavailable' : kind === 'climate' ? `${available.filter(e => e?.state !== 'off').length} on` : kind === 'energy-summary' ? `${format(available.reduce((sum, e) => sum + number(e?.state), 0))} W${available.length < entities.length ? ' · partial' : ''}` : kind === 'holiday' ? entities[0]?.state === 'on' ? 'On' : 'Off' : available.some(e => e?.state === 'home') ? 'Home' : 'Away'
  return <><button className="summary-chip" onClick={() => setOpen(true)}><Icon name={kind} /><span><strong>{title}</strong><small>{state}</small></span></button><Sheet open={open} onOpenChange={setOpen}><SheetContent side="bottom" className="settings-sheet"><SheetHeader><SheetTitle>{title}</SheetTitle><SheetDescription>{state}</SheetDescription></SheetHeader><div className="settings-body"><div className="widget-grid">{open && widgets.map(widget => {
    const Component = getWidgetComponent(widget.type)
    return <div className={`widget-slot size-${widget.size}`} key={widget.id}><Component widget={widget} /></div>
  })}{!widgets.length && <p>No related entities found.</p>}</div></div></SheetContent></Sheet></>
})

export const Header = memo(function Header({ title, settings, summary }: { title: string; settings: ReactNode; summary: boolean }) {
  const summaries = useMemo(() => {
    const ids = Object.keys(hassStore.getHass().states)
    const widget = (id: string, type: WidgetType, entities?: string[]): Widget => ({ id: `summary:${id}`, entity: id, type, entities, size: type === 'climate' ? 's' : 'm', accent: 'auto' })
    const climates = ids.filter(id => id.startsWith('climate.'))
    const watts = ids.filter(id => id.startsWith('sensor.') && hassStore.getEntity(id)?.attributes.device_class === 'power')
    const energy = ids.filter(id => /_(today_s_consumption|this_month_s_consumption)$/.test(id))
    const people = ids.filter(id => id.startsWith('person.'))
    const holiday = ids.filter(id => id === 'input_boolean.holiday_mode')
    return [
      { kind: 'climate' as const, title: 'Climate', ids: climates, widgets: climates.map(id => widget(id, 'climate')) },
      { kind: 'energy-summary' as const, title: 'Energy', ids: watts, widgets: [{ id: 'summary:energy', type: 'energy-summary' as const, entities: energy, size: 'l' as const, accent: 'auto' as const }, ...watts.map(id => widget(id, 'sensor'))] },
      { kind: 'holiday' as const, title: 'Holiday', ids: holiday, widgets: holiday.map(id => widget(id, 'holiday', ['input_datetime.holiday_start', 'input_datetime.holiday_end', 'input_datetime.holiday_return'].filter(id => ids.includes(id)))) },
      { kind: 'presence' as const, title: 'Presence', ids: people, widgets: [{ id: 'summary:people', type: 'presence' as const, entities: people, size: 'l' as const, accent: 'auto' as const }] },
    ]
  }, [])
  return <header className="app-header"><div className="header-top"><h1>{title}</h1><div className="header-right"><Weather />{settings}</div></div>{summary && <div className="summary-row">{summaries.map(s => <SummaryChip key={s.kind} {...s} />)}</div>}</header>
})
