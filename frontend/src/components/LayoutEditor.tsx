import { useMemo, useRef, useState, type Dispatch, type PointerEvent } from 'react'
import { ArrowDown, ArrowUp, GripVertical, Plus, Search, Trash2 } from 'lucide-react'
import type { LayoutAction } from '@/layout/reducer'
import { widgetTypes, type Section, type View, type Widget, type WidgetType } from '@/layout/types'
import { hassStore } from '@/ha/store'
import type { Registries } from '@/ha/types'
import { buildRoomSection } from '@/layout/default'
import { accentStyles } from '@/lib/accents'
import { Icon } from '@/lib/icons'
import { Button } from './ui/button'
import { Select } from './ui/select'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet'
import { getWidgetComponent } from '@/widgets/registry'

export const newId = () => crypto.randomUUID()
export function typeForEntity(id: string): WidgetType {
  const domain = id.split('.')[0]
  if (id === 'input_boolean.holiday_mode') return 'holiday'
  if (domain === 'input_boolean') return 'toggle'
  if (['person', 'device_tracker'].includes(domain)) return 'presence'
  return widgetTypes.includes(domain as WidgetType) ? domain as WidgetType : 'sensor'
}

export function EntitySearch({ registries, selected, onSelect }: { registries: Registries; selected: string; onSelect: (id: string) => void }) {
  const [search, setSearch] = useState('')
  const groups = useMemo(() => {
    const states = hassStore.getHass().states
    const entries = new Map(registries.entities.map(e => [e.entity_id, e]))
    const devices = new Map(registries.devices.map(d => [d.id, d]))
    const groups = new Map<string, { id: string; name: string }[]>()
    const query = search.trim().toLowerCase()
    for (const entity of Object.values(states)) {
      const name = entity.attributes.friendly_name ?? entity.entity_id
      if (!`${name} ${entity.entity_id}`.toLowerCase().includes(query)) continue
      const entry = entries.get(entity.entity_id)
      const areaId = entry?.area_id ?? devices.get(entry?.device_id ?? '')?.area_id
      const area = registries.areas.find(a => a.area_id === areaId)?.name ?? 'Other entities'
      const rows = groups.get(area) ?? []
      rows.push({ id: entity.entity_id, name })
      groups.set(area, rows)
    }
    return [...groups].sort(([a], [b]) => a.localeCompare(b)).map(([area, rows]) => [area, rows.sort((a, b) => a.name.localeCompare(b.name))] as const)
  }, [registries, search])
  return <><label className="search-field"><Search className="size-5" /><input autoFocus aria-label="Search entities" placeholder="Search name or entity ID" value={search} onChange={event => setSearch(event.target.value)} /></label><div className="entity-search-results">{groups.map(([area, rows]) => <section key={area}><h3>{area}</h3>{rows.map(row => <button key={row.id} aria-pressed={row.id === selected} onClick={() => { onSelect(row.id) }}><Icon name={typeForEntity(row.id)} /><span><strong>{row.name}</strong><small>{row.id}</small></span></button>)}</section>)}{!groups.length && <p className="text-muted-foreground">No matching entities.</p>}</div></>
}

function AddWidget({ view, section, registries, dispatch }: { view: string; section: string; registries: Registries; dispatch: Dispatch<LayoutAction> }) {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState('')
  const [type, setType] = useState<WidgetType>('sensor')
  const [sparkline, setSparkline] = useState(false)
  const add = () => {
    const entities = type === 'holiday' ? ['input_datetime.holiday_start', 'input_datetime.holiday_end', 'input_datetime.holiday_return'].filter(id => id in hassStore.getHass().states) : type === 'energy-summary' ? Object.keys(hassStore.getHass().states).filter(id => /_(today_s_consumption|this_month_s_consumption)$/.test(id)) : undefined
    dispatch({ type: 'widget/add', view, section, widget: { id: newId(), type, entity: selected, entities, options: type === 'sensor' ? { sparkline } : undefined, size: ['holiday', 'energy-summary', 'weather'].includes(type) || sparkline ? 'm' : 's', accent: 'auto' } })
    setOpen(false)
  }
  return <Sheet open={open} onOpenChange={next => { setOpen(next); if (next) { setSelected(''); setSparkline(false) } }}><Button variant="secondary" onClick={() => setOpen(true)}><Plus className="size-4" />Add widget</Button><SheetContent side="bottom" className="settings-sheet add-widget-sheet"><SheetHeader><SheetTitle>Add a widget</SheetTitle><SheetDescription>Choose an entity from your home, then its widget style.</SheetDescription></SheetHeader><div className="settings-body"><EntitySearch registries={registries} selected={selected} onSelect={id => { setSelected(id); setType(typeForEntity(id)) }} /><label className="control-row"><span>Widget type</span><Select aria-label="Widget type" value={type} onChange={event => setType(event.target.value as WidgetType)}>{widgetTypes.map(type => <option key={type} value={type}>{type.replaceAll('-', ' ')}</option>)}</Select></label>{type === 'sensor' && <label className="control-row"><span>Show 24-hour trend</span><input type="checkbox" aria-label="Show 24-hour trend" checked={sparkline} onChange={event => setSparkline(event.target.checked)} /></label>}<Button disabled={!selected} onClick={add}>Add widget</Button></div></SheetContent></Sheet>
}

