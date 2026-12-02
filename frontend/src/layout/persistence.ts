import { callWS } from '@/ha/client'
import { hassStore } from '@/ha/store'
import { widgetTypes, type Layout } from './types'
import type { Unsubscribe } from '@/ha/types'

export const LAYOUT_UPDATED = 'pinea_dashboard_layout_updated'
const object = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
const optionalString = (value: unknown) => value === undefined || typeof value === 'string'

export function isLayout(value: unknown): value is Layout {
  if (!object(value) || value.version !== 1 || typeof value.palette !== 'string' || !['frost', 'fairway', 'canopy', 'ember', 'sand'].includes(value.palette) || typeof value.lite !== 'string' || !['auto', 'on', 'off'].includes(value.lite) || !Array.isArray(value.views)) return false
  return value.views.every(v => object(v) && typeof v.id === 'string' && typeof v.title === 'string' && optionalString(v.icon) && optionalString(v.areaId) && Array.isArray(v.sections) && v.sections.every(s =>
    object(s) && typeof s.id === 'string' && typeof s.title === 'string' && optionalString(s.icon) && Array.isArray(s.widgets) && s.widgets.every(w =>
      object(w) && typeof w.id === 'string' && widgetTypes.some(type => type === w.type) && typeof w.size === 'string' && ['s', 'm', 'l'].includes(w.size) && typeof w.accent === 'string' && ['auto', 'blue', 'green', 'yellow', 'amber', 'red'].includes(w.accent) && optionalString(w.entity) && optionalString(w.title) && (w.entities === undefined || (Array.isArray(w.entities) && w.entities.every(e => typeof e === 'string'))) && (w.options === undefined || object(w.options)),
    ),
  ))
}

export interface LayoutTransport {
  get(): Promise<unknown>
  set(layout: Layout): Promise<unknown>
  subscribe(reload: () => void): Promise<Unsubscribe>
}

export function createLayoutPersistence(transport: LayoutTransport) {
  return {
    async load(): Promise<Layout | null> {
      const result = await transport.get()
      if (!object(result) || !('layout' in result)) throw new Error('Invalid layout response')
      if (result.layout === null) return null
      if (!isLayout(result.layout)) throw new Error('Saved layout is invalid')
      return result.layout
    },
    async save(layout: Layout) {
      if (!isLayout(layout)) throw new Error('Invalid layout')
      await transport.set(layout)
    },
    subscribe: transport.subscribe,
  }
}

export const layoutPersistence = createLayoutPersistence({
  get: () => callWS({ type: 'pinea_dashboard/layout/get' }),
  set: layout => callWS({ type: 'pinea_dashboard/layout/set', layout }),
  subscribe: reload => hassStore.getHass().connection.subscribeEvents(reload, LAYOUT_UPDATED),
})
