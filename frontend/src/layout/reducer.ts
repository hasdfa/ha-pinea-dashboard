import type { Layout, MapPin, Section, View, Widget } from './types'

export type LayoutAction =
  | { type: 'widget/update'; view: string; section: string; id: string; patch: Partial<Pick<Widget, 'size' | 'accent' | 'title' | 'type' | 'options'>> }
  | { type: 'widget/add'; view: string; section: string; widget: Widget }
  | { type: 'widget/remove'; view: string; section: string; id: string }
  | { type: 'widget/move'; view: string; section: string; id: string; to: number }
  | { type: 'pin/add'; view: string; pin: MapPin }
  | { type: 'pin/move'; view: string; id: string; x: number; y: number }
  | { type: 'pin/remove'; view: string; id: string }
  | { type: 'floorplan'; version: number }
  | { type: 'section/move'; view: string; id: string; to: number }
  | { type: 'section/add'; view: string; section: Section }
  | { type: 'section/rename'; view: string; id: string; title: string }
  | { type: 'section/remove'; view: string; id: string }
  | { type: 'view/add'; view: View }
  | { type: 'view/rename'; id: string; title: string }
  | { type: 'view/remove'; id: string }
  | { type: 'view/move'; id: string; to: number }
  | { type: 'settings'; patch: Partial<Pick<Layout, 'palette' | 'lite'>> }
  | { type: 'reset'; layout: Layout }

function move<T extends { id: string }>(items: T[], id: string, to: number): T[] {
  const from = items.findIndex(item => item.id === id)
  if (from < 0 || !Number.isInteger(to)) return items
  const index = Math.max(0, Math.min(items.length - 1, to))
  if (from === index) return items
  const next = [...items]
  next.splice(index, 0, ...next.splice(from, 1))
  return next
}

export function layoutReducer(layout: Layout, action: LayoutAction): Layout {
  if (action.type === 'floorplan') return { ...layout, floorplanVersion: action.version }
  if (action.type === 'reset') return action.layout
  if (action.type === 'settings') return { ...layout, ...action.patch }
  if (action.type === 'view/add') return layout.views.some(v => v.id === action.view.id || (v.kind === 'map' && action.view.kind === 'map')) ? layout : { ...layout, views: [...layout.views, action.view] }
  if (action.type === 'view/move') return { ...layout, views: move(layout.views, action.id, action.to) }
  if (action.type === 'view/remove') return layout.views.length < 2 ? layout : { ...layout, views: layout.views.filter(v => v.id !== action.id) }
  if (action.type === 'view/rename') return { ...layout, views: layout.views.map(v => v.id === action.id && action.title.trim() ? { ...v, title: action.title.trim() } : v) }
  return { ...layout, views: layout.views.map(view => {
    if (view.id !== action.view) return view
    if (action.type === 'pin/add') return { ...view, pins: (view.pins ?? []).some(p => p.id === action.pin.id) ? view.pins : [...(view.pins ?? []), { ...action.pin, x: clamp(action.pin.x), y: clamp(action.pin.y) }] }
    if (action.type === 'pin/move') return { ...view, pins: (view.pins ?? []).map(p => p.id === action.id ? { ...p, x: clamp(action.x), y: clamp(action.y) } : p) }
    if (action.type === 'pin/remove') return { ...view, pins: (view.pins ?? []).filter(p => p.id !== action.id) }
    if (action.type === 'section/move') return { ...view, sections: move(view.sections, action.id, action.to) }
    if (action.type === 'section/add') return view.sections.some(s => s.id === action.section.id) ? view : { ...view, sections: [...view.sections, action.section] }
    if (action.type === 'section/remove') return { ...view, sections: view.sections.filter(s => s.id !== action.id) }
    if (action.type === 'section/rename') return { ...view, sections: view.sections.map(s => s.id === action.id && action.title.trim() ? { ...s, title: action.title.trim() } : s) }
    return { ...view, sections: view.sections.map(section => {
      if (section.id !== action.section) return section
      let widgets = section.widgets
      if (action.type === 'widget/add' && !widgets.some(w => w.id === action.widget.id)) widgets = [...widgets, action.widget]
      if (action.type === 'widget/remove') widgets = widgets.filter(w => w.id !== action.id)
      if (action.type === 'widget/move') widgets = move(widgets, action.id, action.to)
      if (action.type === 'widget/update') widgets = widgets.map(w => w.id === action.id ? { ...w, ...action.patch } : w)
      return widgets === section.widgets ? section : { ...section, widgets }
    }) }
  }) }
}

const clamp = (n: number) => Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 50