function WidgetToolbar({ widget, index, length, view, section, dispatch, onDrag }: { widget: Widget; index: number; length: number; view: string; section: string; dispatch: Dispatch<LayoutAction>; onDrag: (event: PointerEvent<HTMLButtonElement>) => void }) {
  const target = { view, section, id: widget.id }
  return <div className="widget-toolbar" aria-label={`Edit ${widget.title ?? widget.entity ?? widget.type}`}><div className="toolbar-row"><Button variant="ghost" size="icon" className="drag-handle" aria-label="Drag to reorder widget" onPointerDown={onDrag}><GripVertical className="size-4" /></Button><div className="size-controls">{(['s', 'm', 'l'] as const).map(size => <button key={size} aria-label={`Size ${size.toUpperCase()}`} aria-pressed={widget.size === size} onClick={() => dispatch({ type: 'widget/update', ...target, patch: { size } })}>{size.toUpperCase()}</button>)}</div></div><div className="accent-controls" aria-label="Widget accent">{(['auto', 'blue', 'green', 'yellow', 'amber', 'red'] as const).map(accent => <button key={accent} aria-label={`Accent ${accent}`} title={accent} aria-pressed={widget.accent === accent} style={accentStyles[accent]} onClick={() => dispatch({ type: 'widget/update', ...target, patch: { accent } })}><span className={accent === 'auto' ? 'accent-auto' : ''} /></button>)}</div><div className="toolbar-row"><Button variant="ghost" size="icon" aria-label="Move widget up" disabled={index === 0} onClick={() => dispatch({ type: 'widget/move', ...target, to: index - 1 })}><ArrowUp className="size-4" /></Button><Button variant="ghost" size="icon" aria-label="Move widget down" disabled={index === length - 1} onClick={() => dispatch({ type: 'widget/move', ...target, to: index + 1 })}><ArrowDown className="size-4" /></Button><Button variant="ghost" size="icon" aria-label="Remove widget" onClick={() => dispatch({ type: 'widget/remove', ...target })}><Trash2 className="size-4" /></Button></div></div>
}

