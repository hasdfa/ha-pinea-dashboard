import { memo, useEffect, useRef, useState, type Dispatch, type PointerEvent } from 'react'
import { Map, Minus, Plus, Trash2, Upload } from 'lucide-react'
import type { LayoutAction } from '@/layout/reducer'
import type { MapPin, View } from '@/layout/types'
import type { Registries } from '@/ha/types'
import { getFloorplan, uploadFloorplan } from '@/ha/floorplan'
import { useEntity } from '@/ha/store'
import { useOptimisticToggle } from '@/ha/use-optimistic-toggle'
import { Icon } from '@/lib/icons'
import { notify } from '@/lib/notifications'
import { ClimateSheet } from '@/widgets/Climate'
import { Detail, entityName, format, humanize, relatedIds, unavailable } from '@/widgets/shared'
import { Button } from './ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from './ui/sheet'
import { EntitySearch, newId } from './LayoutEditor'

const Pin = memo(function Pin({ pin, view, editing, dispatch }: { pin: MapPin; view: string; editing: boolean; dispatch: Dispatch<LayoutAction> }) {
  const { entity, on, pending, canToggle, toggle } = useOptimisticToggle(pin.entity)
  const [open, setOpen] = useState(false)
  const drag = useRef<{ x: number; y: number; width: number; height: number; dx: number; dy: number }>(undefined)
  const moved = useRef(false)
  const climate = pin.entity.startsWith('climate.')
  const powerId = relatedIds(pin.entity).find(id => id.endsWith('_current_consumption'))
  const power = useEntity(powerId ?? '')
  const missing = unavailable(entity)
  const active = climate ? !missing && entity?.state !== 'off' : on
  const status = missing ? 'Unavailable' : climate ? `${format(entity?.attributes.temperature ?? entity?.attributes.current_temperature)}° · ${humanize(entity!.state)}` : powerId ? `${unavailable(power) ? '—' : format(power?.state)} W · ${on ? 'On' : 'Off'}` : canToggle ? on ? 'On' : 'Off' : `${entity?.state} ${entity?.attributes.unit_of_measurement ?? ''}`
  const finish = (event: PointerEvent<HTMLButtonElement>, commit: boolean) => {
    const current = drag.current
    drag.current = undefined
    if (!current) return
    if (commit && moved.current) dispatch({ type: 'pin/move', view, id: pin.id, x: pin.x + current.dx / current.width * 100, y: pin.y + current.dy / current.height * 100 })
    const wrapper = event.currentTarget.parentElement!
    wrapper.style.transform = ''
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
  }
  return <><div className={`map-pin ${active ? 'is-on' : ''} ${missing ? 'is-unavailable' : ''}`} style={{ left: `${pin.x}%`, top: `${pin.y}%` }}>
    <button className="map-pin-pill" aria-label={`${entityName(entity)}: ${status}`} aria-busy={pending} aria-pressed={canToggle ? on : undefined} style={{ touchAction: editing ? 'none' : 'manipulation' }} onClick={() => {
      if (editing || moved.current) return
      if (climate || !canToggle) setOpen(true)
      else void toggle()
    }} onPointerDown={event => {
      moved.current = false
      if (!editing || event.button !== 0) return
      const rect = event.currentTarget.parentElement!.parentElement!.getBoundingClientRect()
      drag.current = { x: event.clientX, y: event.clientY, width: rect.width, height: rect.height, dx: 0, dy: 0 }
      event.currentTarget.setPointerCapture(event.pointerId)
    }} onPointerMove={event => {
      const current = drag.current
      if (!current) return
      current.dx = Math.max(-pin.x / 100 * current.width, Math.min((100 - pin.x) / 100 * current.width, event.clientX - current.x))
      current.dy = Math.max(-pin.y / 100 * current.height, Math.min((100 - pin.y) / 100 * current.height, event.clientY - current.y))
      moved.current ||= Math.hypot(current.dx, current.dy) > 3
      event.currentTarget.parentElement!.style.transform = `translate(${current.dx}px, ${current.dy}px)`
    }} onPointerUp={event => finish(event, true)} onPointerCancel={event => finish(event, false)} onLostPointerCapture={event => finish(event, false)} onKeyDown={event => {
      if (!editing || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return
      event.preventDefault()
      dispatch({ type: 'pin/move', view, id: pin.id, x: pin.x + (event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0), y: pin.y + (event.key === 'ArrowUp' ? -1 : event.key === 'ArrowDown' ? 1 : 0) })
    }}><Icon name={entity?.attributes.icon ?? pin.entity.split('.')[0]} /><span>{entityName(entity)}<small>{status}</small></span></button>
    <span className="map-pin-stem" /><span className="map-pin-dot" />
    {editing && <Button className="pin-remove" variant="secondary" size="icon" aria-label={`Remove pin ${entityName(entity)}`} onClick={() => dispatch({ type: 'pin/remove', view, id: pin.id })}><Trash2 className="size-4" /></Button>}
  </div>{climate ? <ClimateSheet id={pin.entity} open={open} onOpenChange={setOpen} /> : <Sheet open={open} onOpenChange={setOpen}><SheetContent side="bottom" className="settings-sheet"><Detail id={pin.entity} /></SheetContent></Sheet>}</>
})

export function MapView({ view, version, editing, admin, registries, dispatch }: { view: View; version?: number; editing: boolean; admin: boolean; registries: Registries; dispatch: Dispatch<LayoutAction> }) {
  const [image, setImage] = useState<string>()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [aspect, setAspect] = useState(4 / 3)
  const [zoom, setZoom] = useState(1)
  const [uploading, setUploading] = useState(false)
  const [adding, setAdding] = useState(false)
  const [selected, setSelected] = useState('')
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    let active = true
    void getFloorplan(version).then(url => { if (active) { setImage(url); setError(''); setLoading(false) } }).catch((reason: unknown) => { if (active) { setError(reason instanceof Error ? reason.message : 'Could not load floor plan'); setLoading(false) } })
    return () => { active = false }
  }, [version, attempt])
  const upload = <><input ref={input} type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" aria-label="Floor plan image" hidden onChange={event => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setUploading(true)
    void uploadFloorplan(file).then(version => dispatch({ type: 'floorplan', version })).catch((reason: unknown) => notify(reason instanceof Error ? reason.message : 'Upload failed')).finally(() => setUploading(false))
  }} /><Button variant="secondary" disabled={uploading} onClick={() => input.current?.click()}><Upload className="size-4" />{uploading ? 'Uploading…' : 'Upload floor plan'}</Button></>
  return <section className="floorplan-view" aria-label="Floor plan">
    {editing && <div className="editor-actions">{image && upload}<Button variant="secondary" disabled={!image} onClick={() => { setSelected(''); setAdding(true) }}><Plus className="size-4" />Add pin</Button><span className="settings-note">Drag pins or use arrow keys to position them.</span></div>}
    {error ? <div className="map-empty"><p role="alert">{error}</p><Button onClick={() => setAttempt(n => n + 1)}>Try again</Button></div> : !image ? <div className="map-empty"><Map className="size-12 text-primary" /><h2>{loading ? 'Loading floor plan…' : 'Your home, at a glance'}</h2><p>{loading ? 'Opening your map.' : 'Add a floor plan, then place controls where they belong.'}</p>{!loading && admin && editing && upload}{!loading && admin && !editing && <p>Open Edit dashboard to upload a floor plan.</p>}{!loading && !admin && <p>Ask an administrator to add your floor plan.</p>}</div> : <>
      <div className="map-zoom"><Button variant="secondary" size="icon" aria-label="Zoom out" disabled={zoom <= 1} onClick={() => setZoom(z => Math.max(1, z - .25))}><Minus /></Button><span>{Math.round(zoom * 100)}%</span><Button variant="secondary" size="icon" aria-label="Zoom in" disabled={zoom >= 3} onClick={() => setZoom(z => Math.min(3, z + .25))}><Plus /></Button></div>
      <div className="map-scroll"><div className="map-extent" style={{ width: `${zoom * 100}%`, aspectRatio: aspect }}><div className="map-plane" style={{ width: `${100 / zoom}%`, transform: `scale(${zoom})` }}><img src={image} alt="Home floor plan" draggable={false} onLoad={event => { const image = event.currentTarget; if (image.naturalHeight) setAspect(image.naturalWidth / image.naturalHeight) }} />{view.pins?.map(pin => <Pin key={pin.id} pin={pin} view={view.id} editing={editing} dispatch={dispatch} />)}</div></div></div>
    </>}
    <Sheet open={adding} onOpenChange={setAdding}><SheetContent side="bottom" className="settings-sheet"><SheetHeader><SheetTitle>Add a pin</SheetTitle><SheetDescription>Choose an entity, then drag the pin into place.</SheetDescription></SheetHeader><div className="settings-body"><EntitySearch registries={registries} selected={selected} onSelect={setSelected} /><Button disabled={!selected} onClick={() => { dispatch({ type: 'pin/add', view: view.id, pin: { id: newId(), entity: selected, x: 50, y: 50 } }); setAdding(false) }}>Add pin</Button></div></SheetContent></Sheet>
  </section>
}
