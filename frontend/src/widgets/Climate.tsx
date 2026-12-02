import { Pill } from './Pill'
import { memo, useEffect, useRef, useState, type PointerEvent } from 'react'
import { Droplet, Fan, Flame, Minus, Plus, Power, Snowflake, Thermometer } from 'lucide-react'
import { useEntities, useEntity } from '@/ha/store'
import { callService } from '@/ha/client'
import { notify } from '@/lib/notifications'
import { accentStyles } from '@/lib/accents'
import type { Accent, Widget } from '@/layout/types'
import type { HassEntity } from '@/ha/types'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Select } from '@/components/ui/select'
import { RelatedSwitch } from './EntityTile'
import { countRender, MissingEntity, entityName, format, humanize, number, relatedIds, strings, Tile, unavailable } from './shared'

const lastModes = new Map<string, string>()
const modeAccents: Partial<Record<string, Accent>> = { heat: 'amber', cool: 'blue', dry: 'green', fan_only: 'green' }
const modeIcons = { heat: Flame, cool: Snowflake, dry: Droplet, fan_only: Fan, heat_cool: Thermometer, off: Power }
export function ModeIcon({ mode }: { mode: string }) {
  const Component = modeIcons[mode as keyof typeof modeIcons] ?? Thermometer
  return <Component aria-hidden className="size-4" strokeWidth={1.6} />
}

export function snapTemperature(value: number, min: number, max: number, step: number) {
  return Number(Math.max(min, Math.min(max, min + Math.round((value - min) / step) * step)).toFixed(3))
}

export function dialValue(x: number, y: number, min: number, max: number) {
  const angle = Math.atan2(x, -y) * 180 / Math.PI
  // Clamp the missing bottom quarter to the nearest end of the dial.
  const clamped = Math.max(-135, Math.min(135, angle))
  return min + (clamped + 135) / 270 * (max - min)
}

function Dial({ value, min, max, step, disabled, onChange }: { value: number; min: number; max: number; step: number; disabled: boolean; onChange: (value: number) => void }) {
  const active = useRef(false)
  const r = 82
  const point = (angle: number) => ({ x: 110 + r * Math.sin(angle * Math.PI / 180), y: 110 - r * Math.cos(angle * Math.PI / 180) })
  const start = point(-135), end = point(135)
  const arc = `M${start.x} ${start.y} A${r} ${r} 0 1 1 ${end.x} ${end.y}`
  const fraction = Math.max(0, Math.min(1, (value - min) / (max - min)))
  const thumb = point(-135 + fraction * 270)
  const update = (event: PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    onChange(snapTemperature(dialValue((event.clientX - rect.left) / rect.width * 220 - 110, (event.clientY - rect.top) / rect.height * 220 - 110, min, max), min, max, step))
  }
  return <div className="climate-dial"><svg viewBox="0 0 220 220" role="slider" tabIndex={disabled ? -1 : 0} aria-label="Target temperature" aria-valuemin={min} aria-valuemax={max} aria-valuenow={value} aria-valuetext={`${value} degrees`} aria-disabled={disabled}
    onPointerDown={event => { if (disabled || event.button !== 0) return; active.current = true; event.currentTarget.setPointerCapture(event.pointerId); update(event) }}
    onPointerMove={event => { if (active.current) update(event) }}
    onPointerUp={event => { active.current = false; if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId) }}
    onPointerCancel={() => { active.current = false }} onLostPointerCapture={() => { active.current = false }}
    onKeyDown={event => { if (disabled) return; if (['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft', 'Home', 'End'].includes(event.key)) { event.preventDefault(); onChange(event.key === 'Home' ? min : event.key === 'End' ? max : snapTemperature(value + (['ArrowUp', 'ArrowRight'].includes(event.key) ? step : -step), min, max, step)) } }}>
    <path d={arc} fill="none" stroke="var(--track)" strokeWidth="13" strokeLinecap="round" />
    {fraction > 0 && <path d={arc} fill="none" stroke="var(--primary)" strokeWidth="13" strokeLinecap="round" pathLength="1" strokeDasharray={`${fraction} 1`} />}
    <circle cx={thumb.x} cy={thumb.y} r="11" fill="var(--foreground)" stroke="var(--primary)" strokeWidth="4" />
  </svg><div className="dial-label" aria-hidden><span>{format(value)}<small>°</small></span><p>Target temperature</p></div><div className="dial-limits"><span>{min}°</span><span>{max}°</span></div></div>
}