export function SectionGrid({ section, view, editing, registries, dispatch, navigate, index = 0, length = 1 }: { section: Section; view: string; editing: boolean; registries: Registries; dispatch: Dispatch<LayoutAction>; navigate?: (areaId: string) => void; index?: number; length?: number }) {
  const grid = useRef<HTMLDivElement>(null)
  const drag = useRef<{ id: string; x: number; y: number; cx: number; cy: number; index: number; rects: { x: number; y: number }[]; to: number }>(undefined)
  const [offset, setOffset] = useState<{ id: string; x: number; y: number; to: number }>()
  const start = (event: PointerEvent<HTMLButtonElement>, widget: Widget, index: number) => {
    if (event.button !== 0) return
    event.preventDefault()
    const rects = [...grid.current!.children].map(node => { const r = node.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 } })
    drag.current = { id: widget.id, x: event.clientX, y: event.clientY, cx: rects[index].x, cy: rects[index].y, rects, to: index, index }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  const finish = (commit: boolean) => {
    const current = drag.current
    drag.current = undefined
    setOffset(undefined)
    if (commit && current && current.to !== current.index) dispatch({ type: 'widget/move', view, section: section.id, id: current.id, to: current.to })
  }
  const content = <div ref={grid} className={`widget-grid ${section.widgets.every(w => w.type === 'automation') && section.widgets.length ? 'automation-list' : ''}`}
    onPointerMove={event => {
      const current = drag.current
      if (!current) return
      const x = event.clientX - current.x, y = event.clientY - current.y
      const distances = current.rects.map(r => Math.hypot(current.cx + x - r.x, current.cy + y - r.y))
      current.to = distances.indexOf(Math.min(...distances))
      setOffset({ id: current.id, x, y, to: current.to })
    }} onPointerUp={() => finish(true)} onPointerCancel={() => finish(false)} onLostPointerCapture={() => { if (drag.current) finish(false) }}>
    {section.widgets.map((widget, index) => {
      const Component = getWidgetComponent(widget.type)
      return <div key={widget.id} className={`widget-slot size-${widget.size} type-${widget.type} ${offset?.id === widget.id ? 'is-dragging' : ''} ${offset?.to === index && offset.id !== widget.id ? 'drop-target' : ''}`} style={offset?.id === widget.id ? { transform: `translate(${offset.x}px, ${offset.y}px)` } : undefined}>
        {editing && <WidgetToolbar widget={widget} index={index} length={section.widgets.length} view={view} section={section.id} dispatch={dispatch} onDrag={event => start(event, widget, index)} />}
        <div className="widget-content" inert={editing}><Component widget={widget} /></div>
      </div>
    })}
  </div>
  const heading = editing ? <div className="section-editor"><input key={section.title} aria-label="Section name" defaultValue={section.title} onBlur={event => dispatch({ type: 'section/rename', view, id: section.id, title: event.target.value })} onKeyDown={event => { if (event.key === 'Enter') event.currentTarget.blur() }} /><Button variant="ghost" size="icon" aria-label="Move section up" disabled={index === 0} onClick={() => dispatch({ type: 'section/move', view, id: section.id, to: index - 1 })}><ArrowUp className="size-4" /></Button><Button variant="ghost" size="icon" aria-label="Move section down" disabled={index === length - 1} onClick={() => dispatch({ type: 'section/move', view, id: section.id, to: index + 1 })}><ArrowDown className="size-4" /></Button><AddWidget view={view} section={section.id} registries={registries} dispatch={dispatch} /><Button variant="ghost" size="icon" aria-label={`Delete section ${section.title}`} onClick={() => dispatch({ type: 'section/remove', view, id: section.id })}><Trash2 className="size-4" /></Button></div> : <h2>{section.areaId && navigate ? <button className="room-heading" onClick={() => navigate(section.areaId!)}>{section.title}<span aria-hidden>›</span></button> : section.title}</h2>
  const className = `dashboard-section ${section.areaId ? 'room-section' : 'full-width-section'}`
  return section.id === 'automations' && !editing ? <details className={className}><summary><h2>{section.title}</h2><span className="text-muted-foreground">{section.widgets.length} automations</span></summary>{content}</details> : <section className={className}>{heading}{content}</section>
}

export function ViewEditor({ view, views, dispatch, select, registries }: { view: View; views: View[]; registries?: Registries; dispatch: Dispatch<LayoutAction>; select: (id: string) => void }) {
  const [area, setArea] = useState('')
  const index = views.findIndex(v => v.id === view.id)
  return <div className="view-editor"><label className="input-label"><span>View name</span><input aria-label="View name" key={`${view.id}:${view.title}`} defaultValue={view.title} onBlur={event => dispatch({ type: 'view/rename', id: view.id, title: event.target.value })} onKeyDown={event => { if (event.key === 'Enter') event.currentTarget.blur() }} /></label><div className="editor-actions"><Button variant="secondary" size="icon" aria-label="Move view up" disabled={index === 0} onClick={() => dispatch({ type: 'view/move', id: view.id, to: index - 1 })}><ArrowUp className="size-4" /></Button><Button variant="secondary" size="icon" aria-label="Move view down" disabled={index === views.length - 1} onClick={() => dispatch({ type: 'view/move', id: view.id, to: index + 1 })}><ArrowDown className="size-4" /></Button><Button variant="secondary" size="icon" aria-label="Delete view" disabled={views.length === 1} onClick={() => dispatch({ type: 'view/remove', id: view.id })}><Trash2 className="size-4" /></Button><Button variant="secondary" onClick={() => { const id = newId(); dispatch({ type: 'view/add', view: { id, title: 'New view', icon: 'mdi:home', sections: [] } }); select(id) }}><Plus className="size-4" />Add view</Button><Button variant="secondary" onClick={() => dispatch({ type: 'section/add', view: view.id, section: { id: newId(), title: 'New section', widgets: [] } })}><Plus className="size-4" />Add section</Button></div>{registries && view.kind !== 'map' && <div className="editor-actions"><Select aria-label="Room section area" value={area} onChange={event => setArea(event.target.value)}><option value="">Choose a room</option>{registries.areas.map(a => <option key={a.area_id} value={a.area_id}>{a.name}</option>)}</Select><Button variant="secondary" disabled={!area} onClick={() => dispatch({ type: 'section/add', view: view.id, section: buildRoomSection(area, hassStore.getHass().states, registries, newId()) })}>Add room section</Button></div>}</div>
}
