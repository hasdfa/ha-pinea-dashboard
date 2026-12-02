import type { Layout } from '@/layout/types'

export function detectLiteMode(device: { hardwareConcurrency?: number; deviceMemory?: number } = navigator): boolean {
  return (device.hardwareConcurrency !== undefined && device.hardwareConcurrency <= 4)
    || (device.deviceMemory !== undefined && device.deviceMemory <= 2)
}

export function resolveLiteMode(mode: Layout['lite']): boolean {
  return mode === 'auto' ? detectLiteMode() : mode === 'on'
}
