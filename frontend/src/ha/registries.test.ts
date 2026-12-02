import { expect, it } from 'vitest'
import { normalizeDisplayRegistry } from './registries'
import { detectLiteMode } from './lite'

it('normalizes compact HA display-registry entries', () => {
  expect(normalizeDisplayRegistry({ entity_categories: { 0: 'config', 1: 'diagnostic' }, entities: [{ ei: 'switch.jet', ai: 'office', di: 'ac', ec: 1, hb: true }] })).toEqual([
    { entity_id: 'switch.jet', area_id: 'office', device_id: 'ac', entity_category: 'diagnostic', hidden_by: 'user' },
  ])
})

it('detects lite mode without treating missing hardware hints as slow hardware', () => {
  expect(detectLiteMode({ hardwareConcurrency: 4 })).toBe(true)
  expect(detectLiteMode({ hardwareConcurrency: 8, deviceMemory: 2 })).toBe(true)
  expect(detectLiteMode({ hardwareConcurrency: 8, deviceMemory: 8 })).toBe(false)
  expect(detectLiteMode({})).toBe(false)
})