function useTemperature(entity: HassEntity | undefined) {
  const a = entity?.attributes ?? {}
  const source = number(a.temperature, 22)
  const min = number(a.min_temp, 16), max = number(a.max_temp, 30), step = Math.max(.1, number(a.target_temp_step, .5))
  const [pending, setPending] = useState<{ source: number; value: number }>()
  const value = pending?.source === source ? pending.value : source
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const revision = useRef(0)
  const disabled = unavailable(entity)
  useEffect(() => () => { clearTimeout(timer.current); revision.current++ }, [])
  const change = (next: number) => {
    const target = snapTemperature(next, min, max, step)
    const current = ++revision.current
    setPending({ source, value: target })
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      void callService('climate', 'set_temperature', { temperature: target }, { entity_id: entity?.entity_id }).catch(() => {
        if (revision.current === current) setPending(undefined)
        notify('Could not change the temperature. Try again.')
      })
    }, 500)
  }
  return { value, min, max, step, disabled, change }
}

function Temperature({ control }: { control: ReturnType<typeof useTemperature> }) {
  const { value, min, max, step, disabled, change } = control
  return <><Dial value={value} min={min} max={max} step={step} disabled={disabled} onChange={change} /><div className="temperature-buttons"><Button variant="secondary" size="icon" aria-label={`Decrease temperature by ${step}`} disabled={disabled || value <= min} onClick={() => change(value - step)}><Minus /></Button><span className="text-sm text-muted-foreground">{step}° steps</span><Button variant="secondary" size="icon" aria-label={`Increase temperature by ${step}`} disabled={disabled || value >= max} onClick={() => change(value + step)}><Plus /></Button></div></>
}

function ClimateControls({ id, temperature }: { id: string; temperature: ReturnType<typeof useTemperature> }) {
  const entity = useEntity(id)
  const related = relatedIds(id)
  const powerId = related.find(id => id.startsWith('sensor.') && id.endsWith('_ac_energy_current'))
  const power = useEntity(powerId ?? '')
  const a = entity?.attributes ?? {}
  const disabled = unavailable(entity)
  const send = (service: string, key: string, value: string) => {
    void callService('climate', service, { [key]: value }, { entity_id: id }).catch(() => notify('Could not update climate controls. Try again.'))
  }
  return <><SheetHeader><SheetTitle>{entityName(entity)}</SheetTitle><SheetDescription>{disabled ? 'Unavailable' : `Room ${format(a.current_temperature)}° · ${humanize(entity!.state)}`}</SheetDescription></SheetHeader><div className="climate-controls">
    {entity && <Temperature control={temperature} />}
    <fieldset disabled={disabled}><legend>Mode</legend><ToggleGroup aria-label="HVAC mode" value={[entity?.state ?? 'off']} onValueChange={values => { if (values[0]) send('set_hvac_mode', 'hvac_mode', values[0]) }}>{strings(a.hvac_modes).map(mode => <ToggleGroupItem key={mode} value={mode}><ModeIcon mode={mode} />{humanize(mode)}</ToggleGroupItem>)}</ToggleGroup></fieldset>
    {(['fan', 'swing', 'swing_horizontal'] as const).map(key => {
      const modes = strings(a[`${key}_modes`])
      return modes.length ? <label className="control-row" key={key}><span>{key === 'fan' ? 'Fan speed' : key === 'swing' ? 'Vertical swing' : 'Horizontal swing'}</span><Select aria-label={key === 'fan' ? 'Fan speed' : key === 'swing' ? 'Vertical swing' : 'Horizontal swing'} disabled={disabled} value={String(a[`${key}_mode`] ?? '')} onChange={event => send(`set_${key}_mode`, `${key}_mode`, event.target.value)}>{modes.map(mode => <option key={mode} value={mode}>{humanize(mode)}</option>)}</Select></label> : null
    })}
    {related.filter(id => id.startsWith('switch.')).map(id => <RelatedSwitch id={id} key={id} />)}
    {powerId && <p className="live-power">Live power <span>{unavailable(power) ? 'Unavailable' : `${format(power?.state)} W`}</span></p>}
  </div></>
}

