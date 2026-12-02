import type { Registries, States, HassEntity } from '@/ha/types'
import type { Layout, Widget, WidgetType, Section, View } from './types'

function visibleEntities(states: States, registries: Registries) {
  const entries = new Map(registries.entities.map(e => [e.entity_id, e]))
  return Object.values(states).filter(e => {
    const r = entries.get(e.entity_id)
    return !r?.entity_category && !r?.hidden_by && !r?.disabled_by
  }).sort((a, b) => a.entity_id.localeCompare(b.entity_id, 'en'))
}

export function buildRoomSection(areaId: string, states: States, registries: Registries, id = `room:${areaId}`): Section {
  const entries = new Map(registries.entities.map(e => [e.entity_id, e]))
  const devices = new Map(registries.devices.map(d => [d.id, d]))
  const visible = visibleEntities(states, registries)
  const deviceFor = (e: HassEntity) => entries.get(e.entity_id)?.device_id
  const local = visible.filter(e => {
    const r = entries.get(e.entity_id)
    return (r?.area_id ?? devices.get(r?.device_id ?? '')?.area_id) === areaId
  })
  const used = new Set<string>()
  const widgets: Widget[] = []
  const controls = local.filter(e => ['climate', 'light', 'switch'].includes(e.entity_id.split('.')[0]))
  for (const entity of controls) {
    const device = deviceFor(entity)
    // A plug exposed as light+switch shows once; switches on a climate device live in its sheet.
    if (entity.entity_id.startsWith('switch.') && device && controls.some(e => /^(light|climate)\./.test(e.entity_id) && deviceFor(e) === device)) continue
    const siblings = device ? visible.filter(e => deviceFor(e) === device) : []
    const power = siblings.find(e => e.entity_id.endsWith('_current_consumption'))
    const type = power && !entity.entity_id.startsWith('climate.') ? 'power' : entity.entity_id.split('.')[0] as WidgetType
    siblings.forEach(e => used.add(e.entity_id))
    widgets.push({ id: `${id}:${entity.entity_id}`, type, entity: entity.entity_id, entities: type === 'power' ? siblings.filter(e => /_(current_consumption|today_s_consumption|this_month_s_consumption)$/.test(e.entity_id)).map(e => e.entity_id) : undefined, size: 's', accent: 'auto' })
  }
  for (const entity of local.filter(e => e.entity_id.startsWith('sensor.') && ['power', 'energy', 'temperature', 'humidity'].includes(e.attributes.device_class ?? '') && !used.has(e.entity_id))) {
    widgets.push({ id: `${id}:${entity.entity_id}`, type: 'sensor', entity: entity.entity_id, size: 's', accent: 'auto' })
  }
  return { id, areaId, title: registries.areas.find(a => a.area_id === areaId)?.name ?? areaId, widgets }
}

export const mapView = (): View => ({ id: 'map', kind: 'map', title: 'Map', icon: 'map', sections: [], pins: [] })

export function migrateLayout(layout: Layout): Layout {
  if (layout.revision === 3) return layout
  let id = 'map'
  while (layout.views.some(v => v.id === id)) id = `pinea:${id}`
  const rooms = layout.views.filter(v => v.areaId)
  const areaForEntity = new Map(rooms.flatMap(v => v.sections.flatMap(s => s.widgets.flatMap(w => w.entity ? [[w.entity, v] as const] : []))))
  const views = layout.views.map(view => {
    if (view.id !== 'home' || view.sections.some(s => s.areaId)) return view
    const grouped = new Map<string, Section>()
    const remaining: Section[] = []
    for (const section of view.sections) {
      if (!((section.id === 'climate' && section.title === 'Climate') || (section.id === 'power' && section.title === 'Power'))) {
        remaining.push(section)
        continue
      }
      const widgets: Widget[] = []
      for (const widget of section.widgets) {
        const room = widget.entity ? areaForEntity.get(widget.entity) : undefined
        if (!room?.areaId) { widgets.push(widget); continue }
        let target = grouped.get(room.areaId)
        if (!target) {
          let sectionId = `room:${room.areaId}`
          while (view.sections.some(s => s.id === sectionId)) sectionId = `pinea:${sectionId}`
          target = { id: sectionId, title: room.title, areaId: room.areaId, widgets: [] }
          grouped.set(room.areaId, target)
        }
        target.widgets.push(widget)
      }
      if (widgets.length) remaining.push({ ...section, widgets })
    }
    return grouped.size ? { ...view, sections: [...grouped.values(), ...remaining] } : view
  })
  return { ...layout, revision: 3, views: [...views, ...(!views.some(v => v.kind === 'map') ? [{ ...mapView(), id }] : [])] }
}

export function buildDefaultLayout(states: States, registries: Registries): Layout {
  const visible = visibleEntities(states, registries)
  const rooms = registries.areas.map(area => buildRoomSection(area.area_id, states, registries)).filter(s => s.widgets.length)
  const actionEntities = visible.filter(e => /^(script|scene)\./.test(e.entity_id))
  const home: View = { id: 'home', title: 'Home', icon: 'mdi:home', sections: [
    ...rooms,
    ...(actionEntities.length ? [{ id: 'actions', title: 'Actions', widgets: actionEntities.map(e => ({ id: `action:${e.entity_id}`, type: e.entity_id.split('.')[0] as WidgetType, entity: e.entity_id, size: 's' as const, accent: 'auto' as const })) }] : []),
    ... (visible.some(e => e.entity_id.startsWith('automation.')) ? [{ id: 'automations', title: 'Automations', widgets: visible.filter(e => e.entity_id.startsWith('automation.')).map(e => ({ id: e.entity_id, type: 'automation' as const, entity: e.entity_id, size: 's' as const, accent: 'auto' as const })) }] : []),
  ] }
  const views: View[] = [home, ...rooms.map(room => {
    const controls = { ...buildRoomSection(room.areaId!, states, registries, `area:${room.areaId}:devices`), title: 'Room controls', areaId: undefined }
    const details = controls.widgets.filter(w => ['climate', 'power'].includes(w.type)).map(w => ({ ...w, id: `${w.id}:detail`, size: 'm' as const }))
    return { id: `area:${room.areaId}`, title: room.title, areaId: room.areaId, icon: registries.areas.find(a => a.area_id === room.areaId)?.icon ?? undefined, sections: [controls, ...(details.length ? [{ id: `area:${room.areaId}:details`, title: 'Room details', widgets: details }] : [])] }
  }), mapView()]
  return { version: 1, revision: 3, palette: 'frost', lite: 'auto', views }
}
