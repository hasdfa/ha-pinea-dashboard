import { Pill } from './Pill'
import { memo } from 'react'
import { Zap, TriangleAlert } from 'lucide-react'
import { hassStore, useEntities, useEntity } from '@/ha/store'
import { useOptimisticToggle } from '@/ha/use-optimistic-toggle'
import { Icon } from '@/lib/icons'
import { ScoreBars } from '@/components/ui/score-bars'
import type { Widget } from '@/layout/types'
import { countRender, MissingEntity, entityName, format, History, number, relatedIds, Tile, unavailable } from './shared'

export const Sensor = memo(function Sensor({ widget }: { widget: Widget }) {
  const entity = useEntity(widget.entity ?? '')
  countRender(widget.id)
  const missing = unavailable(entity)
  const name = entityName(entity, widget)
  if (!entity) return <MissingEntity widget={widget} />
  if (widget.size === 's') return <Pill widget={widget} icon={<Icon name={entity.attributes.icon ?? 'sensor'} />} name={name} state={missing ? 'Unavailable' : `${Number.isFinite(Number(entity.state)) ? format(entity.state, 3) : entity.state} ${entity.attributes.unit_of_measurement ?? ''}`} missing={missing} />
  return <Tile widget={widget} detail className={missing ? 'is-unavailable' : ''}><div className="tile-top"><span className="tile-icon"><Icon name={entity?.attributes.icon ?? 'sensor'} /></span><span className="state-pill">{missing ? 'Unavailable' : 'Live'}</span></div><h3 className="tile-name" title={name}>{name}</h3><div className="tile-value font-light tabular-nums">{missing ? '—' : Number.isFinite(Number(entity?.state)) ? format(entity?.state, 3) : entity?.state}<small>{entity?.attributes.unit_of_measurement}</small></div>{widget.options?.sparkline === true && !missing && <History id={widget.entity!} />}{widget.size === 'l' && entity && <p className="text-xs text-muted-foreground mt-3">Updated {new Date(entity.last_updated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>}</Tile>
})

export const PowerWidget = memo(function PowerWidget({ widget }: { widget: Widget }) {
  const { entity, on, pending, canToggle, toggle } = useOptimisticToggle(widget.entity ?? '')
  const ids = [...new Set([...(widget.entities ?? []), ...relatedIds(widget.entity ?? '')])]
  const powerId = ids.find(id => id.endsWith('_current_consumption') || id.endsWith('_ac_energy_current'))
  const todayId = ids.find(id => id.endsWith('_today_s_consumption'))
  const monthId = ids.find(id => id.endsWith('_this_month_s_consumption'))
  const overloadId = ids.find(id => id.startsWith('binary_sensor.') && id.endsWith('_overloaded'))
  const [power, today, month, overload] = useEntities([powerId ?? '', widget.size !== 's' ? todayId ?? '' : '', ...(widget.size === 'l' ? [monthId ?? ''] : ['']), overloadId ?? ''])
  countRender(widget.id)
  const name = entityName(entity, widget)
  if (!entity) return <MissingEntity widget={widget} />
  const missing = unavailable(entity)
  if (widget.size === 's') return <Pill widget={widget} className="power-tile" icon={<Zap className="size-5" />} name={name} state={missing ? 'Unavailable' : overload?.state === 'on' ? 'Overloaded' : on ? unavailable(power) ? 'Unavailable' : `${format(power?.state)} W` : 'Off'} on={on} missing={missing} pending={pending} disabled={!canToggle || pending} onClick={() => { void toggle() }} />
  return <Tile widget={widget} detail className={`power-tile ${on ? 'is-on' : ''} ${missing ? 'is-unavailable' : ''}`}>
    <button className="tile-action" disabled={!canToggle || pending} aria-pressed={on} aria-label={`${name}: ${on ? 'on' : 'off'}`} aria-busy={pending} onClick={() => { void toggle() }}>
      <div className="tile-top"><span className="tile-icon"><Zap className="size-5" /></span><span className="state-pill">{missing ? 'Unavailable' : pending ? 'Updating…' : on ? 'On' : 'Off'}</span></div>
      <h3 className="tile-name" title={name}>{name}</h3><div className="tile-value font-light tabular-nums">{missing || unavailable(power) ? '—' : format(power?.state)}<small>W</small></div>
      {unavailable(power) && !missing && <p className="text-xs text-muted-foreground">Unavailable</p>}
      <p className="secondary-value">{unavailable(today) ? 'Unavailable' : format(today?.state, 3)} <small>kWh today</small></p>
      {powerId && <History id={powerId} />}
      {widget.size === 'l' && <p className="secondary-value">{unavailable(month) ? 'Unavailable' : format(month?.state, 3)} <small>kWh this month</small></p>}
      {overload?.state === 'on' && <p className="overload-warning"><TriangleAlert className="size-4" />Overloaded</p>}
    </button>
  </Tile>
})

export const EnergySummary = memo(function EnergySummary({ widget }: { widget: Widget }) {
  const entities = useEntities(widget.entities ?? [])
  countRender(widget.id)
  const today = entities.filter(e => e?.entity_id.endsWith('_today_s_consumption'))
  const month = entities.filter(e => e?.entity_id.endsWith('_this_month_s_consumption'))
  const total = (list: typeof entities) => list.filter(e => !unavailable(e)).reduce((sum, e) => sum + number(e?.state), 0)
  const missing = !entities.length || entities.every(unavailable)
  const partial = entities.some(unavailable)
  const readings = widget.size === 'l' ? entities : today
  const max = Math.max(...readings.map(e => number(e?.state)), .001)
  const label = (id: string, fallback: string) => {
    const siblings = relatedIds(id)
    const control = siblings.find(id => id.startsWith('light.')) ?? siblings.find(id => id.startsWith('switch.'))
    return hassStore.getEntity(control ?? '')?.attributes.friendly_name ?? fallback.replace(/ (Today|This Month).*$/i, '')
  }
  return <Tile widget={widget} className={`energy-tile ${missing ? 'is-unavailable' : ''}`}><div className="tile-top"><h3 className="truncate text-sm text-muted-foreground">{widget.title ?? 'Energy overview'}</h3><Zap className="size-5 text-primary shrink-0" /></div><div className="energy-totals"><div><p className="tile-value font-light tabular-nums">{missing ? '—' : format(total(today), 3)}<small>kWh</small></p><span>Today</span></div>{widget.size !== 's' && <div><p className="tile-value font-light tabular-nums">{missing ? '—' : format(total(month), 3)}<small>kWh</small></p><span>This month</span></div>}</div>{partial || missing ? <p className="text-xs text-muted-foreground">{missing ? 'Unavailable' : 'Some readings unavailable · partial totals'}</p> : null}
    {widget.size !== 's' && <ScoreBars className="mt-6 energy-bars" items={readings.filter(e => !unavailable(e)).map(e => ({ label: label(e!.entity_id, e!.attributes.friendly_name ?? e!.entity_id) + (widget.size === 'l' ? e?.entity_id.endsWith('_today_s_consumption') ? ' · today' : ' · month' : ''), value: number(e?.state) / max * 100, valueLabel: `${format(e?.state, 3)} kWh` }))} />}
  </Tile>
})