export const Climate = memo(function Climate({ widget }: { widget: Widget }) {
  const entity = useEntity(widget.entity ?? '')
  const temperature = useTemperature(entity)
  const ids = relatedIds(widget.entity ?? '')
  const readings = useEntities(widget.size === 'l' ? ids.filter(id => id.endsWith('_ac_energy_current')) : [])
  const [open, setOpen] = useState(false)
  const [optimistic, setOptimistic] = useState<{ source: typeof entity; mode: string }>()
  const [busy, setBusy] = useState(false)
  countRender(widget.id)
  const name = entityName(entity, widget)
  const mode = optimistic && optimistic.source === entity ? optimistic.mode : entity?.state ?? 'off'
  const disabled = unavailable(entity)
  useEffect(() => { if (entity && !unavailable(entity) && entity.state !== 'off') lastModes.set(entity.entity_id, entity.state) }, [entity])
  const toggle = async () => {
    if (busy || disabled) return
    const modes = strings(entity?.attributes.hvac_modes)
    const remembered = lastModes.get(widget.entity!) ?? 'cool'
    const next = mode === 'off' ? modes.includes(remembered) ? remembered : modes.find(m => m !== 'off') ?? 'cool' : 'off'
    if (mode !== 'off') lastModes.set(widget.entity!, mode)
    setBusy(true)
    setOptimistic({ source: entity, mode: next })
    try { await callService('climate', 'set_hvac_mode', { hvac_mode: next }, { entity_id: widget.entity }) }
    catch { setOptimistic(undefined); notify(`Could not update ${name}. Try again.`) }
    finally { setBusy(false) }
  }
  if (!entity) return <MissingEntity widget={widget} />
  const accent = widget.accent === 'auto' ? modeAccents[mode] ?? 'auto' : widget.accent
  const reading = mode === 'off' ? entity.attributes.current_temperature : entity.attributes.temperature ?? entity.attributes.current_temperature
  const targetLabel = reading === undefined || reading === null ? '—' : format(reading)
  if (widget.size === 's') return <><Pill widget={widget} className="climate-tile" accent={accent} name={name} icon={<span className="tabular-nums">{disabled ? '—' : targetLabel}°</span>} state={disabled ? 'Unavailable' : mode === 'off' ? 'Off' : `${humanize(mode)} · ${targetLabel}°`} on={!disabled && mode !== 'off'} missing={disabled} onClick={() => setOpen(true)} /><Sheet open={open} onOpenChange={setOpen}><SheetContent side="bottom" className="settings-sheet" style={accentStyles[accent]}>{open && <ClimateControls id={widget.entity ?? ''} temperature={temperature} />}</SheetContent></Sheet></>
  return <><Tile widget={widget} detail accent={accent} className={`climate-tile ${mode === 'off' ? 'is-off' : 'is-on'} ${disabled ? 'is-unavailable' : ''}`}>
    <button className="tile-action" aria-label={`Open ${name} climate controls`} onClick={() => setOpen(true)}>
      <div className="tile-top"><span className="tile-icon">{mode === 'off' ? <Thermometer aria-hidden className="size-4" strokeWidth={1.6} /> : <ModeIcon mode={mode} />}</span><span className="state-pill">{disabled ? 'Unavailable' : humanize(mode)}</span></div>
      <h3 className="tile-name" title={name}>{name}</h3>
      <div className="tile-value font-light tabular-nums">{disabled ? '—' : format(entity?.attributes.current_temperature)}<small>°C</small></div>
      {mode !== 'off' && !disabled && <p className="target-temperature">→ {format(entity?.attributes.temperature)}° <span>target</span></p>}
      {widget.size === 'l' && <div className="climate-secondary"><span>Fan · {humanize(String(entity?.attributes.fan_mode ?? 'Auto'))}</span>{readings.map(e => <span key={e?.entity_id}>{unavailable(e) ? 'Unavailable' : `${format(e?.state)} W`}</span>)}</div>}
    </button>
    <button className="climate-power" disabled={disabled || busy} aria-label={`${mode === 'off' ? 'Turn on' : 'Turn off'} ${name}`} aria-pressed={mode !== 'off'} onClick={() => { void toggle() }}><Power className="size-5" /></button>
  </Tile><Sheet open={open} onOpenChange={setOpen}><SheetContent side="bottom" className="settings-sheet" style={accentStyles[accent]}>{open && <ClimateControls id={widget.entity ?? ''} temperature={temperature} />}</SheetContent></Sheet></>
})

export function ClimateSheet({ id, open, onOpenChange }: { id: string; open: boolean; onOpenChange: (open: boolean) => void }) {
  const entity = useEntity(id)
  const temperature = useTemperature(entity)
  return <Sheet open={open} onOpenChange={onOpenChange}><SheetContent side="bottom" className="settings-sheet">{open && <ClimateControls id={id} temperature={temperature} />}</SheetContent></Sheet>
}
