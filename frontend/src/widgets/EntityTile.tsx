import { Pill } from './Pill'
import { memo, useState } from 'react'
import { useOptimisticToggle } from '@/ha/use-optimistic-toggle'
import { callService } from '@/ha/client'
import { Icon } from '@/lib/icons'
import { notify } from '@/lib/notifications'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import type { Widget } from '@/layout/types'
import { countRender, MissingEntity, entityName, Tile, unavailable } from './shared'

export { renderCounts } from './shared'

export const RelatedSwitch = memo(function RelatedSwitch({ id }: { id: string }) {
  const { entity, on, canToggle, toggle, pending } = useOptimisticToggle(id)
  return <div className="control-row"><span className="min-w-0"><span className="block truncate">{(entity?.attributes.friendly_name ?? id).replace(/.*AC /, '')}</span><small>{unavailable(entity) ? 'Unavailable' : pending ? 'Updating…' : on ? 'On' : 'Off'}</small></span><Switch aria-label={entityName(entity)} checked={on} disabled={!canToggle || pending} onCheckedChange={() => { void toggle() }} /></div>
})

function Brightness({ id, brightness }: { id: string; brightness: number }) {
  const [value, setValue] = useState(brightness)
  const send = (values: number[]) => {
    void callService('light', 'turn_on', { brightness: Math.round(values[0] * 255 / 100) }, { entity_id: id }).catch(() => { setValue(brightness); notify('Could not change brightness. Try again.') })
  }
  return <label className="brightness" data-no-detail><span>Brightness <span className="tabular-nums">{Math.round(value)}%</span></span><Slider aria-label="Brightness" min={1} max={100} value={[value]} onValueChange={v => setValue(v[0])} onValueCommitted={send} /></label>
}

export const EntityTile = memo(function EntityTile({ widget }: { widget: Widget }) {
  const { entity, on, pending, canToggle, toggle } = useOptimisticToggle(widget.entity ?? '')
  countRender(widget.id)
  const name = entityName(entity, widget)
  const missing = unavailable(entity)
  const state = missing ? 'Unavailable' : pending ? 'Updating…' : on ? 'On' : 'Off'
  const brightness = entity?.attributes.brightness
  const supportsBrightness = widget.type === 'light' && (typeof brightness === 'number' || (Array.isArray(entity?.attributes.supported_color_modes) && entity.attributes.supported_color_modes.some(mode => !['onoff', 'unknown'].includes(String(mode)))))
  const compact = widget.type === 'automation'
  if (!entity) return <MissingEntity widget={widget} />
  if (widget.size === 's' && !compact) return <Pill widget={widget} icon={<Icon name={entity.attributes.icon ?? widget.type} />} name={name} state={state} on={on} missing={missing} pending={pending} disabled={!canToggle || pending} onClick={() => { void toggle() }} />
  return <Tile widget={widget} detail className={`${on ? 'is-on' : ''} ${missing ? 'is-unavailable' : ''} ${compact ? 'automation-tile' : ''}`}>
    <button className="tile-action" disabled={!canToggle || pending} aria-pressed={on} aria-label={`${name}: ${on ? 'on' : 'off'}`} aria-busy={pending} onClick={() => { void toggle() }}>
      <div className="tile-top"><span className="tile-icon"><Icon name={entity?.attributes.icon ?? widget.type} /></span><span className="state-pill">{state}</span></div>
      <h3 className="tile-name" title={name}>{name}</h3>
      {widget.size !== 's' && !compact && <p className="tile-value font-light tabular-nums">{state}</p>}
      {!entity && <p className="entity-id">{widget.entity}</p>}
    </button>
    {widget.size === 'l' && !missing && <div className="entity-extra"><span>{widget.entity}</span><span>Changed {new Date(entity.last_changed).toLocaleString([], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span></div>}
    {supportsBrightness && !missing && on && widget.size !== 's' && <Brightness key={String(brightness)} id={widget.entity!} brightness={typeof brightness === 'number' ? brightness * 100 / 255 : 100} />}
  </Tile>
})
