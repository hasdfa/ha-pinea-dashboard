import type { Registries, States, HassEntity } from '@/ha/types'
import type { Layout, Widget, WidgetType, Section } from './types'

export function buildDefaultLayout(states: States, registries: Registries): Layout {
  const entries = new Map(registries.entities.map(e => [e.entity_id, e]))
  const devices = new Map(registries.devices.map(d => [d.id, d]))
  const visible = Object.values(states).filter(e => {
    const r = entries.get(e.entity_id)
    return !r?.entity_category && !r?.hidden_by && !r?.disabled_by
  }).sort((a, b) => a.entity_id.localeCompare(b.entity_id, 'en'))
  const domain = (e: HassEntity) => e.entity_id.split('.')[0]
  const byDevice = new Map<string, HassEntity[]>()
  for (const entity of visible) {
    const device = entries.get(entity.entity_id)?.device_id
    if (device) {
      const siblings = byDevice.get(device) ?? []
      siblings.push(entity)
      byDevice.set(device, siblings)
    }
  }
  const widget = (e: HassEntity, type: WidgetType, extra: Partial<Widget> = {}): Widget => ({
    id: `${type}:${e.entity_id}`, type, entity: e.entity_id, size: 's', accent: 'auto', ...extra,
  })
  const section = (id: string, title: string, widgets: Widget[]): Section => ({ id, title, widgets })
  const climate = visible.filter(e => domain(e) === 'climate').map(e => widget(e, 'climate'))
  const power: Widget[] = []
  const seenDevices = new Set<string>()
  for (const e of visible.filter(e => ['light', 'switch'].includes(domain(e)))) {
    const device = entries.get(e.entity_id)?.device_id
    if (!device || seenDevices.has(device)) continue
    const siblings = byDevice.get(device) ?? []
    const sensor = siblings.find(s => s.entity_id.endsWith('_current_consumption'))
    if (!sensor) continue
    seenDevices.add(device)
    power.push(widget(e, 'power', { size: 'm', entities: siblings.filter(s => /_(current_consumption|today_s_consumption|this_month_s_consumption)$/.test(s.entity_id)).map(s => s.entity_id) }))
  }
  const energy = visible.filter(e => domain(e) === 'sensor' && /_(today_s_consumption|this_month_s_consumption)$/.test(e.entity_id)).map(e => e.entity_id)
  if (energy.length) power.push({ id: 'energy-summary', type: 'energy-summary', title: 'Energy overview', entities: energy, size: 'm', accent: 'auto' })
  const holiday = states['input_boolean.holiday_mode']
  const actions = [
    ...(holiday && visible.includes(holiday) ? [widget(holiday, 'holiday', { size: 'm', entities: ['input_datetime.holiday_start', 'input_datetime.holiday_end', 'input_datetime.holiday_return'].filter(id => id in states) })] : []),
    ...visible.filter(e => domain(e) === 'script').map(e => widget(e, 'script', { size: 'm' })),
  ]
  const home = {
    id: 'home', title: 'Home', icon: 'mdi:home',
    sections: [section('climate', 'Climate', climate), section('power', 'Power', power), section('actions', 'Modes & actions', actions), section('automations', 'Automations', visible.filter(e => domain(e) === 'automation').map(e => widget(e, 'automation')))].filter(s => s.widgets.length),
  }
  const views: Layout['views'] = [home]
  for (const area of registries.areas) {
    const local = visible.filter(e => {
      const entry = entries.get(e.entity_id)
      return (entry?.area_id ?? devices.get(entry?.device_id ?? '')?.area_id) === area.area_id
    })
    if (!local.length) continue
    const primary = local.filter(e => ['climate', 'light', 'switch'].includes(domain(e)) || (domain(e) === 'sensor' && ['power', 'energy', 'temperature', 'humidity'].includes(e.attributes.device_class ?? '')))
    views.push({
      id: `area:${area.area_id}`, title: area.name, icon: area.icon ?? undefined, areaId: area.area_id,
      sections: [section(`area:${area.area_id}:devices`, 'Room controls', primary.map(e => widget(e, domain(e) as WidgetType, { id: `area:${area.area_id}:${e.entity_id}` })))],
    })
  }
  return { version: 1, palette: 'frost', lite: 'auto', views }
}
